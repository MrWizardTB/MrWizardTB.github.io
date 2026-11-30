// The hero: the Daedalus mark built as a stone labyrinth in 3D.
// The cream stroke of the logo becomes the walls, the gold stroke becomes
// Ariadne's thread, which unwinds once from the entrance to the centre.
// Falls back to the still image when WebGL or the module can't load.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const host = document.getElementById("maze");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Points along an SVG-style path made of lines and clockwise arcs around
// (512, 512), in logo units (1024 box, y down).
function trace(cmds) {
  const pts = [];
  for (const c of cmds) {
    if (c[0] === "L") pts.push([c[1], c[2]]);
    else {
      const [, r, x, y] = c;
      const [px, py] = pts[pts.length - 1];
      const a0 = Math.atan2(py - 512, px - 512);
      let a1 = Math.atan2(y - 512, x - 512);
      if (a1 <= a0) a1 += Math.PI * 2; // clockwise on screen = increasing angle with y down
      const n = Math.ceil((a1 - a0) / (Math.PI / 36));
      for (let i = 1; i <= n; i++) {
        const a = a0 + ((a1 - a0) * i) / n;
        pts.push([512 + r * Math.cos(a), 512 + r * Math.sin(a)]);
      }
    }
  }
  return pts;
}

const WALL = trace([
  ["L", 258.5, 765.5], ["L", 258.5, 258.5], ["L", 512, 258.5], ["A", 253.5, 512, 765.5],
  ["L", 381.6, 765.5], ["L", 381.6, 381.6], ["L", 512, 381.6], ["A", 130.4, 512, 642.4], ["L", 466.7, 642.4],
]);
const THREAD = trace([
  ["L", 320, 836], ["L", 320, 320], ["L", 512, 320], ["A", 192, 512, 704],
  ["L", 424, 704], ["L", 424, 512], ["L", 512, 512],
]);


// A wall of thickness `t` and height `h` along the polyline `pts` (y = 0).
function ribbon(pts, t, h) {
  const pos = [], idx = [];
  const n = pts.length;
  const seg = [];
  for (let i = 0; i < n - 1; i++) seg.push(pts[i + 1].clone().sub(pts[i]).normalize());
  // Left offset at each point, mitred between the two segments that meet there.
  const off = pts.map((_, i) => {
    const a = seg[Math.max(0, i - 1)], b = seg[Math.min(seg.length - 1, i)];
    const na = new THREE.Vector3(-a.z, 0, a.x), nb = new THREE.Vector3(-b.z, 0, b.x);
    const m = na.clone().add(nb).normalize();
    return m.multiplyScalar(t / 2 / Math.max(0.3, m.dot(nb)));
  });
  const sharp = (i) => i > 0 && i < n - 1 && seg[i - 1].dot(seg[i]) < 0.9;
  // Runs between sharp corners.
  const runs = [];
  let s0 = 0;
  for (let i = 1; i < n; i++) if (sharp(i) || i === n - 1) { runs.push([s0, i]); s0 = i; }
  const strip = (a, b, f) => {
    // f(i) -> [v0, v1]; a strip of quads between consecutive i.
    const base = pos.length / 3;
    for (let i = a; i <= b; i++) for (const v of f(i)) pos.push(v.x, v.y, v.z);
    for (let k = 0; k < b - a; k++) {
      const q = base + k * 2;
      idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
    }
  };
  const L = (i, y) => pts[i].clone().add(off[i]).setY(y);
  const R = (i, y) => pts[i].clone().sub(off[i]).setY(y);
  for (const [a, b] of runs) {
    strip(a, b, (i) => [L(i, h), R(i, h)]); // top
    strip(a, b, (i) => [L(i, 0), L(i, h)]); // left side
    strip(a, b, (i) => [R(i, h), R(i, 0)]); // right side
  }
  for (const [i, flip] of [[0, false], [n - 1, true]]) { // end caps
    const base = pos.length / 3;
    for (const v of [L(i, 0), R(i, 0), L(i, h), R(i, h)]) pos.push(v.x, v.y, v.z);
    idx.push(...(flip ? [base, base + 2, base + 1, base + 1, base + 2, base + 3] : [base, base + 1, base + 2, base + 1, base + 3, base + 2]));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const S = 1 / 100;
const v3 = ([x, y], h = 0) => new THREE.Vector3((x - 512) * S, h, (y - 512) * S);

function start() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

  // Light: one warm low sun for long shadows, a cool fill from the sky.
  scene.add(new THREE.HemisphereLight(0x8aa0d0, 0x0b0f1a, 0.55));
  const sun = new THREE.DirectionalLight(0xffd9a0, 2.6);
  sun.position.set(-5, 6, 3.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  // Floor: a dark disc whose edge fades into the page.
  const fade = document.createElement("canvas");
  fade.width = fade.height = 256;
  const fx = fade.getContext("2d");
  const grad = fx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "#fff");
  grad.addColorStop(0.45, "#fff");
  grad.addColorStop(1, "#000");
  fx.fillStyle = grad;
  fx.fillRect(0, 0, 256, 256);
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(9, 96),
    new THREE.MeshStandardMaterial({ color: 0x141b2d, roughness: 0.95, metalness: 0, dithering: true, transparent: true, alphaMap: new THREE.CanvasTexture(fade), depthWrite: false }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const maze = new THREE.Group();
  scene.add(maze);

  // Walls: the cream stroke extruded as one ribbon. Runs are split at the
  // square corners so those stay crisp while the arcs shade smoothly.
  const stone = new THREE.MeshStandardMaterial({ color: 0xe6dcc3, roughness: 0.86, metalness: 0 });
  const walls = new THREE.Mesh(ribbon(WALL.map((p) => v3(p)), 70 * S, 0.62), stone);
  walls.castShadow = walls.receiveShadow = true;
  maze.add(walls);

  // The thread: a gold tube along the corridor, drawn from the entrance.
  const curve = new THREE.CatmullRomCurve3(THREAD.map((p) => v3(p, 0.09)), false, "catmullrom", 0.05);
  const SEG = 600;
  const tube = new THREE.TubeGeometry(curve, SEG, 0.045, 10, false);
  const gold = new THREE.MeshStandardMaterial({ color: 0xe8b04b, emissive: 0xe8b04b, emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.6 });
  const thread = new THREE.Mesh(tube, gold);
  thread.castShadow = true;
  maze.add(thread);
  const perSeg = tube.index.count / SEG;

  // The centre: a gold sphere that lights up when the thread arrives.
  const heart = new THREE.Mesh(new THREE.SphereGeometry(0.3, 48, 32), gold.clone());
  heart.position.set(0, 0.3, 0);
  heart.castShadow = true;
  maze.add(heart);
  const glow = new THREE.PointLight(0xe8b04b, 0, 4, 1.6);
  glow.position.set(0, 0.8, 0);
  maze.add(glow);

  // Pointer: one damped target split between camera height and yaw.
  const target = { x: 0, y: 0 }, now = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => {
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  let wide = true;
  function size() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Narrow screens see the maze smaller and higher up, behind the copy.
    wide = w / h >= 1.1 && innerWidth > 860;
    camera.fov = wide ? 30 : 40;
    if (wide) camera.setViewOffset(w, h, -w * 0.25, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(host);
  size();

  const t0 = performance.now();
  const UNWIND = 4200;
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(host);

  function frame(t) {
    const k = reduce ? 1 : Math.min(1, (t - t0) / UNWIND);
    const ease = 1 - Math.pow(1 - k, 3);
    tube.setDrawRange(0, Math.max(perSeg, Math.round(ease * SEG) * perSeg));
    const lit = Math.max(0, (k - 0.92) / 0.08);
    heart.material.emissiveIntensity = 0.2 + lit * 1.1;
    glow.intensity = lit * 6;

    now.x += (target.x - now.x) * 0.05;
    now.y += (target.y - now.y) * 0.05;
    const yaw = (reduce ? 0 : t * 0.00004) + now.x * 0.45 - 0.5;
    const r = wide ? 11.5 : 8.4, h = (wide ? 8 : 6.4) - now.y * 1.2;
    camera.position.set(Math.sin(yaw) * r, h, Math.cos(yaw) * r);
    camera.lookAt(0, -0.4, 0);
    renderer.render(scene, camera);
  }

  let running = false;
  function loop() {
    if (running || !visible) return;
    running = true;
    requestAnimationFrame(function tick(t) {
      frame(t);
      if (visible && !reduce) requestAnimationFrame(tick);
      else running = false;
    });
  }
  if (reduce) {
    // One still frame, re-rendered on resize and pointer moves.
    addEventListener("pointermove", () => requestAnimationFrame(frame), { passive: true });
    new ResizeObserver(() => requestAnimationFrame(frame)).observe(host);
  }
  loop();
  host.classList.add("live");
}

try {
  const probe = document.createElement("canvas");
  if (probe.getContext("webgl2") || probe.getContext("webgl")) start();
} catch (e) {
  console.warn("Labyrinth disabled:", e);
}

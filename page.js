// Edition pages: the Download button for this computer, other systems below.
const VERSION = "3.1.0";
const OWNER = "MrWizardTB";
const FILES = {
  windows: [["Windows installer", (s) => `daedalus-${s}-${VERSION}-windows-x64-setup.exe`], ["Windows zip", (s) => `daedalus-${s}-${VERSION}-windows-x64.zip`]],
  mac: [["macOS (.dmg)", (s) => `daedalus-${s}-${VERSION}-macos-universal.dmg`]],
  linux: [["Linux (.tar.gz)", (s) => `daedalus-${s}-${VERSION}-linux-x86_64.tar.gz`], ["Linux (.deb)", (s) => `daedalus-${s}_${VERSION}_amd64.deb`]],
};
const OS_LABEL = { windows: "Windows", mac: "macOS", linux: "Linux" };

function detectOS() {
  const p = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "").toLowerCase();
  if (p.includes("win")) return "windows";
  if (p.includes("mac") || p.includes("iphone") || p.includes("ipad")) return "mac";
  if (p.includes("linux") || p.includes("x11")) return "linux";
  return null;
}

for (const box of document.querySelectorAll("[data-downloads]")) {
  const { repo, slug } = box.dataset;
  const url = (f) => `https://github.com/${OWNER}/${repo}/releases/download/v${VERSION}/${f}`;
  const os = detectOS();
  const main = box.querySelector(".btn-ed");
  const note = document.querySelector("[data-dl-note]");
  if (os && main) {
    const [label, file] = FILES[os][0];
    main.href = url(file(slug));
    main.textContent = `Download for ${OS_LABEL[os]}`;
    main.title = label;
  }
  if (note) {
    const all = Object.keys(FILES).flatMap((k) => FILES[k]).filter(([, f]) => !(os && f === FILES[os][0][1]));
    note.innerHTML = `Free and open source, version ${VERSION}. Also: ` +
      all.map(([label, f]) => `<a href="${url(f(slug))}">${label}</a>`).join(" · ");
  }
}
document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = VERSION));

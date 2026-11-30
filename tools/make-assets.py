#!/usr/bin/env python3
"""Daedalus brand kit (assets/brand) and the language icon pack
(assets/icons/*.svg + daedalus-language-icons.zip). Original drawings in the
Daedalus blueprint style, not the languages' official logos.
Run: python3 tools/make-assets.py"""

import os
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BLUE, DEEP, CHALK, OCHRE = "#1D4E89", "#0F2A4D", "#EAF0F7", "#E8A33D"
FONT = "Schibsted Grotesk, Helvetica, Arial, sans-serif"

# The mark: a square labyrinth folded into a D, entered by the thread.
MAZE = "M14 50V14h22a18 18 0 0 1 0 36H24V24h12a8 8 0 0 1 0 16h-4"


def mark(bg, line, thread):
    fill = f'<rect width="64" height="64" rx="14" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{fill}'
            f'<path d="{MAZE}" fill="none" stroke="{line}" stroke-width="5" stroke-linejoin="round"/>'
            f'<path d="M6 50h8" stroke="{thread}" stroke-width="5" stroke-linecap="round"/>'
            f'<circle cx="32" cy="40" r="3.6" fill="{thread}"/></svg>')


def wordmark(line, thread):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 64">'
            f'<path d="{MAZE}" fill="none" stroke="{line}" stroke-width="5" stroke-linejoin="round"/>'
            f'<path d="M6 50h8" stroke="{thread}" stroke-width="5" stroke-linecap="round"/>'
            f'<circle cx="32" cy="40" r="3.6" fill="{thread}"/>'
            f'<text x="76" y="44" font-family="{FONT}" font-size="34" font-weight="700" '
            f'letter-spacing="-1" fill="{line}">Daedalus</text></svg>')


# name, file, monogram, colour (chosen for this pack)
LANGS = [
    ("Rust", "rust", "Rs", "#C2562E"), ("Python", "python", "Py", "#2F6DB5"),
    ("Go", "go", "Go", "#1E9CB8"), ("JavaScript", "javascript", "JS", "#D9B320"),
    ("TypeScript", "typescript", "TS", "#2E62B8"), ("HTML", "html", "<>", "#D8562B"),
    ("CSS", "css", "{}", "#5A4FCF"), ("C", "c", "C", "#4A6A8C"),
    ("C++", "cpp", "C++", "#3C5FA8"), ("C#", "csharp", "C#", "#6B3FA0"),
    ("F#", "fsharp", "F#", "#3A8FB7"), ("Java", "java", "Jv", "#C06A2B"),
    ("Kotlin", "kotlin", "Kt", "#8250D8"), ("Groovy", "groovy", "Gv", "#3E8C9E"),
    ("PHP", "php", "php", "#6E6FB0"), ("Ruby", "ruby", "Rb", "#B8323A"),
    ("Lua", "lua", "Lua", "#2C3E9E"), ("Luau", "luau", "Lu", "#2F8FD8"),
    ("Swift", "swift", "Sw", "#E2603A"), ("Dart", "dart", "Dt", "#1F8AC4"),
    ("SQL", "sql", "SQL", "#2E7D6B"), ("Shell", "shell", "$_", "#3B4A3F"),
    ("Dockerfile", "docker", "Dk", "#2477C9"), ("YAML", "yaml", "Ym", "#A23B5A"),
    ("Terraform", "terraform", "Tf", "#6A4AC2"), ("Assembly", "assembly", "Asm", "#5C6470"),
    ("Markdown", "markdown", "Md", "#44505C"), ("JSON", "json", "{:}", "#7A6A2E"),
    ("TOML", "toml", "Tm", "#8A4B2F"), ("Elixir", "elixir", "Ex", "#5E3F8F"),
]


def icon(mono, colour):
    size = 22 if len(mono) <= 2 else 17
    # Drafting tile: folded corner, inner guide line, monogram.
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
            f'<path d="M8 4h38l14 14v34a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8z" fill="{colour}"/>'
            f'<path d="M46 4v10a4 4 0 0 0 4 4h10" fill="#fff" fill-opacity=".28"/>'
            f'<path d="M10 50h28" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" stroke-linecap="round"/>'
            f'<text x="10" y="40" font-family="{FONT}" font-size="{size}" font-weight="700" '
            f'letter-spacing="-0.5" fill="#fff">{mono.replace("<", "&lt;").replace(">", "&gt;")}</text></svg>')


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(text)


if __name__ == "__main__":
    b = os.path.join(ROOT, "assets", "brand")
    write(f"{b}/mark.svg", mark(BLUE, CHALK, OCHRE))
    write(f"{b}/mark-line.svg", mark(None, DEEP, OCHRE))
    write(f"{b}/wordmark-light.svg", wordmark(CHALK, OCHRE))
    write(f"{b}/wordmark-dark.svg", wordmark(DEEP, OCHRE))
    write(os.path.join(ROOT, "assets", "favicon.svg"), mark(BLUE, CHALK, OCHRE))
    d = os.path.join(ROOT, "assets", "icons")
    for name, file, mono, colour in LANGS:
        write(f"{d}/{file}.svg", icon(mono, colour))
    with zipfile.ZipFile(f"{d}/daedalus-language-icons.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for _, file, _, _ in LANGS:
            z.write(f"{d}/{file}.svg", f"daedalus-language-icons/{file}.svg")
        z.writestr("daedalus-language-icons/LICENSE.txt",
                   "Daedalus language icons. Original drawings, free to use under MIT or Apache-2.0.\n"
                   "Language names are trademarks of their owners; these icons are not their official logos.\n")
    with zipfile.ZipFile(f"{b}/daedalus-brand-kit.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for f in ["mark.svg", "mark-line.svg", "wordmark-light.svg", "wordmark-dark.svg"]:
            z.write(f"{b}/{f}", f"daedalus-brand-kit/{f}")
    print(f"brand kit + {len(LANGS)} icons")

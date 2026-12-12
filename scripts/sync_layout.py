"""Sync shared navigation and footer into the static portfolio pages."""

import argparse
from pathlib import Path
import re
from string import Template


ROOT = Path(__file__).resolve().parents[1]
PORTFOLIO = ROOT / "portfolio"
TEMPLATES = ROOT / "_includes"
LANGUAGES = {
    "en": {
        "signature": "Portfolio",
        "projects": "Projects",
        "resume": "Résumé",
        "navigation_label": "Main navigation",
        "footer_label": "Footer",
        "language_label": "Language",
        "built_with": "Built with",
        "design_credit": "Design guided by Anthropic’s",
        "design_credit_end": " skill",
    },
    "pt-BR": {
        "signature": "Portfólio",
        "projects": "Projetos",
        "resume": "Currículo",
        "navigation_label": "Navegação principal",
        "footer_label": "Rodapé",
        "language_label": "Idioma",
        "built_with": "Criado com",
        "design_credit": "Design orientado pela skill",
        "design_credit_end": " da Anthropic",
    },
}


def language_links(routes, language):
    if len(routes) != 2:
        return "", ""
    labels = {"en": ("EN", "English"), "pt-BR": ("PT", "Português")}
    links = []
    metadata = []
    for locale, route in routes.items():
        short, label = labels[locale]
        current = ' aria-current="true"' if locale == language else ""
        links.append(
            f'<a href="{route}" lang="{locale}" hreflang="{locale}" '
            f'aria-label="{label}"{current}>{short}</a>'
        )
        metadata.append(f'<link rel="alternate" hreflang="{locale}" href="https://asccjr.github.io{route}">')
    switch = f'<div class="language-switch" role="group" aria-label="{LANGUAGES[language]["language_label"]}">'
    switch += "\n      " + "\n      ".join(links) + "\n    </div>"
    metadata.extend([
        '<link rel="stylesheet" href="/portfolio/language.css">',
        '<script src="/portfolio/language.js" defer></script>',
    ])
    return switch, "\n    ".join(metadata)


def sync_block(html, name, markup, page):
    start = f"<!-- shared:{name} -->"
    end = f"<!-- /shared:{name} -->"
    pattern = re.escape(start) + ".*?" + re.escape(end)
    block = f"{start}\n{markup}\n{end}"
    updated, count = re.subn(pattern, lambda _: block, html, flags=re.S)
    if name == "language" and not count and start not in html:
        updated, count = re.subn(r"</head\b", lambda m: f"    {block}\n  " + m[0], html)
    if count != 1:
        raise ValueError(f"Expected one shared:{name} block in {page.relative_to(ROOT)}, found {count}")
    return updated


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="List stale pages without writing.")
    args = parser.parse_args()
    header = Template((TEMPLATES / "header.html").read_text(encoding="utf-8").strip())
    footer = (TEMPLATES / "footer.html").read_text(encoding="utf-8").strip()
    pages = [ROOT / "index.html", PORTFOLIO / "index.html", *sorted(PORTFOLIO.glob("*/index.html"))]
    localized = [ROOT / "pt" / page.relative_to(ROOT) for page in pages]
    pages = [*pages, *(page for page in localized if page.is_file())]
    stale = []
    for page in pages:
        relative = page.relative_to(ROOT)
        portuguese = relative.parts[0] == "pt"
        english_path = Path(*relative.parts[1:]) if portuguese else relative
        parent = english_path.parent
        route = "/" if parent == Path(".") else f"/{parent.as_posix()}/"
        home = route == "/portfolio/"
        resume = route == "/"
        language = "pt-BR" if portuguese else "en"
        prefix = "/pt" if portuguese else ""
        routes = {"en": route}
        if (ROOT / "pt" / english_path).is_file():
            routes["pt-BR"] = "/pt" + route
        switch, metadata = language_links(routes, language)
        labels = LANGUAGES[language]
        navigation = header.substitute(
            **labels,
            signature_href="#conteudo" if home else f"{prefix}/portfolio/",
            projects_href="#projetos" if home else f"{prefix}/portfolio/#projetos",
            resume_href=f"{prefix}/",
            resume_current=' aria-current="page"' if resume else "",
            language_switch=switch,
        )
        contact = re.sub(
            r"^ *<!-- inner -->\n(.*?)^ *<!-- /inner -->\n",
            "" if home else r"\1",
            footer,
            flags=re.S | re.M,
        )
        contact = Template(contact).substitute(
            **labels, resume_href=f"{prefix}/", footer_class="" if home else ' class="site-footer"'
        )
        original = page.read_text(encoding="utf-8")
        updated = original
        for name, markup in [("header", navigation), ("footer", contact), ("language", metadata)]:
            updated = sync_block(updated, name, markup, page)
        if original != updated:
            stale.append(page.relative_to(ROOT))
            if not args.check:
                page.write_bytes(updated.encode("utf-8"))
    for path in stale:
        print(path)
    if args.check and stale:
        parser.exit(1, "Run scripts/sync_layout.py to update these pages.\n")


if __name__ == "__main__":
    main()

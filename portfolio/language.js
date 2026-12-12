const languageLinks = [...document.querySelectorAll(".language-switch a")];
const languagePreferenceKey = "portfolio.language";

function preferredLanguage() {
  try {
    return localStorage.getItem(languagePreferenceKey);
  } catch {
    return null;
  }
}

function updateLanguageLinks() {
  for (const link of languageLinks) {
    const url = new URL(link.href);
    url.search = location.search;
    url.hash = location.hash;
    link.href = url.href;
  }
}

updateLanguageLinks();
addEventListener("hashchange", updateLanguageLinks);
for (const link of languageLinks) {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    try {
      localStorage.setItem(languagePreferenceKey, link.hreflang);
    } catch {
      // The language links also work when storage is unavailable.
    }
  });
}

// Reopen the visitor’s preferred version from the English entry points.
// Explicit case URLs and browser history keep their language.
const navigationType = performance.getEntriesByType("navigation")[0]?.type;
const isEnglishEntry = ["/", "/index.html", "/portfolio/", "/portfolio/index.html"].includes(location.pathname);
const cameFromThisSite = document.referrer && new URL(document.referrer).origin === location.origin;
if (isEnglishEntry && navigationType !== "back_forward" && !cameFromThisSite && preferredLanguage() === "pt-BR") {
  const portuguese = languageLinks.find((link) => link.hreflang === "pt-BR");
  if (portuguese) location.replace(portuguese.href);
}

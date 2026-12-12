const spotlight = document.querySelector(".spotlight");
const portuguese = document.documentElement.lang === "pt-BR";
const labels = portuguese
  ? {
      project: "projeto",
      projects: "projetos",
      of: "de",
      viewProject: "Ver projeto",
      pause: "Pausar",
      resume: "Retomar",
      pauseRotation: "Pausar rotação automática",
      resumeRotation: "Retomar rotação automática",
    }
  : {
      project: "project",
      projects: "projects",
      of: "of",
      viewProject: "View project",
      pause: "Pause",
      resume: "Resume",
      pauseRotation: "Pause automatic rotation",
      resumeRotation: "Resume automatic rotation",
    };
const slideList = spotlight.querySelector(".highlight-slides");
const featuredIds = new Set([...slideList.children].map((slide) => slide.dataset.template));
const cards = [...document.querySelectorAll(".tiles .tile")];
for (const card of cards) {
  const id = card.dataset.template;
  if (featuredIds.has(id)) continue;

  const project = document.getElementById(id).content;
  const cover = project.querySelector(".project-cover-link");
  const slide = slideList.firstElementChild.cloneNode(true);
  slide.dataset.template = id;
  const picture = slide.querySelector(".highlight-picture");
  picture.classList.toggle("interim-cover", cover.classList.contains("interim-cover"));
  picture.replaceChildren(cover.querySelector("img").cloneNode(true));
  slide.querySelector("h2").textContent = project.querySelector("h3").textContent;
  slide.querySelector(".case-foot p").textContent =
    project.querySelector(".project-context + p").textContent.trim();
  slide.querySelector(".plain-tech").textContent = [...project.querySelectorAll(".tech-badge")]
    .map((badge) => badge.textContent.trim())
    .join(", ");
  const link = slide.querySelector(".case-foot a");
  link.href = cover.href;
  link.textContent = labels.viewProject;
  slideList.append(slide);
}
const slides = [...slideList.children];
function pickOpeningSlide() {
  const key = "portfolio.lastOpeningProject";
  try {
    const previous = localStorage.getItem(key);
    const choices = slides.filter((item) => item.dataset.template !== previous);
    const opening = choices[Math.floor(Math.random() * choices.length)] ?? slides[0];
    localStorage.setItem(key, opening.dataset.template);
    return slides.indexOf(opening);
  } catch {
    // Storage can be disabled. The carousel still gets a random starting point.
    return Math.floor(Math.random() * slides.length);
  }
}
const play = spotlight.querySelector(".rotation");
const position = spotlight.querySelector(".slide-position");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let slide = 0;
let playing = !motionPreference.matches;
let spotlightVisible = false;
let hovering = false;
let timer;
function schedule() {
  clearTimeout(timer);
  play.textContent = playing ? labels.pause : labels.resume;
  play.setAttribute(
    "aria-label",
    playing ? labels.pauseRotation : labels.resumeRotation,
  );
  if (playing && spotlightVisible && !hovering && !document.hidden)
    timer = setTimeout(() => displaySlide(slide + 1), 8000);
}
function displaySlide(next) {
  slide = (next + slides.length) % slides.length;
  slides.forEach((element, index) => {
    element.inert = index !== slide;
    element.classList.toggle("inactive", index !== slide);
  });
  position.textContent = `${slide + 1} ${labels.of} ${slides.length}`;
  schedule();
}
spotlight.addEventListener("focusin", (event) => {
  if (!spotlight.contains(event.relatedTarget) && event.target.matches(":focus-visible")) {
    playing = false;
    schedule();
  }
});
spotlight.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") {
    hovering = true;
    schedule();
  }
});
spotlight.addEventListener("pointerleave", () => {
  hovering = false;
  schedule();
});
spotlight.addEventListener("click", (event) => {
  if (event.target.closest(".rotation")) {
    playing = !playing;
    if (playing) hovering = false;
    schedule();
    return;
  }
  const step = event.target.closest("[data-slide-step]");
  if (step) {
    playing = false;
    displaySlide(slide + Number(step.dataset.slideStep));
  }
});
new IntersectionObserver(([entry]) => {
  spotlightVisible = entry.isIntersecting;
  schedule();
}).observe(spotlight);
document.addEventListener("visibilitychange", schedule);
motionPreference.addEventListener("change", () => {
  playing = !motionPreference.matches;
  schedule();
});
displaySlide(pickOpeningSlide());
spotlight.querySelector(".highlight-controls").hidden = false;
const showcase = document.querySelector(".showcase");
const grid = showcase.querySelector(".tiles");
const detail = document.querySelector("#detalhe");
const narrow = matchMedia("(max-width:680px)");
const query = document.querySelector("#project-search");
const areaButtons = [...document.querySelectorAll("[data-area-filter]")];
const paging = showcase.querySelector(".paging");
const pageSize = 6;
let area = "",
  page = 0,
  selected = cards[0],
  visible = [];
const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
const searchIndex = new Map();
for (const card of cards) {
  const category = card.querySelector(".tile-type").textContent.trim();
  const title = card.querySelector(".tile-title").textContent.trim();
  const project = document.getElementById(card.dataset.template).content;
  const technologies = [...project.querySelectorAll(".tech-badge")].map((badge) => badge.textContent.trim());
  searchIndex.set(card, { category, text: normalize([title, category, ...technologies].join(" ")) });
}
function showDetail() {
  cards.forEach((card) => card.setAttribute("aria-expanded", String(card === selected)));
  detail.hidden = !selected;
  if (!selected) {
    return;
  }
  for (const panel of detail.children) {
    panel.inert = panel.dataset.template !== selected.dataset.template;
  }
  detail.setAttribute("aria-labelledby", selected.id);
  if (narrow.matches) {
    const index = visible.indexOf(selected);
    const lastInRow = visible[Math.min(index - (index % 2) + 1, visible.length - 1)];
    lastInRow.after(detail);
  } else {
    showcase.append(detail);
  }
}
function render() {
  const terms = normalize(query.value).split(/\s+/).filter(Boolean);
  const matches = cards.filter((card) => {
    const { category, text } = searchIndex.get(card);
    return (!area || category === area) && terms.every((term) => text.includes(term));
  });
  const pages = Math.ceil(matches.length / pageSize);
  page = Math.max(0, Math.min(page, pages - 1));
  visible = matches.slice(page * pageSize, (page + 1) * pageSize);
  detail.replaceChildren(...visible.map((card) => {
    const panel = document.createElement("div");
    panel.className = "preview-panel";
    panel.dataset.template = card.dataset.template;
    panel.inert = true;
    panel.append(document.getElementById(card.dataset.template).content.cloneNode(true));
    return panel;
  }));
  cards.forEach((card) => (card.hidden = !visible.includes(card)));
  selected = visible[0] || null;
  areaButtons.forEach((btn) =>
    btn.setAttribute("aria-pressed", String(area === btn.dataset.areaFilter)),
  );
  document.querySelector(".project-count").textContent =
    `${matches.length} ${matches.length === 1 ? labels.project : labels.projects}`;
  paging.hidden = pages <= 1;
  paging.querySelector("span").textContent = `${page + 1} ${labels.of} ${pages}`;
  paging.querySelector('[data-step="-1"]').disabled = !page;
  paging.querySelector('[data-step="1"]').disabled = page + 1 >= pages;
  document.querySelector(".empty").hidden = matches.length !== 0;
  showDetail();
}
query.addEventListener("input", () => {
  page = 0;
  render();
});
areaButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    area = btn.dataset.areaFilter;
    page = 0;
    render();
  }),
);
paging.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-step]");
  if (btn) {
    page += Number(btn.dataset.step);
    render();
    visible[0]?.focus();
  }
});
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".tile");
  if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  if (card) {
    e.preventDefault();
    selected = narrow.matches && selected === card ? null : card;
    showDetail();
    if (narrow.matches && card.getBoundingClientRect().top < 0)
      card.scrollIntoView({ block: "start" });
  }
});
grid.addEventListener("keydown", (event) => {
  if (event.key === " " && event.target.matches(".tile")) {
    event.preventDefault();
    if (!event.repeat) event.target.click();
  }
});
document.querySelector(".empty button").addEventListener("click", () => {
  query.value = "";
  area = "";
  page = 0;
  render();
  query.focus();
});
narrow.addEventListener("change", () => {
  if (!selected && !narrow.matches) selected = visible[0];
  showDetail();
});
render();
for (const card of cards) {
  card.setAttribute("role", "button");
  card.setAttribute("aria-controls", detail.id);
}
document.querySelector(".browse-tools").hidden = false;
if (window.self !== window.top) {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link && link.origin !== location.origin) {
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
}

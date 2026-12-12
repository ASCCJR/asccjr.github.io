const carousel = document.querySelector(".study-carousel");
const deck = carousel.querySelector(".study-deck");
const slides = [...carousel.querySelectorAll(".study-proof")];
const arrows = [...deck.querySelectorAll("[data-step]")];
const dots = [...deck.querySelectorAll("[data-slide]")];
const position = deck.querySelector(".carousel-position");
let selected = 0;

function show(index) {
  selected = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === selected;
    slide.inert = !active;
    slide.setAttribute("aria-hidden", String(!active));
    if (active) slide.querySelector(".study-frame").scrollTo(0, 0);
    if (active) dots[i].setAttribute("aria-current", "true");
    else dots[i].removeAttribute("aria-current");
  });
  const title = slides[selected].querySelector("h3").textContent;
  position.textContent = `${selected + 1} ${position.dataset.of} ${slides.length} · ${title}`;
}

function showLinkedSlide() {
  const linked = slides.findIndex((slide) => `#${slide.id}` === location.hash);
  if (linked >= 0) show(linked);
}

for (const arrow of arrows) {
  arrow.addEventListener("click", () => show(selected + Number(arrow.dataset.step)));
  arrow.hidden = false;
}
for (const dot of dots) {
  dot.addEventListener("click", () => show(Number(dot.dataset.slide)));
}
deck.addEventListener("keydown", (event) => {
  const button = event.target.closest(".carousel-arrow, .carousel-dot");
  if (!button || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
  event.preventDefault();
  show(selected + (event.key === "ArrowLeft" ? -1 : 1));
  if (button.matches(".carousel-dot")) dots[selected].focus();
});

carousel.classList.add("is-ready");
deck.querySelector(".carousel-dots").hidden = false;
show(0);
showLinkedSlide();
addEventListener("hashchange", showLinkedSlide);

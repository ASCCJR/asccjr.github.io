// Header scroll separation
const header = document.querySelector("[data-header]");
if (header) {
  const syncHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

// Hero gallery stage switcher
const stage = document.querySelector("[data-stage]");
if (stage) {
  const tabs = Array.from(stage.querySelectorAll("[data-stage-tab]"));
  const panels = Array.from(stage.querySelectorAll("[data-stage-panel]"));
  const caption = stage.querySelector("[data-stage-caption]");

  const selectStage = (targetId) => {
    for (const tab of tabs) {
      const active = tab.dataset.stageTab === targetId;
      tab.setAttribute("aria-selected", String(active));
    }
    for (const panel of panels) {
      const active = panel.dataset.stagePanel === targetId;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
      if (active && caption && panel.dataset.caption) {
        caption.textContent = panel.dataset.caption;
      }
    }
  };

  for (const tab of tabs) {
    tab.addEventListener("click", () => selectStage(tab.dataset.stageTab));
  }
}

// Segmented project area filter
const filterGroup = document.querySelector("[data-filter-group]");
if (filterGroup) {
  const tabs = Array.from(filterGroup.querySelectorAll("[data-filter]"));
  const projects = Array.from(document.querySelectorAll("[data-project]"));
  const groups = Array.from(document.querySelectorAll("[data-group]"));
  const counter = document.querySelector("[data-filter-count]");

  const applyFilter = (area) => {
    let visibleCount = 0;
    for (const tab of tabs) {
      tab.setAttribute("aria-selected", String(tab.dataset.filter === area));
    }

    for (const item of projects) {
      const matches = area === "todos" || item.dataset.area === area;
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    for (const group of groups) {
      const hasVisible = Boolean(group.querySelector("[data-project]:not([hidden])"));
      group.hidden = !hasVisible;
    }

    if (counter) {
      counter.textContent = visibleCount === 1 ? "1 projeto" : `${visibleCount} projetos`;
    }
  };

  for (const tab of tabs) {
    tab.addEventListener("click", () => applyFilter(tab.dataset.filter));
  }
}

// Case study view switcher (e.g. Painel de SLAs)
const viewSwitch = document.querySelector("[data-view-switch]");
if (viewSwitch) {
  const tabs = Array.from(viewSwitch.querySelectorAll("[data-view-target]"));
  const views = Array.from(document.querySelectorAll("[data-view-panel]"));

  const applyView = (target) => {
    for (const tab of tabs) {
      tab.setAttribute("aria-selected", String(tab.dataset.viewTarget === target));
    }
    for (const view of views) {
      view.hidden = target !== "ambas" && view.dataset.viewPanel !== target;
    }
  };

  for (const tab of tabs) {
    tab.addEventListener("click", () => applyView(tab.dataset.viewTarget));
  }
}

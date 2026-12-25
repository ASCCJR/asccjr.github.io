// URL query parameter helper (keeps active tabs/filters shareable and refresh-safe)
const updateUrlParam = (key, value, defaultValue) => {
  const url = new URL(window.location.href);
  if (!value || value === defaultValue) {
    url.searchParams.delete(key);
  } else {
    url.searchParams.set(key, value);
  }
  window.history.replaceState(null, "", url.pathname + url.search + url.hash);
};

// Header scroll separation
const header = document.querySelector("[data-header]");
if (header) {
  const syncHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

// Hero gallery stage switcher (synced to ?destaque=)
const stage = document.querySelector("[data-stage]");
if (stage) {
  const tabs = Array.from(stage.querySelectorAll("[data-stage-tab]"));
  const panels = Array.from(stage.querySelectorAll("[data-stage-panel]"));
  const caption = stage.querySelector("[data-stage-caption]");
  const validStages = new Set(tabs.map((tab) => tab.dataset.stageTab));

  const selectStage = (targetId, syncUrl = true) => {
    if (!validStages.has(targetId)) return;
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
    if (syncUrl) updateUrlParam("destaque", targetId, "copiloto");
  };

  for (const tab of tabs) {
    tab.addEventListener("click", () => selectStage(tab.dataset.stageTab));
  }

  const initialStage = new URLSearchParams(window.location.search).get("destaque");
  if (initialStage && validStages.has(initialStage)) {
    selectStage(initialStage, false);
  }
}

// Segmented project area filter (synced to ?area=)
const filterGroup = document.querySelector("[data-filter-group]");
if (filterGroup) {
  const tabs = Array.from(filterGroup.querySelectorAll("[data-filter]"));
  const projects = Array.from(document.querySelectorAll("[data-project]"));
  const groups = Array.from(document.querySelectorAll("[data-group]"));
  const counter = document.querySelector("[data-filter-count]");
  const validAreas = new Set(tabs.map((tab) => tab.dataset.filter));

  const applyFilter = (area, syncUrl = true) => {
    if (!validAreas.has(area)) return;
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
    if (syncUrl) updateUrlParam("area", area, "todos");
  };

  for (const tab of tabs) {
    tab.addEventListener("click", () => applyFilter(tab.dataset.filter));
  }

  const initialArea = new URLSearchParams(window.location.search).get("area");
  if (initialArea && validAreas.has(initialArea)) {
    applyFilter(initialArea, false);
  }
}

// Case study view switcher (e.g. Painel de SLAs, synced to ?tela=)
const viewSwitch = document.querySelector("[data-view-switch]");
if (viewSwitch) {
  const tabs = Array.from(viewSwitch.querySelectorAll("[data-view-target]"));
  const views = Array.from(document.querySelectorAll("[data-view-panel]"));
  const validViews = new Set(tabs.map((tab) => tab.dataset.viewTarget));

  const applyView = (target, syncUrl = true) => {
    if (!validViews.has(target)) return;
    for (const tab of tabs) {
      tab.setAttribute("aria-selected", String(tab.dataset.viewTarget === target));
    }
    for (const view of views) {
      view.hidden = target !== "ambas" && view.dataset.viewPanel !== target;
    }
    if (syncUrl) updateUrlParam("tela", target, "ambas");
  };

  for (const tab of tabs) {
    tab.addEventListener("click", () => applyView(tab.dataset.viewTarget));
  }

  const initialView = new URLSearchParams(window.location.search).get("tela");
  if (initialView && validViews.has(initialView)) {
    applyView(initialView, false);
  }
}

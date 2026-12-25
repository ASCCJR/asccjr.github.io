# Unslop UI — Dashboards, Power BI & Figma Mockups

Practical guidance for translating universal **Unslop UI (`#1`–`#20`)** rules
into analytical dashboards, Power BI reports, and portfolio mockups in Figma.

---

## 1. KPI Cards & Metrics (Resolving Conflicts with Generic BI Guides)

Many generic BI templates recommend placing a different colored left `accentBar`
on every KPI card or adding synthetic goal lines to look "executive." In
practice, those are among the loudest giveaways of AI-generated UI.

- **No decorative colored left borders (`#1`):** Use clean neutral cards with a
  uniform subtle border (`1px`), avoiding nested borders.
- **No glows, gradients, or decorative icons (`#11`, `#12`, `#6`):** Keep KPI
  surfaces flat and solid; never put OS emojis, sparkle icons (`✨`), or green
  checkmarks (`✓`) beside healthy numbers (`85%`, `5 of 8`). Reserve alert color
  strictly for actual exceptions (e.g., `4` overdue orders or `Afternoon: 0 free`).
- **Delete obvious subtitles (`#2`, `#5`):**
  - ❌ `Total Tickets` → `84` → `tickets in period`
  - ❌ `Open` → `7` → `awaiting resolution`
  - ❌ `First Response` → `5h 40m` → `avg. to first reply`
  - ✅ Title + primary value + at most 1 compact contextual line (e.g., `72 of 77 · +2.1 pp` or `+7.7% vs Jul`). Move secondary formula notes into report tooltips.
- **Never invent numbers or targets (`#19`):** Do not fabricate goals (`Meta`),
  SLA target reference lines, vanity stats, or refresh cadences not present in
  the source data.

## 2. Headers, Status Signals, Tables & Kanban Boards

- **No fake live dots on static/batch timestamps (`#13`):** Do not place a green
  or pulsing dot next to a static refresh timestamp (`Updated 14/08/2026 14:35`)
  unless the report is genuinely streaming live real-time telemetry. Use a plain
  neutral clock icon or text only.
- **No decorative eyebrow pills above dashboard titles (`#14`):** Start directly
  with the report/page title rather than stacking uppercase marketing kickers
  above it.
- **Badges are strictly for exceptions (`#6`):**
  - Normal/healthy states (`Within SLA`, `On track`, `In progress`,
    `Available`, `Closed`) render as **quiet neutral text** (no colored pill,
    no green checkmark icon).
  - Only deviations/alerts get colored badges (`▲ Breached`, `◐ Pending`,
    `▲ Overdue`, `▲ High`, `Afternoon: 0 free`).
- **No triple-encoding the same status:** Do not stack a red left stripe + full
  red card outline + red badge on the same card. Pick one clear signal (the
  exception badge plus overdue timestamp).
- **Cut repetitive words and duplicate counters (`#2`, `#5`):**
  - Inside dense cards, use `High` / `Medium` / `Low` instead of repeating
    `High priority` on every card.
  - Drop per-column summary footers (`2 Overdue · 1 In progress · 1 On track`)
    when all items are already visible right above and the header already shows
    the exception count.
- **Full-row selection (`#8`, `#1`):** In master-detail tables, highlight the
  entire active row (soft tint + a single selection bar on the left edge)
  instead of repeating `"View"` links on every row.
- **Reuse controls consistently (`#20`, `#16`):** Keep filter controls uniform
  across the filter bar (do not mix random slicer styles for identical
  categorical filters) and label action buttons explicitly (`Clear filters`,
  `Export CSV`, `Back to Ticket Support` — never generic `OK` or `Submit`).

## 3. Typography, Charts & Microcopy

- **Tight type scale (`#17`):** Stick to 3–4 font sizes across the dashboard
  (e.g., Page Title, KPI Callout, Card Title / Body, Caption/Axis) rather than
  creating micro-variations (`8.2px`, `9.5px`, `10.8px`, `11.5px`, `13px`,
  `15px`, `17px`).
- **Zero AI meta-commentary or unusual characters (`#4`, `#18`):** Never leak
  design rules, robotic prose dashes, pilcrows (`¶`), or section signs (`§`)
  onto the user-facing canvas:
  - ❌ `axis 88%–98% clearly noted · no dual axis` → ✅ `Scale 88%–98%`
  - ❌ `Stacked: Closed + Open = Total Created (67 → 84, +25%)` → ✅ *(delete; the legend and stacked bars already communicate this)*
  - ❌ `Other (residual)` → ✅ `Other`
  - ❌ `Description excerpt` → ✅ `Description`
  - ❌ `Not applicable (Closed)` → ✅ `—` *(tabular empty-cell placeholder only)*
- **Show each fact once per page (`#5`):** Never state the active period in four
  places (header + sub-bar + subtitle + page footer), and never add LLM
  executive-summary banners or chart-footer mini-KPIs duplicating numbers
  already visible in the KPI strip.
- **Calm chart labels:** When there is no formal threshold/target on daily or
  monthly percentages, render them in neutral ink rather than painting every
  bar label green; highlight only a meaningful dip/exception if analytically
  justified. Keep isolated points visible on sparse line series.

## 4. Continuous Gutters & Real Power BI Feasibility (`#9`)

- **Compute continuous vertical gutters from the actual canvas width:**
  Align vertical corridors across every row with zero near-miss offsets.
  Always derive column widths dynamically from the target canvas rather than
  hardcoding numbers from another layout:
  - `usable_width = canvas_width - 2 * outer_margin`
  - Choose a single constant gutter `g` (e.g., `12px` or `16px`) and pick row
    splits whose vertical gutters coincide (such as `6` equal cards over `2`
    or `3` equal cards, or `2/3 + 1/3` over `3` equal columns).
  - *Illustrative examples only (recalculate for your actual canvas — e.g.,
    `1280×720` standard Power BI, `1280×1016` tall report, or `1440×900`
    web/Figma):* on `usable_width = 1248px` with `g = 12px`, `6 × 198` aligns
    cleanly over `2 × 618`, `3 × 408`, and `828 + 408`. Never copy literal
    widths from an example onto a different canvas size.
- **Be transparent about native vs. custom Power BI implementation:**
  When designing mockups meant for real Power BI replication, distinguish
  between 100% drag-and-drop native visuals (`cardVisual`, `tableEx`, standard
  charts, `slicer`, `Text Slicer`) and elements requiring **DAX SVG**
  (`Image URL`) or **`HTML Content`** (such as rounded pill badges inside table
  cells, freeform Kanban cards with photos, or custom vertical lifecycle
  timelines).

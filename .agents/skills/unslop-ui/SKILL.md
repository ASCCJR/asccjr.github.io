---
name: unslop-ui
description: >-
  Universal UI anti-slop design and review skill covering 20 practical rules.
  Use whenever creating, refactoring, or auditing any user interface — web
  apps, React/HTML frontends, forms, modals, tables, lists, Figma mockups,
  portfolio screens, or Power BI / BI dashboards — to eliminate AI-generated UI
  clichés (colored left borders, glows/gradients, emoji icons, fake live dots,
  eyebrow labels, badge overload, redundant copy, inconsistent controls,
  fabricated metrics, and layout shifts). Skip for backend code, CLI tools,
  SQL/pandas data work, data science notebooks, or non-UI logic.
---

# Unslop UI

Eliminate visual noise, redundant copy, and "AI-generated UI" clichés so
interfaces look calm, intentional, and built like mature real-world products.

Use this skill **proactively** when designing or building new UIs, and as a
**cleanup pass ("Unslop Pass")** when auditing existing screens, Figma mockups,
or dashboards.

## Precedence Rule

Follow a real company Design System when one exists. When generic templates,
AI defaults, or broad BI guides suggest adding decorative colored left borders
on every card, putting green pills/checkmarks on every healthy row, using
purple glows/gradients, or padding screens with self-evident subtext, **these
rules take precedence** unless the user explicitly requests otherwise.

## Quick Audit Gate (20 Rules)

Apply every rule whose `Scope` matches the target surface:

### Structure, Hierarchy & Visual Restraint

| # | Scope | Rule | Red Flag to Cut | What to Do Instead |
|---|---|---|---|---|
| **#1** | `All` | **No colored left borders** | Decorative rainbow strips on list items or KPI cards | Use uniform neutral borders (avoid nested borders); reserve a left bar strictly for an *active selection* state |
| **#6** | `All` | **Badges are for exceptions** | Colored pills/icons on normal states (`Delivered`, `On time`, `Within SLA`, `Available`) | Render normal states as quiet neutral text; reserve colored badges strictly for deviations/alerts (`Delayed`, `Breached`, `Pending`) |
| **#11** | `All` | **No glows or gradients** | Neon/purple gradients and diffused colored glow shadows on cards or CTAs | Use solid neutral surfaces, flat color hierarchy, and crisp high-contrast solid primary actions |
| **#12** | `All` | **Emoji are not icons** | OS emojis (`💰`, `🚀`, `🔥`, `⚙️`) or decorative sparkles (`✨`) used as UI icons | Use one cohesive monochrome vector icon family with uniform stroke weight and alignment |
| **#13** | `All` | **No fake live dots** | Green/pulsing "Live" dots on scheduled items, static timestamps, or batch reports | Reserve live indicator dots strictly for genuinely active real-time events or streams |
| **#14** | `All` | **No eyebrow labels** | Decorative uppercase pills/kickers above headlines (`• CATEGORY, REIMAGINED`, `01 · FEATURES`) | Start directly with the real headline |
| **#17** | `All` | **Use fewer font sizes** | 6–7 arbitrary font sizes inside one card or view | Consolidate into a disciplined 3–4 step type scale; rely on weight and contrast rather than inventing new pixel sizes |
| **#20** | `All` | **Reuse components** | Mixing switch, checkbox, dropdown, and segmented button for the same binary choice | Pick one canonical component per interaction type and reuse it consistently across sibling rows and pages |

### Copy, Honesty & Information Density

| # | Scope | Rule | Red Flag to Cut | What to Do Instead |
|---|---|---|---|---|
| **#2** | `All` | **Delete extra text** | Helper sentences explaining obvious field labels, titles, or buttons | Keep only clear label + control/value + action; move truly helpful secondary notes into tooltips |
| **#4** | `All` | **Write plain copy** | Slogans, cute headings, `"X, not Y"` phrasing, or leaked technical meta-commentary | Use literal, dry product terms (`Files`, `Storage`, `Description`, `Other`, `Scale 88%–98%`) |
| **#5** | `All` | **Critique it, then delete more** | Greetings, duplicate dates/filters, LLM summary banners, repeated row metadata | Show each fact once per page; after your first cleanup, do a second pass and cut another redundant layer |
| **#16** | `All` | **Buttons name the action** | Vague buttons (`Submit`, `OK`, `Confirm`) | Name the exact outcome (`Send invite`, `Create term`, `Archive class`, `Export CSV`); keep one filled primary CTA per view |
| **#18** | `All` | **Avoid unusual characters** | Pilcrows (`¶`), section signs (`§`), ornate quotes, robotic prose em-dashes, artificial ellipses (`...`) | Write natural punctuation the way people type; reserve monospace strictly for literal machine text (IDs, code, commands) |
| **#19** | `All` | **Don't invent numbers** | Fabricated vanity metrics (`10,000+ customers`, `99.9% uptime`, `10x faster`) or made-up KPI targets | Show real data, concrete product behavior, or actual source figures only — never invent targets or proof |

### Interaction, Layout & Conventions

| # | Scope | Rule | Red Flag to Cut | What to Do Instead |
|---|---|---|---|---|
| **#3** | `Web/App` | **Never nest modals** | Dialog stacked over dialog (`Modal → Add → Confirm`) | Resolve subtasks inline (chips, inline search, expandable rows) inside a single modal |
| **#7** | `Web/App` | **No layout shift** | Late-loading images pushing controls down, or bold-on-hover shifting text width | Reserve fixed/aspect-ratio dimensions before load and keep layout stable on hover/selection (never change font weight on hover/select) |
| **#8** | `Web/App, BI Tables` | **Make the full row clickable** | Repeated tiny `"View"` / `"Open"` links on every row | Make the entire row interactive/selectable with hover or active state and a subtle right chevron (`>`) when navigating |
| **#9** | `All` | **Study real apps** | Eccentric placements fighting user habits (e.g., checkout total isolated far above CTA) | Follow proven production conventions (keep decisive info next to its action; keep tables quiet until an exception occurs) |
| **#10** | `Web/App` | **Use one skeleton** | Flashing empty states, mismatched generic grids, and chained loaders | Show one coherent skeleton matching the final layout geometry until real content resolves |
| **#15** | `Web/App` | **Fix your scrollbar** | Chunky default browser scrollbars pushing content and breaking right alignment | Use slim, unobtrusive overlay/thin scrollbars (`scrollbar-width: thin`, stable gutter) so column alignment stays locked |

### Complementary Layout, States & Process

Apply alongside `#1`–`#20` whenever matching `Scope`:

- **Empty states & irrelevant sections (`All`):** Hide sections that don't apply. Show an empty state with a CTA only when the user can add the missing data, clearly stating what they get from the feature instead of a dead `"No data"` box.
- **Proximity, dominance & local controls (`All`):** Keep related items close and separate distinct groups with larger gaps; place every control directly next to what it changes; give every view **one dominant element** so cards don't compete at equal weight.
- **Geometry & spacing discipline (`All` / `Web/App`):** Put padding on the parent container instead of duplicating it on every child; use one alignment per section and equal dimensions across sibling controls; use available container width before wrapping or truncating (no arbitrary `max-width` choking wide screens) and keep primary content above the fold on a 14-inch laptop.
- **One term per concept (`All`):** Use the exact same customer-facing word for each concept across every surface — never leak codebase/schema jargon or rotate synonyms (`Workspace` / `Org` / `Account`).
- **Long lists & URL state (`Web/App`):** Lead with a summary and cap long lists behind `"Show more"`; keep active tabs and filters in the URL so views survive refresh and remain shareable.
- **Explore options on large redesigns (`All`):** For major redesigns, sketch 2–3 structurally distinct options in a design tool (e.g., Figma) and align on direction before implementing in code.

## Audit Procedure

1. **Visual & Structural Noise Pass (`#1`, `#3`, `#6`, `#7`, `#8`, `#10`, `#11`, `#12`, `#13`, `#14`, `#15`, `#17`, `#20`):**
   - Apply only the rules matching the target surface's `Scope` (do not invent web skeletons, custom scrollbars, or media aspect ratios on static mockups or Power BI reports).
   - Strip decorative colored left borders, purple glows/gradients, emoji icons, fake live dots, and decorative eyebrow labels.
   - Downgrade every healthy/normal badge or status icon to plain neutral text so real exceptions pop immediately.
   - Consolidate type sizes into a tight 3–4 step ramp and standardize duplicate controls into one reused component.
   - Where interactive, flatten nested modals, widen row click targets, prevent layout/font-weight shifts, fix scrollbars, and unify loading skeletons.
2. **Copy, Honesty & Repetition Purge (`#2`, `#4`, `#5`, `#16`, `#18`, `#19`):**
   - Delete every subtitle that restates its label, every duplicated date/filter stamp, and every AI narrative banner duplicating visible numbers.
   - Replace slogans, vague buttons (`Submit`/`OK`), and unusual characters (`¶`, `§`, robotic dashes/ellipses) with plain, natural action copy.
   - Delete any invented vanity metrics, unverified claims, or fabricated KPI targets.
   - **Run Rule `#5` twice:** inspect what survived and cut at least one more redundant layer (plus any obsolete plumbing/dead code when removing UI in apps).
3. **Domain, Layout & Real-App Check (`#9` + Complementary Craft):**
   - Compare layout hierarchy, proximity, single dominant element, empty states, terminology consistency, and restraint against mature real-world apps in the same category.
   - For **Power BI, analytics, and Figma dashboard mockups**, also read [references/dashboards-bi.md](./references/dashboards-bi.md).
4. **Verification (Exit Gate):**
   - Briefly list each removal or simplification mapped to its rule ID (`#1`–`#20` or complementary principle) without verbose commentary.
   - Whenever a rendered interface or screenshot is available (web preview, Figma export, Power BI capture), inspect the final visual to confirm that **only genuine exceptions** draw alert color, type scale and components are cohesive, and nothing clipped or misaligned after cleanup.

## Reference Docs

- **[references/core-rules.md](./references/core-rules.md)** — Detailed breakdown of all 20 rules (`#1`–`#20`) with concrete, brand-neutral `❌ / ✅` examples and legitimate exceptions.
- **[references/dashboards-bi.md](./references/dashboards-bi.md)** — Practical translation for BI dashboards, KPI strips, tables, Kanban boards, charts, continuous gutters, and Power BI feasibility.

# Unslop UI — Core Rules Reference (All 20 Rules)

Practical UI cleanup rules with concrete, brand-neutral Before/After patterns.

---

## Part 1 — Layout, Copy, Hierarchy & Interaction (`#1`–`#10`)

### #1 No colored left borders
- **Scope:** `All`
- **❌ Before (Slop):** Every item in a list or KPI row has a different 3–4px colored vertical stripe on its left edge (blue, amber, green, purple, red) purely for "visual rhythm," even when color carries no distinct state.
- **✅ After (Clean):** Uniform subtle neutral borders (`1px`), avoiding nested borders. Hierarchy comes from typography, spacing, and alignment.
- **Legitimate exception:** A single left accent bar marking the **currently active/selected row** in a master-detail table or navigation rail — never a rainbow stripe on every item.

### #2 Delete extra text
- **Scope:** `All`
- **❌ Before (Slop):**
  - Form header: `Export transactions` + *"Exporting lets you take your transactions out and save them to a file that you can open in other tools."*
  - Field: `Account` + *"Choose the account you would like to export transactions from."* + dropdown
  - Field: `Dates` + *"Only transactions inside this range will be included in your file."* + date picker
  - Footer under button: *"Clicking this button will start your export. Your file will download automatically when it is ready."*
- **✅ After (Clean):**
  - `Export transactions` → `Account` + dropdown → `Dates` + date picker → `Format` (`CSV` | `PDF`) → `[Export transactions]` button. Put genuinely useful secondary guidance in tooltips, not inline walls of text.

### #3 Never nest modals
- **Scope:** `Web/App`
- **❌ Before (Slop):** Stacked modal chain (`New event` → `Add guests` modal on top → `Create group` modal on top → `Discard this group?` confirmation modal on top), trapping context and breaking cancel/escape paths.
- **✅ After (Clean):** One `New event` modal where `Guests` resolves inline via autocomplete search and removable chips (`[Maya ×] [Jonas ×]`), with a single `Cancel` / `Create event` footer.

### #4 Write plain copy
- **Scope:** `All`
- **❌ Before (Slop):** Promotional, overly clever, or LLM-style phrasing that forces users to decode intent:
  - *"Your files, finally free"* / *"Room to breathe"* / *"Sleep well tonight"* / *"Goodbye, clutter!"* / *"Fast, not bloated"*
  - Technical self-justifications leaked into UI: *"axis 88%–98% clearly noted · no dual axis"*, *"Other (residual)"*, *"Description excerpt"*, *"Not applicable (Closed)"*.
- **✅ After (Clean):** Dry, literal product nouns and verbs:
  - `Files` / `Upload files` / `Storage` / `Backups` / `Shared folders` / `Deleted files`
  - `Scale 88%–98%` / `Other` / `Description` / `—`.

### #5 Critique it, then delete more
- **Scope:** `All`
- **❌ Before (Slop):** A list view cluttered with a greeting (*"Welcome back, Sam. Here is what is happening today."*), three competing summary stat cards above the list, redundant filter pills, and repeated metadata on every row (*"Booked 3 days ago on the website"*, *"Booked 4 days ago on the website"*).
- **✅ After (Clean):** Title + primary action button + clean list with only the essential columns (name, secondary context, date range). Show each fact once per page; on dashboards, delete duplicated period stamps and narrative banners repeating visible KPIs.

### #6 Badges are for exceptions
- **Scope:** `All`
- **❌ Before (Slop):** Every row in a shipment or ticket table displays a colored pill (`[Delivered]` green, `[On time]` blue, `[Within SLA]` green, `[Delayed]` red). When every normal row wears a colored badge, the one urgent exception blends into the noise.
- **✅ After (Clean):** Healthy/normal states render as calm plain muted text (`Delivered`, `On time`, `Within SLA`, `Available` — no pill, no green checkmark). **Only deviations/alerts** wear colored badges (`Delayed`, `Breached`, `Pending`, `Overdue`), pulling the eye immediately to what needs action.

### #7 No layout shift
- **Scope:** `Web/App`
- **❌ Before (Slop):** `<img src="room.jpg" />` rendered above title, date inputs, and CTA button without reserved dimensions — the image loads late and shoves the `Book room` button downward mid-click. Similarly, bolding text on hover or selection causes adjacent elements to jitter horizontally.
- **✅ After (Clean):** Reserve an explicit box (`aspect-ratio: 16 / 9` or fixed `width`/`height` container with neutral placeholder) so controls stay locked in place while media loads, and keep dimensions/font-weight stable across hover and selected states.

### #8 Make the full row clickable
- **Scope:** `Web/App, BI Tables`
- **❌ Before (Slop):** A 5-row list where clicking the person's name does nothing; the user must aim for a tiny underlined `View` link repeated on the far right of every row (`View`, `View`, `View`, `View`, `View`).
- **✅ After (Clean):** The entire row is the hit target with clear hover/focus highlight and a subtle right chevron (`>`) visible before hover for drill-down — or full-row active selection in master-detail tables — eliminating repeated `"View"` text completely.

### #9 Study real apps
- **Scope:** `All`
- **❌ Before (Slop):** A checkout form placing `Total: $64.00` isolated at the very top above shipping address, delivery date, and payment card, far away from the `Place order` button.
- **✅ After (Clean):** Follow battle-tested conventions from mature production apps: place shipping/date/card inputs first, then `Total: $64.00` directly above `Place order`. In BI and enterprise tables, emulate quiet production tools that stay visually silent until an exception occurs.

### #10 Use one skeleton
- **Scope:** `Web/App`
- **❌ Before (Slop):** On page load, an inbox flashes a blank screen → a mismatched `2×2` grid of grey squares → a premature `"No messages yet"` empty state → suddenly snaps into a vertical list of avatar + subject rows.
- **✅ After (Clean):** Show a single coherent skeleton whose geometry matches the real list (circular avatar placeholder + two horizontal text bars per row) until data arrives, then transition cleanly to the real rows (or true empty state only after the request resolves empty).

---

## Part 2 — Visual Polish, Honesty & System Discipline (`#11`–`#20`)

### #11 No glows or gradients
- **Scope:** `All`
- **❌ Before (Slop):** Pricing card or hero panel bathed in a bright purple-to-pink linear gradient with a glowing purple drop shadow (`box-shadow: 0 12px 40px rgba(139, 92, 246, 0.45)`) and a matching gradient primary button.
- **✅ After (Clean):** Clean solid neutral surface (`#F4F4F5` / `#FFFFFF`), crisp dark ink typography (`$24 / month`), and a solid high-contrast button (`#111827`). Use color intentionally for meaning, not neon decoration.

### #12 Emoji are not icons
- **Scope:** `All`
- **❌ Before (Slop):** Navigation or settings list pairing inconsistent OS emojis (`💰 Budget`, `🚀 Savings goals`, `🔥 Bills`, `📈 Reports`, `🎉 Shared with`, `⚙️ Settings`) or AI sparkle icons (`✨`). Emojis look different on Windows, macOS, and iOS and never share visual weight.
- **✅ After (Clean):** One cohesive monochrome vector icon family (e.g., Lucide, Phosphor, Tabler, or Heroicons) at identical pixel size (`16px` or `20px`) and uniform stroke weight (`1.5–2px`).

### #13 No fake live dots
- **Scope:** `All`
- **❌ Before (Slop):** A pulsing green `● Live` pill in the header and green dots next to every item in a schedule — including meetings happening *"Tomorrow at 9:00 AM"*, *"Monday at 2:30 PM"*, and *"Jan 22 at 11:00 AM"* — or a green dot next to a static batch-refresh timestamp (`● Updated 14/08/2026 14:35`).
- **✅ After (Clean):** Show a green indicator dot **exclusively** on an item that is genuinely live right now (*"Started 4 minutes ago"* with a `Join` action). Scheduled future items and static batch timestamps use plain text or a neutral clock icon — no green live dot.

### #14 No eyebrow labels
- **Scope:** `All`
- **❌ Before (Slop):** A centered uppercase pill or kicker floating above the hero headline (`• CRAFT, REIMAGINED`, `01 — PLATFORM OVERVIEW`) that says nothing actionable before the real title.
- **✅ After (Clean):** Delete the eyebrow pill completely and open directly with the clear headline (`Learn to throw a pot in six weeks`), one concise supporting sentence, and primary/secondary actions.

### #15 Fix your scrollbar
- **Scope:** `Web/App`
- **❌ Before (Slop):** A thick, chunky default browser scrollbar (`15–17px` track with arrow buttons) inside a scrollable card or panel that shoves right-aligned prices/actions inward and breaks vertical column alignment.
- **✅ After (Clean):** Style slim, subtle floating/thin scrollbars (`scrollbar-width: thin`, minimal translucent thumb, no bulky track arrows, `scrollbar-gutter: stable` where appropriate) so content alignment stays clean and uninterrupted.

### #16 Buttons name the action
- **Scope:** `All`
- **❌ Before (Slop):** Action rows ending in vague, interchangeable labels:
  - `Invite a teacher` → `[Submit]`
  - `Spring term` → `[OK]`
  - `Class 4B` → `[Confirm]`
- **✅ After (Clean):** Every button states its exact verb + object so consequences are unambiguous:
  - `Invite a teacher` → `[Send invite]`
  - `Spring term` → `[Create term]`
  - `Class 4B` → `[Archive class]`
  - Keep at most one filled primary button per view.

### #17 Use fewer font sizes
- **Scope:** `All`
- **❌ Before (Slop):** A single detail card mixing 7 distinct font sizes (`66px` title, `47px` date, `26px` duration, `41px` location, `22px` address, `34px` note, `61px` price) — breaking visual rhythm and making hierarchy look accidental.
- **✅ After (Clean):** Consolidate the entire card into **3 disciplined sizes** (e.g., `56px` title, `36px` primary metadata/price, `30px` secondary metadata — or on compact UI cards, `18–20px` title, `14px` primary, `12px` secondary) and differentiate emphasis through font weight and ink contrast.

### #18 Avoid unusual characters
- **Scope:** `All`
- **❌ Before (Slop):**
  - `¶ Returns`
  - `§ 1 How to send it back` → `Press “Return” next to your order`
  - `§ 2 When you get your money` → `On your card in 3 days — often sooner`
  - `§ 3 Who pays for shipping` → `We do — both ways`
  - `§ 4 Questions` → `Write to us... we'll reply today`
- **✅ After (Clean):** Natural, human punctuation the way people actually write:
  - `Returns`
  - `How to send it back` → `Press Return next to your order`
  - `When you get your money` → `On your card in 3 days, often sooner`
  - `Who pays for shipping` → `We do, both ways`
  - `Questions` → `Write to us, and we'll reply today`
  - Reserve monospace strictly for literal machine text (IDs, code, terminal commands).

### #19 Don't invent numbers
- **Scope:** `All`
- **❌ Before (Slop):** Landing page or dashboard padded with unverified vanity metrics (`10,000+ Happy customers`, `99.9% Uptime`, `10x Faster`) or invented KPI goals/SLA thresholds (`Meta: 95%`) that do not exist in the underlying data.
- **✅ After (Clean):** Remove fabricated proof completely. On marketing/product screens, replace fake stats with concrete product behavior (`Oat milk: 6 left`, `Rye bread: 2 left`, `Eggs: Order today`). On analytics/BI screens, show only real or explicitly disclosed synthetic dataset figures without inventing targets.

### #20 Reuse components
- **Scope:** `All`
- **❌ Before (Slop):** A settings screen using four completely different controls for four identical boolean toggles:
  - `Bookings` → toggle switch
  - `Cancellations` → checkbox
  - `Reviews` → `Yes ▾` dropdown
  - `Payouts` → `On | Off` segmented pill
- **✅ After (Clean):** Pick **one** canonical control (e.g., toggle switch) and reuse it consistently across all four rows — and across every sibling screen in the product.

---

## Complementary Craft Principles (Layout, States & Process)

### Empty states & irrelevant sections
- **Scope:** `All`
- **❌ Before (Slop):** Rendering an empty `"Webhooks"` card that says `"No data available"` for a user on a workflow where webhooks don't apply — or an empty table with zero explanation and no way to act.
- **✅ After (Clean):** Hide sections that don't apply. When data is genuinely missing and user-creatable, show a concise empty state explaining what the user gets plus a single direct CTA (`Add webhook`).

### Proximity, dominance & local controls
- **Scope:** `All`
- **❌ Before (Slop):** Equal 16px gaps everywhere so titles float midway between two groups, a table sort dropdown stranded in the top-right page header far from the table it controls, and 6 equal-sized panels with no clear focal point.
- **✅ After (Clean):** Tighter spacing within related groups, visibly larger gaps between sections, every filter/sort/action placed directly beside the component it controls, and one clear dominant focal area per view.

### Geometry & spacing discipline
- **Scope:** `All` / `Web/App`
- **❌ Before (Slop):** Applying `padding: 16px` individually on each child inside a padded card (creating double/uneven borders), pairing a `36px` input next to a `42px` button, or capping body content to `max-w-md` inside a wide desktop shell so labels truncate unnecessarily while half the screen sits empty.
- **✅ After (Clean):** Put padding on the parent container, pick one consistent alignment per section, match heights/sizes of sibling controls, let text use available container width before truncating, and keep primary content above the fold on a 14-inch laptop.

### One term per concept
- **Scope:** `All`
- **❌ Before (Slop):** Calling the same entity `"Workspace"` in the sidebar, `"Organization"` in the settings header, `"Tenant"` in an error toast, and `"Account"` on the delete button.
- **✅ After (Clean):** Choose one plain, customer-facing noun (`Workspace`) and use it identically across navigation, headings, tooltips, errors, and buttons — keeping internal schema/codebase terms out of the UI.

### Long lists & URL state
- **Scope:** `Web/App`
- **❌ Before (Slop):** Dumping 120 raw rows immediately on page load without a summary, and storing active tab/filter state only in local component memory so pressing Refresh resets the user back to Tab 1 with cleared filters.
- **✅ After (Clean):** Present a concise summary or top slice capped with `"Show more"`, and sync active tabs/filters to URL query params so views survive refresh and can be shared directly by link.

### Explore structural options on large redesigns
- **Scope:** `All`
- **❌ Before (Slop):** Jumping straight into coding a major page redesign around the first layout idea, then burning cycles rewriting components when the structure doesn't fit real usage.
- **✅ After (Clean):** For substantial redesigns, sketch 2–3 structurally distinct layout directions in a design tool (e.g., Figma) first, compare trade-offs side by side, and confirm the chosen direction before building.


# Project structure

Quick reference for where things go. Folders under `src/` don't have
placeholder files anymore, so a folder simply won't show up in git until
something real lands in it — that's expected, not a bug.

Screens get ported from a static HTML mockup of the whole product (dropped
into the repo root or shared ad hoc when a screen is being built — it isn't
committed, so don't assume it's there). Check it before inventing copy,
icons, colours or table columns for a screen that isn't built yet, rather
than guessing.

```
src/
├── app/                       # Next.js routing only — layouts, pages, route handlers
│   ├── (dashboard)/           # route group — wraps every screen in AppShell
│   │   ├── [slug]/page.tsx    # catch-all -> Home, for nav items with no page yet
│   │   ├── audit-log/page.tsx
│   │   ├── client-management/page.tsx
│   │   ├── client-portfolio/page.tsx
│   │   ├── command-hub/page.tsx
│   │   ├── deadline-tracker/page.tsx
│   │   ├── dev/page.tsx       # dev-only index of every finished page
│   │   ├── dev/[slug]/page.tsx # dev-only catch-all -> any finished container
│   │   ├── documents/page.tsx
│   │   ├── filing-ack/page.tsx
│   │   ├── gstin-connections/page.tsx
│   │   ├── help-support/page.tsx
│   │   ├── notice-register/page.tsx
│   │   ├── notifications/page.tsx
│   │   ├── reports-export/page.tsx
│   │   ├── review-queue/page.tsx
│   │   ├── settings/page.tsx
│   │   ├── state-coverage/page.tsx
│   │   ├── subscription/page.tsx
│   │   ├── sync-api-usage/page.tsx
│   │   └── layout.tsx
│   ├── colors.css             # brand token layer, imported into globals.css
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # redirects "/" -> "/command-hub"
├── containers/                # Feature/page-level components, one folder per feature
│   ├── AppShell/
│   │   ├── AppShell.tsx
│   │   └── index.ts
│   ├── AuditLog/
│   │   ├── AuditLog.tsx
│   │   ├── auditEntries.ts
│   │   └── index.ts
│   ├── ClientManagement/
│   │   ├── AddClientModal.tsx
│   │   ├── ClientManagement.tsx
│   │   ├── index.ts
│   │   └── pipeline.ts
│   ├── ClientPortfolio/
│   │   ├── ClientPortfolio.tsx
│   │   └── index.ts
│   ├── CommandHub/
│   │   ├── ActiveNotices.tsx
│   │   ├── CommandHub.tsx
│   │   ├── KpiRow.tsx
│   │   ├── NoticeIntake.tsx
│   │   ├── NoticeTypeBreakdown.tsx
│   │   ├── RiskDistribution.tsx
│   │   ├── StateWiseHeat.tsx
│   │   └── index.ts
│   ├── DeadlineTracker/
│   │   ├── DeadlineTracker.tsx
│   │   └── index.ts
│   ├── DevIndex/
│   │   ├── DevIndex.tsx
│   │   └── index.ts
│   ├── Documents/
│   │   ├── Documents.tsx
│   │   ├── UploadModal.tsx
│   │   ├── documentItems.ts
│   │   └── index.ts
│   ├── FilingAck/
│   │   ├── FilingAck.tsx
│   │   ├── FilingModal.tsx
│   │   ├── filings.ts
│   │   └── index.ts
│   ├── GstinConnections/
│   │   ├── GstAuthModal.tsx
│   │   ├── GstinConnections.tsx
│   │   └── index.ts
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── index.ts
│   ├── HelpSupport/
│   │   ├── HelpSupport.tsx
│   │   ├── helpData.ts
│   │   └── index.ts
│   ├── Home/
│   │   ├── Home.tsx
│   │   └── index.ts
│   ├── NoticeRegister/
│   │   ├── NoticeRegister.tsx
│   │   └── index.ts
│   ├── Notifications/
│   │   ├── Notifications.tsx
│   │   ├── index.ts
│   │   └── notificationItems.ts
│   ├── ReportsExport/
│   │   ├── ReportModal.tsx
│   │   ├── ReportsExport.tsx
│   │   ├── index.ts
│   │   └── reports.ts
│   ├── ReviewQueue/
│   │   ├── ReviewModal.tsx
│   │   ├── ReviewQueue.tsx
│   │   ├── index.ts
│   │   └── reviewItems.ts
│   ├── Settings/
│   │   ├── AiBehaviourPane.tsx
│   │   ├── DataPrivacyPane.tsx
│   │   ├── NotificationsPane.tsx
│   │   ├── PracticePane.tsx
│   │   ├── ProfilePane.tsx
│   │   ├── RegistryPane.tsx
│   │   ├── SettingRow.tsx
│   │   ├── Settings.tsx
│   │   ├── Toggle.tsx
│   │   ├── index.ts
│   │   └── settingsData.ts
│   ├── Sidebar/
│   │   ├── Sidebar.tsx
│   │   └── index.ts
│   ├── StateCoverage/
│   │   ├── StateCoverage.tsx
│   │   └── index.ts
│   ├── Subscription/
│   │   ├── PlansModal.tsx
│   │   ├── Subscription.tsx
│   │   ├── billingData.ts
│   │   └── index.ts
│   └── SyncApiUsage/
│       ├── SyncApiUsage.tsx
│       ├── index.ts
│       └── syncData.ts
├── components/                # Shared, reusable UI pieces (buttons, tables, inputs, etc.)
│   ├── AiCopilotSheet/
│   │   ├── AiCopilotSheet.tsx
│   │   └── copilotResponses.ts
│   ├── KpiGrid/
│   │   └── KpiGrid.tsx
│   ├── Meter/
│   │   └── Meter.tsx
│   ├── Modal/
│   │   └── Modal.tsx
│   ├── NoticeDrawer/
│   │   └── NoticeDrawer.tsx
│   ├── Sidebar/
│   │   ├── ActiveClientDropdown.tsx
│   │   └── NavItem.tsx
│   ├── StateModal/
│   │   └── StateModal.tsx
│   ├── Table/
│   │   └── Table.tsx
│   └── ui/
│       ├── Badge.tsx
│       ├── ConsultantCard.tsx
│       └── Tag.tsx
├── lib/                       # Core app logic — store setup, API clients, that kind of thing
├── hooks/                     # Reusable React hooks
│   └── useClientNotices.ts
├── types/                     # Shared TS types/interfaces
├── constants/                 # App-wide constants
│   ├── billing.ts
│   ├── clients.ts
│   ├── devPages.tsx
│   ├── navigation.ts
│   └── notices.ts
├── utils/                     # Stateless helper functions
│   └── slugify.ts
└── wrappers/                  # HOCs, context providers
    └── ActiveClientProvider.tsx
public/                        # Static assets
├── file.svg
├── globe.svg
├── next.svg
├── vercel.svg
└── window.svg
```

## Notes on the split

**`containers` vs `components`** — containers own business logic and
composition for a specific feature or page (think `containers/Dashboard`,
`containers/ClientList`). Components are dumb and reusable — they don't know
what feature is using them. If a component needs to fetch data or hold
feature-specific state, it's not a component anymore, it belongs in
containers. Most containers open with `"use client"` because they hold state
or handlers; `AuditLog` doesn't, and shouldn't — an append-only log has
nothing to toggle, so it stays a server component. Add the directive when a
screen actually needs interactivity rather than by habit.

**`lib` vs `utils`** — lib is for things with actual state or side effects
(Redux store, an API client instance, auth setup). utils is just pure
functions — formatting a date, clamping a number, that sort of thing. If it
doesn't need to import anything and doesn't touch the network, it's a util.
Neither is the right home for shared *UI* — a component that renders markup
(even a small one, like `Modal`) belongs in `components/`, not `lib/`, even
if it also carries some interaction logic.

**`wrappers`** — anything that wraps children and changes behavior without
rendering its own UI: context providers, auth guards, error boundaries.
`ActiveClientProvider` is the one example so far — see "Multi-client
architecture" below.

Each container currently exports through an `index.ts` barrel
(see `src/containers/Home`), so imports read as `@/containers/Home` instead
of reaching into the file directly. Worth keeping that pattern as more
containers get added.

**`containers/AppShell`** is the one exception to "one container per
feature" — it isn't a feature, it's the layout shell. It renders `Sidebar` and
`Header` around whatever page the router hands it as `children`, and owns the
state that isn't route-driven but is shared between them: the mobile drawer's
open/close, and now the AI Copilot sheet's open/close — `Header`'s "Ask AI"
button and `Sidebar`'s "AI Copilot" nav item both need to toggle the same
sheet, so the state lives one level up in the shell rather than in either
sibling, and `AiCopilotSheet` itself is rendered once here rather than per
page. `src/app/(dashboard)/layout.tsx` stays routing-only by rendering
`<AppShell>{children}</AppShell>` and nothing else.

**A screen that's really several sub-screens gets one file per pane, not one
giant switch.** `containers/Settings` is the example: six tabs
(`ProfilePane`, `PracticePane`, `NotificationsPane`, `AiBehaviourPane`,
`RegistryPane`, `DataPrivacyPane`), each its own file, with `Settings.tsx`
holding only the tab-pill row and a `Record<SettingsTabKey, ComponentType>`
lookup to pick which one renders. The repeated label/hint/control row inside
every pane is its own `SettingRow`, and the on/off switches are their own
`Toggle` — both colocated in `containers/Settings` rather than
`components/`, since nothing outside this screen uses toggle-style settings
yet. Reach for this split once a screen's tab count makes one file
unreadable; a screen with two or three simple states (like `NoticeRegister`'s
filter pills) doesn't need it.

Navigation is real routes now, not component state. Every screen lives under
the `(dashboard)` route group (`src/app/(dashboard)/command-hub/page.tsx`,
`.../notice-register/page.tsx`, etc.) so the group's `layout.tsx` wraps them
all in `AppShell` without the route group showing up in the URL.
`src/app/page.tsx` just `redirect()`s `/` to `/command-hub`, the default
landing screen.

`src/constants/navigation.ts` is the single source of truth for the nav —
`navSections` (label + icon, grouped the way `Sidebar` renders them) each get
an `href` built by slugifying the label (`src/utils/slugify.ts`), so
`"Notice Register"` becomes `/notice-register` whether or not a page exists
for it yet. `Sidebar` reads `navSections` to render `NavItem` links and mark
the active one off `usePathname()`; `Header` reads the flattened `navItems`
the same way to show the current screen's label in the breadcrumb, via
`navLabelForPath()`. `Header`'s bell is a `Link` to `/notifications` rather
than a button — the only header control wired to a route so far.

The mockup also puts an unread count on the sidebar's Notifications item and
on the bell. That still isn't ported: unread state is held inside
`containers/Notifications` (a `useState` list of unread ids, seeded from the
fixture rather than mutating it) and isn't shared anywhere. The app's one
provider in `wrappers/` (`ActiveClientProvider`) exists for a different piece
of cross-screen state — see "Multi-client architecture" below — so wiring
unread counts into `Sidebar`/`Header` would still mean adding a second one,
not reusing that.

Adding a page is: create `src/app/(dashboard)/<slug>/page.tsx` rendering the
container — the slug has to match `slugify()` of the `Sidebar` label exactly,
which for a plain-word label is just lowercase-with-dashes (`"Sync & API
Usage"` → `sync-api-usage`, `"Reports & Export"` → `reports-export`, `&` is
stripped rather than kept). Container folders drop the `&` the same way, so
that label's container is `ReportsExport`, matching `FilingAck`. Nav items
without a page fall through to `src/app/(dashboard)/[slug]/page.tsx`, a
catch-all that renders `Home`, so an unbuilt nav item still resolves to
something instead of a 404. Still on the catch-all: Notice Workbench and
Litigation Spine. Notifications' "Notification settings" button links to
`/settings`, which now resolves to the real `Settings` screen rather than
falling through — worth remembering that a link written against the
catch-all convention doesn't need updating later, it just starts working
once the page lands. `client-portfolio` runs the opposite way: it has a real
page but no `navSections` entry, since it's reached from
`ActiveClientDropdown` rather than the sidebar — see "Multi-client
architecture" above.

**AI Copilot never gets a page, on purpose.** Every other nav item without a
route falls through to `Home` until it's built; AI Copilot is the one
exception — it isn't a screen, it's a trigger for `components/AiCopilotSheet`,
a slide-out panel rendered once at the `AppShell` level (see below). `Sidebar`
special-cases it by label so it renders as a `<button>` with an "AI" badge
instead of a `NavItem` `Link`, calling `onOpenCopilot` instead of routing —
see `NavItem`'s `onClick`/`badge` props, which exist for exactly this case.

**`components/ui`** holds the design-system primitives shared across
features — `Badge` (the dot + pill used for risk and status), `Tag` (the grey
chip for sections, types, GSTINs) and `ConsultantCard` (also has a `compact`
variant — a one-line avatar/name/email strip — for tighter layouts like the
State Coverage cards). Anything used in more than one place and unaware of
its feature belongs here. Larger shared pieces get their own folder —
`components/NoticeDrawer` (opened from Command Hub, Notice Register and
Deadline Tracker), `components/StateModal` (opened from Command Hub's
State-Wise Heat and the State Coverage page), `components/Table`, the
generic table shell (header row, body rows, click-through, pagination) used
by every table screen — NoticeRegister, DeadlineTracker, ActiveNotices,
StateModal and ClientPortfolio's comparison table all render the same
markup, so it's one component taking `columns` (a `header` + a per-row
`render`, plus optional `cellClassName`/`headerClassName`) and `rows`, with
each screen supplying its own column defs and cell content rather than
copying the `<table>` markup. It paginates at 15 rows by default
(`rowsPerPage`, override per screen or pass `false` to disable — ClientPortfolio's
metric-rows comparison table does, since there's no "next page" of metrics);
row count changes snap the page back to 1 rather than stranding the user past
the last page. Below 1440px it also shows auto-hiding scroll-hint arrows on
whichever edges still have more to scroll (left, right, or both), not just a
static overflow — `headerClassName` exists so a column can tint its own
header (e.g. one client's color in a per-client comparison) without tinting
the data cells under it. If a
second feature needs something a container built, that's the signal to move
it here rather than importing container-to-container. `components/Meter` —
the label/used-of-cap bar with the amber-then-red fill — is that rule playing
out: it started inside `SyncApiUsage` for the API call budget and moved out
once Subscription needed the same bar for every allowance on the plan.
`components/AiCopilotSheet` is chrome rather than a per-feature piece — a
right-side slide-out panel opened from two different places at once
(`Header`'s "Ask AI" button, `Sidebar`'s "AI Copilot" nav item), so it lives
in `components/` from the start rather than starting inside one container.
It answers off the same domain data every screen reads (`allNotices`,
`locations`, `clients` from `constants/`) via keyword matching in its
colocated `copilotResponses.ts`, not a separate canned dataset — asking it
"total demand" returns the same number Command Hub shows.

**Modals** all sit on `components/Modal` (backdrop + centred card) and live
beside the container that opens them — `Subscription/PlansModal`,
`ReportsExport/ReportModal`, `Documents/UploadModal` and so on. Two
conventions hold across all of them:

- The modal takes what it's showing as a prop and returns `null` when there's
  nothing to show (`open`, or the record itself — `filing`, `report`). The
  parent renders it unconditionally and holds the state; the modal decides
  whether to paint. Hooks go **above** that early return.
- A modal reused for several records gets a `key` off the record, so it
  remounts with fresh state instead of inheriting the last one's. `ReportsExport`
  keys `ReportModal` on the report name for exactly this — otherwise the
  toggles you flipped generating one report carry into the next.

**`constants/notices.ts`** is the shared domain data: notice records, GSTIN
locations, consultants, and the tone/format helpers (`riskTone`, `riskBorder`,
`statusTone`, `amountTone`, `deadlineTone`, `deadlineLabel`, `dueDate`,
`rupees`, `surname`) that every notice-related screen renders through. It
lives here rather than inside a container because five features read it
(Command Hub, Notice Register, Deadline Tracker, State Coverage, and the
shared drawer/modal). Three conventions worth keeping:

- Money and deadlines are stored as **numbers** (`amount`, `dueInDays`) and
  formatted at render via `rupees()`/`deadlineLabel()`/`dueDate()`. Tables
  sort and threshold on them, which pre-formatted strings can't support.
  `dueInDays` is **signed** — negative means overdue by that many days, zero
  or positive means days remaining — so one field drives both the "overdue"
  and "due soon" screens instead of needing two.
- Each state's tile quotes a notice count, and the data is topped up to match
  it. That filler is **index-driven, never `Math.random()`** — random data at
  module scope renders differently on the server and client and breaks
  hydration. `dueDate()` follows the same rule from the other direction: it
  computes off a fixed `TODAY` constant, never `new Date()`, so the date
  doesn't drift by render.
- Only data more than one feature reads belongs here. Data a single page owns
  stays colocated with its container instead of being pre-emptively
  centralized — `ReviewQueue/reviewItems.ts`, `Documents/documentItems.ts`,
  `FilingAck/filings.ts`, `Notifications/notificationItems.ts`,
  `ReportsExport/reports.ts`, `AuditLog/auditEntries.ts`,
  `Subscription/billingData.ts`. That file is also where the screen's
  render helpers go (`notificationIcon`, `actorDot`, `syncStatusTone`), so
  the `.tsx` stays layout and the data file owns the mapping. Move any of it
  to `constants/` when, not before, a second feature needs it.

**`constants/clients.ts`** is the other shared domain file, read by Client
Management and GSTIN Connections — it started as `ClientManagement`-only data
and moved here once GSTIN Connections needed the same client/registration
shapes, which is the "move it when a second feature needs it" rule playing
out in practice rather than just a guideline. Mahindra Agri's totals
(`notices`, `demand`, `overdue`) are **derived from `allNotices`/`locations`
in `constants/notices.ts`**, the same source Command Hub, Deadline Tracker and
State Coverage read, so its numbers agree everywhere instead of being a
second, disconnected set of totals. Tata Chemicals has no per-notice data
anywhere in the app, so its registrations are fixture data defined directly
in this file. `gstinRows` is a flattened, client-tagged view across every
client's registrations — what GSTIN Connections' table reads, rather than
that page looping `clients` itself. Registration consent status
(active/expiring/expired/none) is assigned by an index-driven formula, same
`Math.random()`-avoidance rule as `notices.ts`'s filler data.

**`constants/billing.ts`** holds the plan the practice is on and what it has
drawn against it this cycle (`billing.used` / `billing.cap`). Three screens
quote those allowances — Subscription's meters, Sync & API Usage's call
budget, Documents' storage KPI — so they're shared rather than repeated as
literals per page, and `used.gstins` reads `gstinRows.length` instead of
being a fixed number that drifts from Client Management. The plan catalogue
and invoice history stay in `containers/Subscription/billingData.ts`, since
only that screen reads them. Which plan row is "Current", and whether a
switch reads as an upgrade or a downgrade, is derived from `billing.plan` /
`billing.price` rather than a flag on each plan, so changing the subscription
is one edit.

## Multi-client architecture

The app now models more than one client practice at once, via
`wrappers/ActiveClientProvider`. It holds `clientKey` (`useState`, default
`PORTFOLIO_KEY`, a sentinel meaning "no client picked yet" — distinct from
any real `client.key`) and derives `client` off it from `constants/clients.ts`'s
`clients` array, exposed through the `useActiveClient()` hook. It's mounted
once in `containers/AppShell/AppShell.tsx`, wrapping the whole 3-pane frame,
so any screen under `(dashboard)` can read it.

Per-client domain data lives in `constants/notices.ts` as
`locationsByClient` / `noticesByClient` / `allNoticesByClient` (keyed the
same way as `clients`), and `hooks/useClientNotices.ts` is how screens read
their active client's slice — it falls back to the first client's book when
`clientKey` is still the portfolio sentinel, rather than indexing
`undefined`, since the screens that call it (Command Hub's panels,
NoticeRegister, DeadlineTracker, StateCoverage, Header) are only reachable
once a client is actually picked. Switching clients doesn't reset navigation
— `AppShell` keys `AiCopilotSheet` on `clientKey` so the copilot's
conversation restarts per client instead of carrying the previous one's chat.

**`containers/ClientPortfolio`** is the practice-wide landing screen — a
hero band of combined stats, one card per client, and a cross-client
comparison table (metrics as rows, one column per client, via
`components/Table`'s horizontal scroll rather than a bespoke wrapper). It's
reached only from `components/Sidebar/ActiveClientDropdown`'s "View Client
Portfolio" link, not from the main nav — picking it sets `clientKey` back to
`PORTFOLIO_KEY`, and a card's "Enter Workspace" button (or picking a client
from the dropdown while on Portfolio) calls `setClientKey` and routes to
`/command-hub`.

`constants/navigation.ts` exports two section lists for this reason:
`navSections` (the normal per-client nav) and `portfolioNavSections` (swaps
COMMAND for a single "Client Portfolio" item, keeps CASEWORK and PRACTICE,
drops AI Copilot from ACCOUNT — there's no client to converse about yet).
`containers/Sidebar` picks between them off `clientKey === PORTFOLIO_KEY`,
read live rather than off the route, so a client-agnostic page reached from
Client Portfolio's reduced sidebar (Review Queue, Documents) doesn't
snap back to the full per-client nav just because the URL changed. The
PRACTICE section (Client Management, GSTIN Connections, Sync & API Usage) is
practice-wide rather than per-client, so it shows on Client Portfolio too,
but drops out of the normal per-client sidebar once a client is picked.

## Dev sandbox and the hidden/toggle split

Two independent mechanisms currently control whether a finished screen is
reachable on its real route — worth keeping straight, since they don't
always agree:

- **`hidden?: boolean` on a `NavItem`** (`constants/navigation.ts`) is a nav
  metadata flag — it drives the "HIDDEN" vs "LIVE" badge shown on `/dev`'s
  index and on sidebar items while inside `/dev`. It does not by itself
  change what a page renders.
- **Each `page.tsx`'s own toggle** is what actually decides: every page under
  `(dashboard)` imports both its real container and `Home`, and returns one
  with the other commented out (see `settings/page.tsx`,
  `help-support/page.tsx`) — flipping which `return` is live is a one-line
  edit, no deletion involved. This is hand-maintained per page and isn't
  guaranteed to match a nav item's `hidden` flag.

`/dev` exists so the dev team can always reach a finished container
regardless of either toggle. `containers/DevIndex` lists every nav item whose
slug has an entry in `constants/devPages.tsx`'s `devPageComponents` (a
slug -> component map covering every finished container, whether or not it's
wired live) — items without a container yet (Notice Workbench, Litigation
Spine) are left out entirely, since a `/dev` link should never 404 or fall
through to Home. `app/(dashboard)/dev/[slug]/page.tsx` is the matching
catch-all, rendering `devPageComponents[slug] ?? Home`. `containers/Sidebar`
special-cases `isDev` (pathname is `/dev` or starts with `/dev/`) to prefix
every link with `/dev` and show the "HIDDEN" badge from the nav item's
`hidden` flag, plus a "DEV" pill next to the LitWatch wordmark so it's
obvious which mode you're in.

## Styling

Base tokens (colors, radii, shadows, sidebar/header sizing) live in
`src/app/globals.css` as CSS variables and are also wired into Tailwind's
`@theme`, so you can use either `var(--surface2)` or `bg-surface2` depending
on what's cleaner in context.

`src/app/colors.css` is a second, separate token layer — `@import`ed at the
top of `globals.css` — for a newer purple brand identity (`--primary`,
`--secondary`, plus `light`/`medium`/`dark` triads for red/green/warning),
wired into Tailwind the same way via its own `@theme inline` block. It's
additive prep rather than a replacement: nothing in `src/` renders with
these tokens yet (no `bg-primary`, `text-medium-green`, etc. in use), so
don't assume `--accent`/`--surface2`/etc. from `globals.css` are being phased
out — they're still what every existing screen renders with.

`--font-mono-app` is `"SFMono-Regular", Consolas, monospace` — no Google
Font. It used to lead with `var(--font-jetbrains-mono)` loaded via
`next/font/google` in `src/app/layout.tsx`, but that specific asset started
404ing on Google's CDN (reproduced on a clean `.next` rebuild, so not a stale
cache), which fails the whole production build. Dropped rather than chased,
so mono text — notice IDs, GSTINs, amounts — renders in the system fallback
instead. If it ever needs to come back, self-host via `next/font/local`
rather than re-adding the remote fetch, so a build never again depends on a
single external asset staying up.

Spacing isn't tokenized — it's hardcoded per component on a rough 4px scale
(2–6px tight, 12–14px base, 16–20px medium, 22–30px large). That was a
deliberate call in the original design, not an oversight, so don't feel
obligated to invent `--space-*` tokens unless the team decides to formalize
it later.

`html`/`body` are locked to `100vh`/`100vw` with `overflow: hidden` — the
page itself never scrolls, individual panes do. On top of that fixed shell,
the 3-pane app frame (`AppShell`) is responsive down to mobile widths using
Tailwind's default `sm`/`md`/`lg`/`xl` breakpoints: `Sidebar` collapses into
an off-canvas drawer below `lg` (toggled from `Header`'s hamburger button),
`Header`'s secondary controls (status pill, search label, button labels) hide
progressively at `sm`/`md`, and every KPI row (`KpiGrid`, plus Command Hub's
own) reflows `grid-cols-2 → md:grid-cols-3 → xl:grid-cols-5` regardless of
how many cards it holds, so a 4-card row (Review Queue, Filing & Ack,
Documents, Client Management, GSTIN Connections, Sync & API Usage) sizes its
cards identically to a 5-card row instead of stretching wider to fill the
gap. Follow that same pattern for new panes — reflow/hide with breakpoints on
the component that needs it, not globally.

Two things that bite specifically at narrow widths:

- **Anchor an overlay to its trigger, not to the section around it.**
  `ActiveClientDropdown`'s panel used a hardcoded `top-[62px]`, the measured
  height of the label plus the button above it, which slid out of alignment
  the moment that block's height changed. It now hangs off a `relative`
  wrapper around the trigger with `top-full`, and carries
  `max-h-[min(320px,50vh)] overflow-y-auto` so a short viewport scrolls the
  list instead of pushing its last row off-screen.
- **Keep `<option>` text short.** A native `<select>`'s popup is drawn by the
  browser at the width of its longest option, outside the page — it can't be
  clipped or repositioned from CSS. The client pickers therefore render
  `client.shortName` ("Mahindra Agri"), not the full legal name, which
  otherwise spills past the viewport on a phone. If a select ever needs
  guaranteed containment, replace it with a custom dropdown built like
  `ActiveClientDropdown` and lift that into `components/`.

Icons in `Sidebar`/`Header` are plain Unicode glyph characters (`⬡` `⏱`
`✦` `＋` etc.), not an icon library or files in `public/` — pulled from the
mockup's `.nav-icon`/`.hdr-btn` markup. A few icons that need to react to
interaction state (the client-switcher chevron/checkmark, the mobile
hamburger/close) are small inline SVGs using `stroke="currentColor"` instead,
so they inherit the button's text color on hover/active without needing
separate assets per state.

Buttons don't get a pointer cursor for free — Tailwind's preflight resets
`<button>` to `cursor: default`. Add `cursor-pointer` explicitly on any
clickable button (see `Header`). `NavItem` renders a `next/link` `Link` by
default, which is exempt — anchors keep the pointer cursor without help —
but its `onClick` mode (AI Copilot) renders an actual `<button>`, so that
branch adds `cursor-pointer` itself rather than inheriting the Link branch's
exemption.

## Charts

Charts use **Recharts** (the only runtime dependency beyond Next/React), with
colours read from the same CSS variables as everything else —
`stroke="var(--accent)"`, never a hex literal. Three conventions apply to every
chart, each of them fixing a real Recharts default:

- **`accessibilityLayer={false}`** on the chart root. It defaults to on, which
  makes the chart focusable, so clicking one paints a focus rectangle around
  it. `globals.css` clears any stray focus ring inside `.recharts-wrapper` as
  a backstop.
- **`isAnimationActive={false}`** on both the series and the `Tooltip`.
  Series animation is the load-in reveal (parked for now — drop the prop to
  bring it back); on the tooltip it stops the card sliding in from the chart's
  top-left corner on every hover.
- **Custom `content` on the `Tooltip`.** The default colours the text by
  series; ours puts a colored swatch beside plain ink text, with the caret
  drawn by the `.chart-caret` class in `globals.css`. That class flips edges
  off Recharts' own `recharts-tooltip-wrapper-left/-right`, so the caret keeps
  pointing at the data when the card flips near a chart edge.

Categorical axes (the notice-type bars) set `interval={0}` with angled labels:
hiding a label there would orphan its bar, unlike a time axis where a missing
month can be inferred.

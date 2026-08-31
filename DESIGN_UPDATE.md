# Design system migration — colors & typography

This tracks the gap between the current styling in this repo and the target
design tokens (`colors.css`, `font-sizes.css`, `globals.css`, `layout.tsx`)
that were handed over as the reference spec. Nothing here has been applied
yet — it's a punch list to work from.

## Current state

Everything lives in one file, `src/app/globals.css`, plus font loading in
`src/app/layout.tsx`:

- Colors are flat hex values on `:root` (`--bg`, `--surface`, `--text`,
  `--text2`, `--text3`, `--azure`, `--accent`, `--gold`, `--red`, `--green`,
  `--purple`, `--teal`, ...), mapped straight into Tailwind via
  `@theme inline`. Light theme only — no `.dark` block exists.
- No font-size scale. Every text size in the app is an arbitrary Tailwind
  class like `text-[11px]` or `text-[12.5px]` — **356 occurrences across 39
  files**, mostly in `src/containers/**`. Base size is `13px` set directly on
  `html, body`.
- Fonts are Google-hosted: `Inter` as `--font-sans`, `JetBrains Mono` as
  `--font-mono-app` / `.mono` (`src/app/layout.tsx`). No local font files.
- No `shadcn`, `tw-animate-css`, or `next-themes` in `package.json`.

## Target state (from the reference files)

- `colors.css` — a token set keyed to brand purple: `--color-primary
  (#371e71)`, `--color-secondary (#1d1235)`, `--color-light-blue`,
  `--color-ghost-white`, `--color-dark-grey`, plus three semantic triads
  (red/green/warning, each light/medium/dark) and a `-foreground` pairing
  convention for every color (`--color-x-foreground`) so text-on-background
  contrast is declared once per token instead of picked ad hoc per usage.
- `font-sizes.css` — a 10-step scale (`--text-12` through `--text-50`), each
  with a paired line-height (120% across the board) and letter-spacing.
  Replaces all arbitrary `text-[Npx]` usage.
- `globals.css` — pulls in `tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`,
  and `font-sizes.css`; adds a real `.dark` theme via shadcn-style vars
  (`--card`, `--popover`, `--sidebar-*`, `--chart-*`, `--destructive`, etc.);
  applies fonts via `font-matter` on `body`, not a hardcoded family.
- `layout.tsx` — swaps Google `Inter`/`JetBrains Mono` for Google `Geist`
  (`--font-sans`) and a local variable font `Matter` (`--font-matter`, 6
  weights × normal/italic, loaded via `next/font/local`).

## Changes to make

### 1. Colors
- [ ] Add `colors.css` with the primary/secondary/light-blue/ghost-white/
      dark-grey tokens and the red/green/warning triads + `-foreground` pairs.
- [ ] Decide the mapping from the current ad hoc palette to the new tokens —
      current `--accent`/`--azure` (#1a6fd4) has no direct match in the new
      set and needs an explicit decision (keep as a one-off token, or fold
      into `--color-primary`).
- [ ] Introduce a `.dark` block — doesn't exist today; confirm whether dark
      mode is actually in scope before pulling in `next-themes` /
      `.dark`-variant wiring.
- [ ] Replace the two raw inline shadow colors (`rgba(0,0,0,0.2)` in
      `src/components/Modal/Modal.tsx`, `rgba(0,0,0,0.25)` in
      `src/containers/ReportsExport/ReportModal.tsx`) with the shadow tokens
      once those are re-established under the new system.

### 2. Typography
- [ ] Add `font-sizes.css` with the `--text-12` … `--text-50` scale.
- [ ] Map the 18 distinct pixel values currently in use
      (9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 15, 16, 18, 20, 22,
      30, 34px) onto the nearest scale step, and sweep all 356 `text-[Npx]`
      occurrences across the 39 files below to the matching `text-NN` class.
      Heaviest files: `ClientManagement/ClientManagement.tsx` (23),
      `GstinConnections/GstAuthModal.tsx` (28), `Subscription/Subscription.tsx`
      (21), `AuditLog/AuditLog.tsx` (9), `Notifications/Notifications.tsx`
      (11), plus the rest of `src/containers/**`.
- [ ] Two `text-[clamp(...)]` responsive sizes (`KpiGrid.tsx`,
      `CommandHub/KpiRow.tsx`) don't fit a fixed-step scale — needs a call on
      whether they stay custom or get a dedicated token.
- [ ] Retire the hardcoded `font-size: 13px` on `html, body` once a base
      token/step is chosen from the new scale.

### 3. Fonts
- [ ] Swap `next/font/google` `Inter` → `Geist` in `layout.tsx`.
- [ ] Source the `Matter` font family (10 weight/style .ttf files) and wire
      up via `next/font/local`, replacing the current `--font-sans` usage
      with `--font-matter` on `body`.
- [ ] `JetBrains Mono` / `.mono` usage (78 occurrences across ~26 files) isn't
      addressed by the reference files — confirm it's staying as-is or gets
      folded into the new font stack.

### 4. Dependencies
- [ ] `tw-animate-css` and shadcn's `tailwind.css` base are referenced by the
      target `globals.css` but aren't installed — add if this migration goes
      ahead, or drop those imports if shadcn primitives aren't actually
      wanted here (current `src/components/ui/*` are hand-built, not
      shadcn-generated).

## Open questions before starting

- Is dark mode actually going in, or is the `.dark` block in the reference
  file just boilerplate that should be dropped?
- Where does `--accent` (#1a6fd4, used in `CommandHub/*` inline styles) map
  in the new palette — is it being retired or kept as an extra token?
- Are the `Matter` font files available to drop into `src/assets/font/`, or
  does sourcing them block this work?

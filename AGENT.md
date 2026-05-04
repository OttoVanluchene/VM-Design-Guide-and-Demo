# VM Design Guide — Agent instructions

This repository is the **canonical design system and documentation site** for future Next.js applications. It is built with **Next.js (App Router)**, **Tailwind CSS v4**, **shadcn/ui** using the **Base UI** stack (`style: base-nova` in `components.json`), and **`@base-ui/react`**.

---

## Non-negotiable rules

1. **Use only Base UI–backed shadcn components**  
   The project is configured for the Base UI variant. When adding components, use the shadcn CLI so the generated files match this stack. Do not swap in Radix-only patterns or hand-written primitives that bypass shadcn’s Base UI components.

2. **Never edit files under `components/ui/`**  
   Treat `components/ui/*` as **vendor output**. Customization happens through **theme tokens** and **Tailwind configuration** (including `app/globals.css` `@theme` / CSS variables), not by modifying button, dialog, etc. source.

3. **Always add or update shadcn pieces via the CLI**  
   Use official CLI commands (see below). If a component is missing, add it — do not paste partial implementations into `components/ui`.

4. **Allowed customization surface**  
   - `app/globals.css` (CSS variables, `:root` / `.dark`, `@theme inline` mappings)  
   - Tailwind-related project config as used by this repo (Tailwind v4 is largely CSS-driven here)  
   - App routes, layouts, and **demo-only** components under `app/` (or a dedicated `components/demo/` folder if introduced)  
   - Documentation copy and examples that **import** `@/components/ui/*` without editing those files.

---

## Brand palette (semantic mapping)

These are the **product-facing** colors. Implement them as shadcn **theme tokens** (CSS variables) so components keep using `bg-primary`, `text-muted-foreground`, etc.

| Role | Hex | Typical class / token |
|------|-----|------------------------|
| Primary | `#00365C` | `bg-primary`, `text-primary` — maps to `--primary` |
| Brand accent | `#EC635B` | `bg-accent`, `text-accent-foreground` — maps to `--accent` / `--accent-foreground` |
| Background | `#FFFFFF` | `bg-background` |
| Background alt | `#F7F8FA` | `bg-secondary` (or `--secondary` depending on layout needs) |
| Border | `#E5E7EB` | `border-border` — `--border` / `--input` as needed |
| Muted text | `#6B7280` | `text-muted-foreground` — `--muted-foreground` |

**Note for implementers:** After setting hex values, verify **contrast** for `primary-foreground`, `accent-foreground`, and focus rings (`--ring`). Adjust only via CSS variables in `globals.css`, not by editing individual UI components.

---

## Repository facts (current setup)

- **Package manager:** npm (`package-lock.json` present).  
- **Next.js:** 16.x (see `package.json`). Dev script uses Turbopack: `npm run dev`.  
- **shadcn:** CLI available as project dependency; **`components.json`** sets `"style": "base-nova"`, `rsc: true`, `tailwind.css` path: `app/globals.css`.  
- **Aliases:** `@/components`, `@/components/ui`, `@/lib`, `@/hooks` per `components.json`.

---

## Site structure (goals)

| Area | Purpose |
|------|---------|
| **Home / components showcase** | One-page demo of the **most common** shadcn components (buttons, inputs, cards, dialogs, etc.) using **only** imports from `@/components/ui/*`. |
| **Style & responsive** | Separate route documenting **visual tone**, spacing, typography expectations, breakpoints, and responsive patterns — all aligned with Tailwind and theme tokens. |
| **Blocks (future)** | Reusable section templates built **only** from existing shadcn components. Each block doc must include: **CLI command(s)** to install required components, and a **copy-paste usage** snippet. |

When building pages, prefer **clear navigation** between “Components”, “Style & layout”, and “Blocks”.

---

## Commands — adding shadcn components

Always prefer the **shadcn CLI** from the project root so `components.json` is respected.

```bash
npx shadcn@latest add <component>
```

Examples (run only what you need):

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add label
```

For multiple components:

```bash
npx shadcn@latest add dialog dropdown-menu select tabs toast
```

**Do not** manually create or fork files under `components/ui` to “match” the docs online.

---

## Consuming this design system in other Next.js apps

Document for consumers (and follow when extracting):

1. **Align stack:** Next.js + Tailwind v4 + shadcn with **`style: base-nova`** (or the then-current Base UI style name) and `cssVariables: true`.  
2. **Copy theme contract:** Replicate the **CSS variable definitions** from `app/globals.css` (`:root` / `.dark`) and `@theme inline` mappings so token names match (`background`, `primary`, `accent`, etc.).  
3. **Install components via CLI** in each app using the same `components.json` conventions (aliases, `rsc`, style).  
4. **Optional:** Publish a small **internal package** or git subtree later for shared `globals.css` snippets — but until then, treat this repo as the **source of truth** for colors and spacing tokens.

---

## Implementation checklist (for agents)

- [ ] New UI need? → `npx shadcn@latest add …`  
- [ ] Visual change? → Update **`app/globals.css`** (and any Tailwind v4 theme extensions), not `components/ui/*`.  
- [ ] Demo copy or layout? → `app/` (or dedicated demo components), importing primitives from `@/components/ui`.  
- [ ] Block docs? → CLI install section + code block with **copy** affordance in the UI.  
- [ ] Dark mode? → Keep `.dark` variables consistent with brand (test both modes).

---

## Quality bar

- **Professional, trustworthy** base with **coral accent** for energy — reflect that in examples and imagery, not in one-off hex literals in TSX (use theme classes).  
- **Responsive:** showcase and document mobile-first patterns using Tailwind breakpoints.  
- **Accessibility:** prefer semantic HTML in demo pages; rely on Base UI + shadcn defaults for behavior — do not patch overrides inside `components/ui`.

---

## Summary

**This repo is documentation + theme + demos.** Components are **generated and frozen** under `components/ui`. All brand and UX consistency is enforced through **shared CSS variables and Tailwind theme**, with **shadcn CLI** as the only way to grow the primitive set.

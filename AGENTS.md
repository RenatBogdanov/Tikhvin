# Project instructions

This repository is an independent editorial atlas of Tikhvin. Treat it as a small cultural/urban research publication, not as a generic tourism landing page or SaaS application.

## Design direction

Read `DESIGN.md` before changing visual code. The atlas map is the primary interface; do not replace it with a generic list of map pins. The current design is a northern historical atlas: paper #F0F0E8, spruce ink #203B35, river blue #6D929E and brick #A75F49. Display typography is Cormorant Garamond; interface typography is Golos Text; IBM Plex Mono is reserved for coordinate, date and source metadata.

## Recommended GitHub skills

Use these as references/checklists when working on the site; do not blindly copy their demos or install a competing design system.

- [Anthropic — frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md): distinct visual direction, intentional typography, non-generic composition and copy.
- [Impeccable](https://github.com/pbakaus/impeccable): detailed workflows for layout, typesetting, color, critique and final polish. Particularly useful references: `reference/layout.md`, `reference/typeset.md`, `reference/craft-floor.md`.
- [Vercel — web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines): responsive behavior, keyboard access, contrast, content handling and interaction quality.
- [Vercel — Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines): the broader implementation checklist for accessible and robust web interfaces.

## Rules for future changes

- Preserve the shared left and right alignment axes and documented spacing tokens.
- Avoid generic AI patterns: purple gradients, over-rounded cards, arbitrary icon circles, repeated all-caps labels, identical three-card grids, and decorative monospace text.
- Do not replace Oranienbaum or Golos Text with Inter, Montserrat, Roboto or another default family without an explicit design reason.
- Keep prose left-aligned and readable; use PT Mono only for actual measurements, coordinates and compact technical values.
- Keep color functional and consistent between map markers, filters, legends and detail states.
- Prefer semantic HTML, visible focus, real link destinations, reduced-motion support and mobile layouts that reflow rather than shrink.
- Do not invent historical facts, addresses, dates, image credits or opening hours. Mark uncertain data and add a source link.
- When adding photos, verify that they depict the named Tikhvin object and check their usage rights. Prefer documented, stable image URLs or local assets with attribution.

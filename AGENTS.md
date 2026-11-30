## Learned User Preferences

- When updating the personal site, keep changes text-only unless the user explicitly asks to change layout, spacing, fonts, colors, images, buttons, or navigation.
- When replacing paragraphs, preserve existing in-copy links (for example MedArc and internal project pages) unless the user says otherwise.
- Avoid em dashes in site copy unless the user requests them.
- In narrative bios, the user sometimes wants project work referenced at the concept level or with short names rather than full formal titles.
- For the Research and Projects page intro, deepen research-specific detail while keeping a research-statement tone rather than a personal-homepage voice.
- After visible copy changes, verify wrapping on desktop and mobile so text does not overflow or look cramped.
- For portfolio or project cards the user wants gone, remove the underlying data entry rather than leaving a hidden or empty card.
- When the user caps length (for example about three sentences), keep expanded project blurbs within that limit.

## Learned Workspace Facts

- Homepage hero and long-form bio blocks are driven from `src/data/siteContent.js`; the Research landing intro string lives in `src/pages/Research.jsx`.
- Research project listings and section groupings are configured in `src/data/projects.js`.
- Conference and poster cards (including venue tags) are configured in `src/data/publications.js`.
- The previous expandable “Still curious?” UI is preserved under `src/archive/home-still-curious-archive.jsx` while the live button targets `#contact`.
- Verification in this repo is commonly done with `npm test`, `npm run build`, and `npm run lint`; `pnpm` may be unavailable in some agent shells.

## Live site status

Read `docs/status.md` when present. Start or refresh it after each meaningful
site checkpoint and before handing back substantive work, including blocked
work. Keep a short snapshot of the affected pages, the copy or project data
that changed, desktop and mobile checks, and the next step. Record publication
state when it is known and link to the relevant change.

## Agent Process Hygiene

- If the local Mac gets laggy, apps such as Chrome/Spotify fail to launch, or
  MCP/Python/node children pile up under Codex/Cursor, use the
  `cleaning-agent-process-storms` skill before killing processes.

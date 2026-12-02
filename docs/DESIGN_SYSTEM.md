# Design System

Tokens are defined in `frontend/src/styles/tokens.css` and integrated with Tailwind CSS in `frontend/tailwind.config.ts`.

## Palette

- **Dark Mode (Default)**: Graphite/charcoal surfaces (`--bg: #101215`, `--surface: #171B20`, `--surface-2: #20242A`) with warm bronze accent (`--bronze: #C69B65`, `--bronze-light: #DDB685`).
- **Light Mode**: Warm ivory surfaces (`--bg: #F7F4EE`, `--surface: #FFFFFF`, `--surface-2: #F2EDE2`) with deep bronze (`--bronze: #8F6E45`).
- **Semantic Status**: Emerald (`--emerald`), Amber (`--amber`), Red (`--red`), Blue (`--blue`).

## Typography

All fonts are bundled locally via `@fontsource/*`:
- Display: `Space Grotesk`
- Body: `Inter` + `Noto Sans Sinhala`
- Technical / Code / IDs: `JetBrains Mono`
- Sinhala prose helper: `.si` (`Noto Sans Sinhala`)


## Consolidation

Apply UI_UX_GUIDELINES.md for every frontend change. The consolidation reuses the graphite, charcoal and bronze variables verified against dummy.html. The domain grid uses 16px gaps and 20px padding. Native form controls and existing button/card components preserve keyboard behavior.

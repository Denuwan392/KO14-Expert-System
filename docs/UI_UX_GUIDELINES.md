# KO14 interface standard

This is a mandatory standard for frontend changes. Inspect dummy.html and the existing tokens before editing.

Use the existing graphite/charcoal surfaces, bronze accent, technical borders and established font families. Reuse CSS variables from tokens.css. Semantic green means supported evidence, amber means unresolved evidence, red means contradiction. Text must communicate status alongside color.

Use 28–32px page titles, 18–20px section headings, 14–16px reading text and 12px technical metadata. Use 4/8/12/16/24px spacing increments. Keep introductions to two lines. Primary actions belong at the bottom of equal-height entry cards. Show six domain cards in three desktop columns, two tablet columns and one mobile column.

Navigation names describe user goals. Keep development phase and compatibility terminology out of primary navigation. Domain entry cards contain an icon, short KB identifier, title, purpose and one primary action. Place demonstrations under Evaluation and Demonstration. Place detailed knowledge within the selected workspace.

Select the objective before collecting evidence. Guided mode emphasizes the backend-selected question. Advanced mode exposes structured evidence and existing laboratory records. Keep the active three-column layout. Use Overview, Observations & Evidence, Reasoning and Sources tabs. Use progressive disclosure for native data. Keep important findings and next actions visible. Empty assessments must state the actual evidence limitation.

Use native labels, buttons, form controls, focus indicators and heading hierarchy. Loading and errors must appear inline and support retry. Disable conflicting actions during network mutations. Avoid browser alert dialogs. Preserve canonical API values in both languages. Translate interface text using reviewed mappings and document scientific prose that remains English.

Use short opacity/position transitions, respect reduced-motion and avoid animations that move focus. No raw CLIPS expressions in User View. Academic View must retain real rule IDs, fact bases, produced facts, salience and knowledge versions. Print/export must identify the consultation and preserve uncertainty.

Acceptance requires real browser checks at 1440×900, 1280×800, 1024×768, 768×1024 and 390×844. Check overflow, sticky navigation, wrapping, contrast, keyboard operation, localization, themes and reduced motion. Capture screenshots and document actual failures and fixes.

## Shared tokens and interaction rules

The canonical values are in frontend/src/styles/tokens.css; do not duplicate literal colors in feature code.

|Token|Dark|Light|Use|
|---|---|---|---|
|--bg|#101215|#F7F4EE|Page|
|--surface|#171B20|#FFFFFF|Panel|
|--surface-2|#20242A|#F2EDE2|Nested controls|
|--border|#353B42|#D8CFBE|Thin boundaries|
|--text|#F2F0EB|#1A1D22|Primary text|
|--text-2|#A1A8B1|#4A4F57|Reading support|
|--bronze|#C69B65|#8F6E45|Primary action and links|
|--emerald|#5F8A72|#2F6B4B|Supported evidence|
|--amber|#C9A24A|#946A16|Possible or insufficient evidence|
|--red|#B8675C|#A34137|Contradiction and destructive actions|

Inter/registered Sinhala font serves reading text; Space Grotesk serves display headings; JetBrains Mono serves technical metadata. Reserve primary bronze buttons for the next investigation action, neutral buttons for secondary actions and red for rejection. Use consistent row padding and flexible wrapping instead of fixed label widths. Avoid clipping OPEN/DEFERRED badges. Technical tables may scroll inside their panel, never force page overflow.

Forms must have programmatic accessible names, visible labels, qualitative answer labels and inline validation. Preserve keyboard focus visibility and logical source order when columns collapse. Aim for WCAG AA reading contrast; browser inspection is not a full accessibility certification. Touch controls should provide comfortable spacing and roughly 40–44px targets where practical. Use loading text for initial requests, disable competing mutations and retain data when showing errors. Empty states explain whether no session, no findings or insufficient evidence is the cause. Never imply safety or certainty from an empty question queue.

Existing GSAP page entrances remain available. New evidence panels use the existing short transition class, with no focus movement or continuous decoration. Respect prefers-reduced-motion in CSS and GSAP. Future agents must compare screenshots at every required breakpoint and exercise the actual changed flow with the real backend before reporting visual completion.

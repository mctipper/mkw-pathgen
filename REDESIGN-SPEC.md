# Redesign Specification: Layout

## 1. Overview
This specification defines the UI layout redesign for the Mario Kart World Path Generator (`mkw-pathgen`).

---

## 2. Layout & Responsive Behavior

### 2.1 Viewport-Locked Desktop Layout (`>= 768px`)
- The root `.layout` container occupies the full viewport height (`height: 100dvh`, `grid-template-rows: auto 1fr`, `overflow: hidden`) so the page itself never scrolls.
- Below `<header>`, a two-column main container holds the **Map Pane** (left) and the **Controls & Results Pane** (right).

#### Left Pane — Map & Overlays
- Takes up to **50% of the viewport width** and up to **100% of the remaining height** below the header (whichever constrains it first).
- `.base-map` scales proportionally (`max-width: 100%`, `max-height: 100%`, `width: auto`, `height: auto`) to preserve its aspect ratio.
- `.track-icons-layer` and `.path-lines-layer` remain positioned directly on top of `.base-map`.
- `syncElementToImage` in `src/ui/syncToBase.ts` must sync `width`, `height`, `left`, and `top` relative to the map container so overlays stay aligned if the map is centered vertically or horizontally within the left pane.
- `syncElementWidthToImage` is no longer needed for `.map-controls`, as controls now live in the right pane rather than below the map.

#### Right Pane — Controls & Scrollable Results
- Occupies the remaining horizontal space (`>= 50%` width) and is **horizontally centered** regardless of viewport width.
- Structured as a vertical flex/grid column (`height: 100%`, `min-height: 0`):
  1. **Fixed Top Section (non-scrolling)**:
     - `GENERATE PATH` button (`.generate-button`) at the top.
     - Options underneath: mode dropdown (`.path-options-dropdown`), checkboxes (`.selected-track-end`, `.include-single-track`), and the selected track display (`.selected-track-text`).
  2. **Scrollable Bottom Section**:
     - The generated path results container (`#generated-path` / `.path-results-text`) sits beneath the controls with `flex: 1; min-height: 0; overflow-y: auto`.
     - Long generated paths (e.g., 32 Races) scroll internally within `#generated-path`, keeping the header, map, overlays, and controls fixed in place.

### 2.2 Mobile / Narrow Viewports (`< 768px`)
- The two-column main container stacks vertically (Map Pane on top, Controls & Results Pane below).
- The results list remains cleanly scrollable without breaking the map overlay alignment.

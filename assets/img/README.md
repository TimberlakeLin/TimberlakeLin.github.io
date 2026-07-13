# Image assets

Drop real files in here using these exact names — the site is already wired to pick them up automatically (broken/missing images fall back to a styled placeholder, so nothing looks broken until you add these).

| File | Used for | Recommended dimensions |
|---|---|---|
| `profile.jpg` | Hero portrait | Square, at least 400×400px (displayed as a 148×148 circle) |
| `2nd-brain-1.jpg` … `2nd-brain-4.jpg` (optional, see note) | 2nd-Brain carousel slides | 1200×750px (16:10) each |
| `food-planner.jpg` | AI Food Planner project card | 1200×750px (16:10) |
| `career-ops.jpg` | Career-Ops project card | 1200×750px (16:10) |

## Note on the 2nd-Brain carousel

The carousel currently ships with **4 styled placeholder slides** (no `<img>` tags yet) labeled:

1. Thread board at boot
2. Agent pipeline in action
3. Memory architecture
4. Session wrapup → NotebookLM

To swap a placeholder slide for a real screenshot, open `index.html`, find the matching `.carousel__slide` block under the 2nd-Brain project card, and replace its `<div class="placeholder placeholder--slide">…</div>` with an `<img>` tag pointing at your new file (follow the same `onerror` fallback pattern used elsewhere in the file, e.g. the AI Food Planner card).

## Fallback behavior

Every `<img>` tag on the site has an `onerror` handler that hides the broken image and reveals a styled placeholder instead — so you can deploy the site today and drop real images in later without ever showing a broken-image icon.

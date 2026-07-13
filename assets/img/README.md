# Image assets

Drop real files in here using these exact names — the site is already wired to pick them up automatically (broken/missing images fall back to a styled placeholder, so nothing looks broken until you add these).

| File | Used for | Recommended dimensions |
|---|---|---|
| `profile.jpg` | Hero portrait | Square, at least 400×400px (displayed as a 148×148 circle) |
| `2nd-brain-1.jpg` … `2nd-brain-4.jpg` (optional, see note) | 2nd-Brain carousel slides | 1200×750px (16:10) each |
| `food-planner.jpg` | AI Food Planner project card | 1200×750px (16:10) |
| `skills-library.jpg` | Skills library project card | 1200×750px (16:10) |

## Note on the 2nd-Brain carousel

The carousel slides `2nd-brain-1.jpg … 2nd-brain-4.jpg` are **filled** (2026-07-13) with renders generated from real system data:

1. Thread board at boot — sanitized render of `memory/project_open_thread.md` structure (private threads blurred)
2. Agent pipeline in action — the actual 4-agent run that built this website
3. Memory architecture — pruned NotebookLM mind-map artifact (generated via MCP)
4. Session wrapup → NotebookLM — real notebook state (40 sources) + /wrapup pipeline

Source HTML for these slides lives in the session scratchpad; to update a slide, replace the JPG at the same filename (1200×750 @2x) — no HTML changes needed. Never put unsanitized screenshots here: the thread board, notebook summaries, and career-ops data contain private content.

## Fallback behavior

Every `<img>` tag on the site has an `onerror` handler that hides the broken image and reveals a styled placeholder instead — so you can deploy the site today and drop real images in later without ever showing a broken-image icon.

# Tan Bing Jie · Portfolio v3 — Learning Design Studio

Static multi-page site (no build step). Sunlit Architectural Studio light theme, per DesiG's approved
mockups (`/workspace/portfolio_v3_mockups/`) and `portfolio_v2/visual_direction.md`.

| Page | What it is |
|---|---|
| `index.html` | Landing: hero (real portrait → interactive 3D studio avatar), positioning strip, four room cards, footer |
| `work.html` | Eight professional case studies with theme filters, a personal-project card (Sydney Sky), ADDIE practice, career timeline 2005 – present |
| `sydney-sky.html` | Personal case study: Sydney Sky, a 3D trip planner of floating islands (no live embed) |
| `studio.html` | Three.js sunlit studio desk (4 clickable objects) + 3-step illustrative seminar walkthrough |
| `skills.html` | Trimmed Skills Brain: 27 skills, 6 domains, in the dark observatory frame |
| `credentials.html` | "Decorated General": 3D avatar with 5 ribbons (2026 AI credentials), DACE pin, career shoulder bars |

## Swapping the portrait
The real portrait is **`assets/tbj-portrait.webp`** (1200×1200 square, face centred, eyes ~29% from the top).
To update it, replace that file with the same name and crop; no code changes needed. It is used in the
home hero and on the Badges & Credentials room card.

`assets/hero-avatar.webp` (hero) and `assets/decorated-avatar.webp` (Credentials) are the polished stylised avatar renders (Gemini Pro). The hero avatar is pixel-aligned with the portrait; `assets/ribbons-crop.webp` is the enlarged ribbon block shown in the Credentials loupe. Insignia hotspots on Credentials are % positions of decorated-avatar.webp (see `credentials.html`).

## Run locally
    python3 -m http.server 8000   # then open http://localhost:8000/

Three.js r159 (studio + skills pages only) is vendored at `assets/vendor/three.min.js`; fonts load from Google Fonts with system fallbacks.
All paths are relative, so the folder can be published to GitHub Pages as-is.

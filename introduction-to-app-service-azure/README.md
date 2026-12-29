# Introduction to Azure App Service

A 2 min 27 s motion-graphics explainer built with [Nova Studio 3](https://github.com/dev-sandakelum/video-editor-ai) (Remotion-based video editor). White stage, blue / purple / red palette, narrated with word-timed captions, and the Flow portrait ending.

## Files

| File | Purpose |
| --- | --- |
| `Introduction-to-App-Service-Azure.mp4` | Final film · 1080 × 1920 (9:16) · 30 fps · H.264 / AAC · audio mastered to −16 LUFS |
| `Introduction-to-App-Service-Azure.project.json` | Frozen editable Nova project (all layers, keys, captions and sound cues) |
| `Introduction-to-App-Service-Azure.editable-project.zip` | Nova `zip` of the project folder with every referenced font, SVG/PNG, effect and narration clip |
| `main.js` | Source recipe — narration, timing, layers and sound design (place in `projects/app-service/`) |
| `art.js` | Original SVG artwork library used by the recipe (device screens, cards, charts, icons) |
| `speech-verification-report.json` | Nova's automatic check of the exported mix (ASR transcript per narration line) |
| `poster.jpg` | Title frame |

## Chapters

| Time | Scene |
| --- | --- |
| 0:00.70 | Hook — every app needs a home (3D phone that turns to landscape) |
| 0:07.80 | Title — Azure App Service |
| 0:12.27 | The old way of hosting (alert storm) |
| 0:22.20 | What is App Service (platform + ecosystem orbit) |
| 0:32.43 | Use cases (icons fan out) |
| 0:40.27 | Runtimes & containers (cursor visits each stack) |
| 0:50.47 | Connect to your data (router with live traffic) |
| 0:59.53 | Deploy in seconds (button press, 3D confirmation card, typed URL) |
| 1:11.70 | CI/CD with GitHub Actions (reviewer cursors run the checks) |
| 1:18.03 | Custom domain, SSL & backups (site morphs phone → desktop) |
| 1:24.70 | Deployment slots (press Swap) |
| 1:36.27 | Scaling & autoscale (request storm, router, counter) |
| 1:46.10 | Security & monitoring (live chart, animated metrics) |
| 2:00.73 | App Service plan & pricing tiers (rising tier ladder) |
| 2:12.33 | Summary |
| 2:17.07 | Ending — Hasitha Sandakelum |

## Motion vocabulary used

3D device shots (`Product3D` Phone with custom screens), 3D cards (`Card3D`), pointer presses (`Pointer`, `Control`), the `Orbit`, `Router`, `Storm`, `Counter`, `Focus` and `Glow` graphics, `Tile` morphing, the Agent-QA cursor sequence, motion parts (`Button`, glass spheres), vector idle loops (`Breathe`, `Float`), chapter wipes, camera moves, original SVG artwork with embedded fonts, and word-synced narration captions.

## Re-render

```powershell
git clone https://github.com/dev-sandakelum/video-editor-ai.git
cd video-editor-ai
npm ci
# copy this folder's main.js and art.js into projects/app-service/
# copy flow-portrait.png into projects/app-service/assets/
node studio.js check projects/app-service/main.js
node studio.js render projects/app-service/main.js
```

Narration is regenerated on first run (Edge TTS, `en-US-AndrewNeural`) and cached afterwards.

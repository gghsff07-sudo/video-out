# Introduction to Azure App Service

A 2 min 22 s motion-graphics explainer built with [Nova](https://github.com/dev-sandakelum/video-editor-ai) (Remotion-based video editor). White stage, blue / purple / red palette, narrated with word-timed captions, and the Flow portrait ending.

## Files

| File | Purpose |
| --- | --- |
| `Introduction-to-App-Service-Azure.mp4` | Final film · 1080 × 1920 (9:16) · 30 fps · H.264 / AAC · audio mastered to −16 LUFS |
| `Introduction-to-App-Service-Azure.project.json` | Frozen editable Nova project (all 431 layers, keys, captions and sound cues) |
| `Introduction-to-App-Service-Azure.editable-project.zip` | Nova `pack` of the same project with every referenced font, SVG, effect and narration clip |
| `app-service.mjs` | Source recipe — narration, timing, layers and sound design. Place under `projects/` in a Nova checkout |
| `app-service-art.mjs` | Original SVG artwork library used by the recipe |
| `speech-verification-report.json` | Nova's automatic check of the exported mix (ASR transcript per narration line) |
| `poster.jpg` | Opening title frame |

## Chapters

| Time | Scene |
| --- | --- |
| 0:00.70 | Hook — every app needs a home |
| 0:07.80 | Title — Azure App Service |
| 0:12.27 | The old way of hosting |
| 0:22.20 | What is App Service (PaaS) |
| 0:32.33 | Use cases |
| 0:40.17 | Runtimes & containers |
| 0:50.37 | Connect to your data |
| 0:59.43 | Deploy in seconds |
| 1:11.50 | CI/CD with GitHub Actions |
| 1:17.83 | Custom domain, SSL & backups |
| 1:24.50 | Deployment slots |
| 1:36.07 | Scaling & autoscale |
| 1:45.90 | Security & monitoring |
| 2:00.53 | App Service plan & pricing tiers |
| 2:12.03 | Summary |
| 2:16.67 | Ending — Hasitha Sandakelum |

## How it is made

1. **Narration first.** Each of the 15 lines is synthesized with Edge TTS (`en-US-AndrewNeural`). Word boundaries from the service drive the captions and every visual beat — cards land on the words they illustrate.
2. **Original artwork.** All illustrations are hand-authored SVGs with embedded Inter / Montserrat subsets, so they render identically as images.
3. **Editable layers.** Everything is composed from Nova layers (Vector, Box, Text, Icon, Counter, Camera, Glow, Caption, Audio) with keyframes, entry/exit effects, chapter wipes and sound cues.
4. **Verified export.** Nova transcribes the finished mix and matches it against the script; the film is then loudness-normalized and re-verified.

## Re-render

```powershell
git clone https://github.com/dev-sandakelum/video-editor-ai.git
cd video-editor-ai
npm ci
# copy app-service.mjs and app-service-art.mjs into projects/
# copy flow-portrait.png into public/ (the ending portrait)
node studio.mjs check projects/app-service.mjs
node studio.mjs render projects/app-service.mjs
```

Narration is regenerated on first run (Edge TTS) and cached afterwards.

# Introduction to Azure Container Apps

A 2 min 25 s motion-graphics explainer built with [Nova Studio 3](https://github.com/dev-sandakelum/video-editor-ai) (Remotion-based video editor). **White 75 % / blue 20 % / black 5 %** theme, narrated with word-timed captions, word-synced motion graphics, an original ambient score, and the caption-free Flow portrait ending (Hasitha Sandakelum).

## Files

| File | Purpose |
| --- | --- |
| `Introduction-to-Container-Apps-Azure.mp4` | Final film · 1080 × 1920 (9:16) · 30 fps · H.264 / AAC · audio normalised to −16 LUFS |
| `Introduction-to-Container-Apps-Azure.project.json` | Frozen editable Nova project (558 layers: keys, captions, Trace connectors, camera, sound cues) |
| `Introduction-to-Container-Apps-Azure.editable-project.zip` | Nova `zip` of the project folder with every referenced font, SVG, effect, music bed and narration clip |
| `main.js` | Source recipe — script, narration, word-synced timing, layers and sound design (place in `projects/container-apps/`) |
| `container-apps-art.js` | Original SVG artwork library (emblem, isometric containers, registry badges, Dapr hub, browser chrome, wash) |
| `container-apps-bed.js` | Generator for the original 32 s ambient music bed |
| `font-widths.json` | Glyph advances measured from the bundled fonts (exact chip / kinetic-type layout) |
| `nova-studio-patch.diff` | Studio additions used by this film: the `Trace` connector layer, 50 extra icons, Linux-compatible tool paths, render concurrency cap |
| `speech-verification-report.json` | Automatic ASR check of the exported mix — one transcript per narration line |
| `poster.jpg` | Title frame |

## Chapters

| Time | Scene |
| --- | --- |
| 0:00.00 | Hook — Azure Container Apps (breathing emblem, feature chips orbit in on the word "serverless") |
| 0:09.57 | The problem — the ops stack you would have to manage (rows stack up, wobble, verdict stamp) |
| 0:19.77 | The platform — you bring the container (container drops onto the Azure bar, "handled" checks) |
| 0:29.10 | Any app, any registry (language chips fly into an open container, registries connect with flowing dots) |
| 0:39.97 | Scale out… and to zero (live request counter, replicas multiply then vanish, ZERO, billing bar drains) |
| 0:53.80 | Ingress — HTTPS built in (typed URL + lock, TLS chips, private environment with DNS discovery) |
| 1:07.73 | Revisions & traffic splitting (immutable revision cards, 80 / 20 traffic bar, one-click rollback) |
| 1:19.80 | Jobs (on demand / schedule / event triggers flow into a job execution that completes) |
| 1:29.43 | Dapr microservices (services wired through a breathing sidecar hub, messages flowing) |
| 1:40.83 | Security — identity, secrets, network (managed identity → Key Vault / Storage / Database, VNet boundary) |
| 1:52.40 | Observability (live log stream + rising metric bars) |
| 2:00.90 | Get started — one command (terminal types `az containerapp up`, checks tick, live URL) |
| 2:10.90 | Summary — kinetic typography |
| 2:19.97 | Ending — Hasitha Sandakelum (Flow portrait, top 1:1 crop, no caption) |

## Motion vocabulary used

A new frame-driven **`Trace`** layer (Bézier connectors that draw themselves and carry travelling dots — added to the studio for this film), `Camera` pushes and pans, `Vector` idle loops (`Breathe`, `Spin`, `Float`), `Counter`s driven to spoken words, `Box` morphs (growing bars, draining billing meter, splitting traffic bar), `Pointer` click, `Glow` wash, `Icon` badges (50 extra lucide glyphs registered), pinned chapter headers and progress bar, 8 local sound cues placed on visible events, timed captions with a merged-group rule so no two-word caption ever stands alone.

## Re-render

```bash
git clone https://github.com/dev-sandakelum/video-editor-ai.git
cd video-editor-ai
npm ci && npx remotion browser ensure
pip install edge-tts faster-whisper
# copy main.js, container-apps-art.js, container-apps-bed.js and font-widths.json into projects/container-apps/
# copy flow-portrait.png (the ending portrait) to assets/flow-portrait.png
node projects/container-apps/container-apps-art.js
node projects/container-apps/container-apps-bed.js
node studio.js check projects/container-apps/main.js
node studio.js render projects/container-apps/main.js --out container-apps-final
```

Apply the studio patch first (adds the `Trace` layer, extra icons and Linux tool paths):

```bash
git apply nova-studio-patch.diff
```

Narration is generated on first run (Edge TTS, `en-US-AndrewNeural`, +4 %) and cached afterwards.

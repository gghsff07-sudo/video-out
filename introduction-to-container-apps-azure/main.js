// Introduction to Azure Container Apps — ~2.5 min narrated explainer (white 75 / blue 20 / black 5)
// Run from project root:
//   node projects/container-apps/container-apps-art.js
//   node projects/container-apps/container-apps-bed.js
//   node studio.js check projects/container-apps/main.js
//   node studio.js render projects/container-apps/main.js --draft
//   node studio.js render projects/container-apps/main.js --out container-apps-final
import WIDTHS from './font-widths.json' with { type: 'json' }
import {
  blank,
  blue,
  layer,
  round,
  sound,
  narrate,
  withFlowEnding,
  withBackgroundMusic,
} from '../../studio/system/api.js'

const SCOPE = 'container-apps'
const VOICE = 'en-US-AndrewNeural'
const RATE = '+4%'
const ART = (name) => `projects/${SCOPE}/assets/${name}`

// ── Theme: white 75% · blue 20% · black 5% ────────────────────────────────
const C = {
  ink: '#0b1020',
  sub: '#4a5370',
  blue: '#1f4fd8',
  deep: '#1230b8',
  sky: '#4c8dff',
  pale: '#e3eaff',
  paler: '#f0f3ff',
  paper: '#ffffff',
  line: '#d9e0f0',
}
const F = { head: 'Montserrat', body: 'Inter', display: 'Bebas Neue' }

let seq = 0
const id = (tag) => `aca-${tag}-${++seq}`

const CHAPTERS = [
  {
    key: 'hook',
    eyebrow: 'INTRODUCTION',
    title: 'Azure Container Apps',
    script:
      "So you've built a container. Now what? Azure Container Apps is the serverless way to run containers in the cloud, without managing a single server.",
  },
  {
    key: 'ops',
    eyebrow: 'THE PROBLEM',
    title: 'Running containers yourself',
    script:
      "Running containers yourself means clusters, virtual machines, upgrades, patching, and load balancers, before you've written a single line of app code.",
  },
  {
    key: 'platform',
    eyebrow: 'THE PLATFORM',
    title: 'You bring the container',
    script:
      'Azure Container Apps flips that around. You bring the container. Azure handles the servers, the orchestration, the scaling, and the upgrades.',
  },
  {
    key: 'registry',
    eyebrow: 'ANY APP · ANY REGISTRY',
    title: 'Package once, run anywhere',
    script:
      'Package any app, in any language or framework, into a container. Then pull it from Docker Hub, Azure Container Registry, or any public or private registry.',
  },
  {
    key: 'scale',
    eyebrow: 'AUTOSCALING',
    title: 'Scale out… and to zero',
    script:
      'Traffic spikes? Your app scales out instantly, on HTTP requests, CPU and memory, or any KEDA scaler. Traffic stops? It scales all the way down to zero, and you pay nothing while it sleeps.',
  },
  {
    key: 'ingress',
    eyebrow: 'INGRESS',
    title: 'HTTPS, built in',
    script:
      'Turn on ingress and you get built-in HTTPS, a ready-made domain, and TLS certificates, with no load balancer to configure. Need it private? Internal ingress gives you service discovery inside your environment.',
  },
  {
    key: 'revisions',
    eyebrow: 'REVISIONS',
    title: 'Ship safely, roll back fast',
    script:
      'Every deployment creates an immutable revision. Testing a new version? Split traffic, say eighty twenty, between revisions, watch the metrics, and roll back instantly if something looks wrong.',
  },
  {
    key: 'jobs',
    eyebrow: 'JOBS',
    title: 'Run tasks, not servers',
    script:
      'Need to run a task instead of a service? Container Apps Jobs run on demand, on a schedule, or triggered by events, and exit when the work is done.',
  },
  {
    key: 'dapr',
    eyebrow: 'MICROSERVICES',
    title: 'Dapr, built in',
    script:
      'Building microservices? Built-in Dapr APIs handle service-to-service calls, publish and subscribe messaging, and state management, so your services stay small and simple.',
  },
  {
    key: 'security',
    eyebrow: 'SECURITY',
    title: 'Identity · Secrets · Network',
    script:
      'Security is built in. Managed identities connect to Azure resources without storing secrets, your app secrets stay protected, and you can deploy straight into your own virtual network.',
  },
  {
    key: 'observe',
    eyebrow: 'OBSERVABILITY',
    title: 'See everything',
    script:
      'Every log and metric flows into Azure Log Analytics and Application Insights, so you always know exactly what your apps are doing.',
  },
  {
    key: 'start',
    eyebrow: 'GET STARTED',
    title: 'One command',
    script:
      'Getting started takes one command. AZ container app up builds your image, creates the environment, deploys your app, and hands you a live URL in minutes.',
  },
  {
    key: 'summary',
    eyebrow: 'SUMMARY',
    title: 'Bring your container',
    script:
      'Azure Container Apps. Bring your container, skip the servers, scale to zero, and pay only when it runs. Thanks for watching.',
  },
]

// ── helpers ──────────────────────────────────────────────────────────────
// Real glyph advances measured from the bundled fonts (Montserrat 800, Inter 700/600)
const fam = (font, weight) => (font === F.head ? 'Montserrat' : weight >= 700 ? 'Inter' : 'Inter600')
const est = (text, size, family = 'Inter') =>
  [...text].reduce((s, ch) => s + (WIDTHS[family]?.[ch] ?? 0.5) * size, 0)

function chip(text, start, { x, y, size = 30, dur = 3, fill = C.paper, color = C.ink, icon, iconColor = C.blue, weight = 700, font = F.body, pad = 20, shadow = true, effect = 'Pop', exit = 'Fade', radius = 999, keys } = {}) {
  const w = Math.round(est(text, size, fam(font, weight)) + pad * 2 + (icon ? size * 1.8 : 0) + size * 0.35)
  const out = [
    layer('Text', start, {
      id: id('chip'),
      text,
      x: x + (icon ? size * 0.95 : 0),
      y,
      width: w,
      size,
      weight,
      font,
      color,
      align: 'center',
      fill,
      pad,
      radius,
      shadow,
      effect,
      exit,
      duration: dur,
      ...(keys ? { keys } : {}),
    }),
  ]
  if (icon) {
    const iconX = x - w / 2 + pad + size * 0.62,
      dx = iconX - (x + size * 0.95)
    out.push(
      layer('Icon', start + 0.02, {
        id: id('chip-ic'),
        icon,
        x: iconX,
        y,
        width: size * 1.25,
        fill: iconColor,
        color: C.paper,
        radius: 999,
        shadow: false,
        effect,
        exit,
        duration: round(Math.max(0.1, dur - 0.02)),
        ...(keys ? { keys: keys.map((k) => (k.x == null ? k : { ...k, x: k.x + dx })) } : {}),
      }),
    )
  }
  return out
}

function label(text, start, { x, y, size = 34, color = C.ink, weight = 700, font = F.body, align = 'center', width = 900, dur = 3, effect = 'Rise', exit = 'Defocus', keys } = {}) {
  return layer('Text', start, {
    id: id('label'),
    text,
    x,
    y,
    width,
    size,
    weight,
    font,
    color,
    align,
    effect,
    exit,
    duration: dur,
    ...(keys ? { keys } : {}),
  })
}

function card(x, y, w, h, start, dur, { fill = C.paper, radius = 40, effect = 'Rise', exit = 'Defocus', shadow = true, keys } = {}) {
  return layer('Box', start, {
    id: id('card'),
    x,
    y,
    width: w,
    height: h,
    radius,
    fill,
    shadow,
    effect,
    exit,
    duration: dur,
    ...(keys ? { keys } : {}),
  })
}

function badge(icon, x, y, size, start, dur, { fill = C.blue, color = C.paper, radius = 999, effect = 'Pop', exit = 'Defocus', shadow = true, art, keys } = {}) {
  return layer('Icon', start, {
    id: id('badge'),
    icon,
    art,
    x,
    y,
    width: size,
    fill,
    color,
    radius,
    shadow,
    effect,
    exit,
    duration: dur,
    ...(keys ? { keys } : {}),
  })
}

// Pinned chapter header: eyebrow pill + title (screen space, above camera)
function header(num, total, eyebrow, title, start, dur) {
  return [
    layer('Box', start, {
      id: id('pill'),
      x: 540,
      y: 226,
      width: Math.round(est(`${eyebrow}   ·   ${String(num).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, 22, 'Inter') + 72),
      height: 58,
      radius: 29,
      fill: C.pale,
      shadow: false,
      screen: true,
      effect: 'Fade',
      exit: 'Fade',
      duration: dur,
    }),
    layer('Text', start, {
      id: id('eyebrow'),
      text: `${eyebrow}   ·   ${String(num).padStart(2, '0')} / ${String(total).padStart(2, '0')}`,
      x: 540,
      y: 226,
      width: 600,
      size: 22,
      weight: 800,
      font: F.body,
      color: C.deep,
      align: 'center',
      screen: true,
      effect: 'Fade',
      exit: 'Fade',
      duration: dur,
    }),
    layer('Text', start + 0.05, {
      id: id('title'),
      text: title,
      x: 540,
      y: 326,
      width: 980,
      size: title.length > 24 ? 60 : 68,
      weight: 800,
      font: F.head,
      color: C.ink,
      align: 'center',
      screen: true,
      effect: 'Rise',
      exit: 'Defocus',
      duration: round(dur - 0.05),
    }),
  ]
}

function progressBar(start, totalSec) {
  return [
    layer('Box', start, {
      id: id('pbg'),
      x: 540,
      y: 1852,
      width: 900,
      height: 8,
      radius: 4,
      fill: C.line,
      screen: true,
      effect: 'None',
      exit: 'None',
      duration: totalSec,
    }),
    layer('Box', start, {
      id: id('pfg'),
      x: 91,
      y: 1852,
      width: 2,
      height: 8,
      radius: 4,
      fill: C.blue,
      screen: true,
      effect: 'None',
      exit: 'None',
      duration: totalSec,
      keys: [
        { t: 0, x: 91, width: 2 },
        { t: totalSec, x: 540, width: 900 },
      ],
    }),
  ]
}

// Kinetic line: each word its own layer, rising with a stagger
function kinetic(text, start, { y, size = 64, color = C.ink, weight = 800, font = F.head, dur = 3, gap = 0.09, from = -1, exit = 'Defocus' } = {}) {
  const words = text.split(' ')
  const widths = words.map((w) => est(w, size, fam(font, weight)))
  const space = est(' ', size, fam(font, weight))
  const total = widths.reduce((a, b) => a + b, 0) + (words.length - 1) * space
  let cursor = 540 - total / 2
  return words.flatMap((w, i) => {
    const wdt = Math.round(widths[i] + size * 0.4)
    const x = Math.round(cursor + widths[i] / 2)
    cursor += widths[i] + space
    return layer('Text', start + i * gap, {
      id: id('kin'),
      text: w,
      x: x - (wdt - widths[i]) / 2,
      y,
      width: wdt,
      size,
      weight,
      font,
      color,
      align: 'left',
      effect: from < 0 ? 'Rise' : 'Pop',
      exit,
      duration: round(dur - i * gap),
    })
  })
}

// stage point → Trace coordinates (stage centred at 540, 880)
const P = (cx, cy) => `${Math.round(cx - 40)} ${Math.round(cy - 450)}`
const trace = (paths, start, dur, opts = {}) =>
  layer('Trace', start, {
    id: id('trace'),
    text: paths.join('\n'),
    x: 540,
    y: 880,
    width: 1000,
    color: C.blue,
    stroke: 6,
    draw: 0.7,
    stagger: 0.22,
    dots: 0,
    dotSize: 9,
    speed: 1,
    arrow: true,
    effect: 'None',
    exit: 'Fade',
    duration: dur,
    ...opts,
  })

// Merge a very short caption group (≤2 words) into the previous group so lines like "in." never stand alone
function mergeCaptions(result) {
  const caps = result.filter((l) => l.type === 'Caption')
  for (let i = 1; i < caps.length; i++) {
    const prev = caps[i - 1],
      cur = caps[i]
    const pw = prev.text.trim().split(/\s+/),
      cw = cur.text.trim().split(/\s+/)
    if (cw.length <= 2 && pw.length + cw.length <= 5 && cur.start - (prev.start + prev.duration) < 0.2) {
      prev.text = prev.text + ' ' + cur.text
      prev.times = [...prev.times, ...cur.times.map((t) => round(t + cur.start - prev.start))]
      prev.group = Math.min(6, pw.length + cw.length)
      prev.duration = round(cur.start + cur.duration - prev.start)
      result.splice(result.indexOf(cur), 1)
      caps.splice(i, 1)
      i--
    }
  }
}

// ── build ────────────────────────────────────────────────────────────────
export default async function build() {
  const layers = []
  let t = 0
  const lead = 0.4
  const tail = 0.7

  // 1. Narration first; every visual is timed to the real spoken words
  const spoken = []
  for (let i = 0; i < CHAPTERS.length; i++) {
    const ch = CHAPTERS[i]
    const clipStart = round(t + lead)
    let result
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        result = await narrate({
          text: ch.script,
          start: clipStart,
          engine: 'edge',
          voice: VOICE,
          rate: RATE,
          group: 3,
          volume: 1,
          scope: SCOPE,
          style: { y: 1462, width: 990, color: C.ink, accent: C.deep, highlight: C.pale, font: F.body },
        })
        break
      } catch (err) {
        if (attempt === 4) throw err
        console.warn(`[ACA ${i + 1}] Edge TTS retry ${attempt}/3: ${err.message.split('\n')[0]}`)
        await new Promise((r) => setTimeout(r, 1500 * attempt))
      }
    }
    mergeCaptions(result)
    const voiceDur = result[0].duration
    const beatDur = round(lead + voiceDur + tail)
    // word timing index (clip-relative)
    const words = []
    for (const c of result.slice(1)) {
      const ws = c.text.trim().split(/\s+/)
      ws.forEach((w, k) => words.push({ w: w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), at: c.start - clipStart + c.times[k] }))
    }
    spoken.push({ ch, index: i, start: round(t), dur: beatDur, voiceDur, result, words })
    console.log(`[ACA ${String(i + 1).padStart(2, '0')}] ${ch.key.padEnd(10)} start=${t.toFixed(2)}s voice=${voiceDur.toFixed(2)}s beat=${beatDur.toFixed(2)}s`)
    t = round(t + beatDur)
  }
  const bodySeconds = round(t + 0.3)
  console.log(`[ACA BODY] ${bodySeconds.toFixed(2)}s  + Flow ending 5s`)

  // Background wash (whole film) + soft ring
  layers.push(
    layer('Vector', 0, {
      id: id('wash'),
      art: ART('aca-wash.svg'),
      x: 540,
      y: 960,
      width: 1080,
      effect: 'None',
      exit: 'None',
      duration: bodySeconds,
    }),
  )

  for (const s of spoken) {
    const { ch, index, start, dur, voiceDur, result, words } = s
    const num = index + 1
    const D = (rel) => round(dur - rel)
    const fx = (name, rel, gain = 0.17) => {
      if (rel >= 0 && rel < dur - 0.1) layers.push(sound(name, round(start + rel), gain))
    }
    // time of a spoken word (chapter-relative), with a fallback fraction of the voice
    const T = (word, fallback = 0.5, nth = 0) => {
      const hits = words.filter((x) => x.w === word.toLowerCase())
      const hit = hits[nth]
      return hit ? round(lead + hit.at) : round(lead + voiceDur * fallback)
    }
    const K = (keys) => keys.map((k) => ({ ...k, t: round(k.t) }))
    const S = (rel) => round(start + rel)

    layers.push(...header(num, CHAPTERS.length, ch.eyebrow, ch.title, start, dur))

    // ── 1. HOOK ───────────────────────────────────────────────────────────
    if (ch.key === 'hook') {
      const tWhat = T('what', 0.12)
      const tServerless = T('serverless', 0.42)
      const tCloud = T('cloud', 0.72)
      layers.push(
        layer('Vector', start, {
          id: id('hook-ring'),
          art: ART('aca-ring.svg'),
          x: 540,
          y: 900,
          width: 1000,
          loop: 'Spin',
          period: 60,
          effect: 'Fade',
          exit: 'Defocus',
          duration: dur,
        }),
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 960, scale: 0.97, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 940, scale: 1.05, angle: 0, blur: 0 },
          ]),
        }),
        layer('Vector', start + 0.1, {
          id: id('hook-emblem'),
          art: ART('aca-emblem.svg'),
          x: 540,
          y: 900,
          width: 380,
          loop: 'Breathe',
          amount: 3,
          period: 3.2,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(dur - 0.1),
        }),
      )
      // "Now what?" question bubble
      layers.push(
        ...chip('Now what?', S(tWhat - 0.1), {
          x: 540,
          y: 640,
          size: 34,
          dur: round(Math.max(0.5, tServerless - tWhat - 0.4)),
          fill: C.ink,
          color: C.paper,
          exit: 'Shrink',
          keys: K([{ t: 0, y: 650 }, { t: 1.4, y: 632 }, { t: 2.4, y: 640 }]),
        }),
      )
      fx('pop', tWhat - 0.1, 0.16)
      // Feature chips around the emblem, as "serverless" is spoken
      const chips = [
        { text: 'Serverless', icon: 'Sparkles', x: 240, y: 560 },
        { text: 'Scale to zero', icon: 'Moon', x: 840, y: 560 },
        { text: 'HTTPS ingress', icon: 'Lock', x: 200, y: 900 },
        { text: 'Revisions', icon: 'History', x: 880, y: 900 },
        { text: 'Jobs', icon: 'CalendarClock', x: 240, y: 1240 },
        { text: 'Dapr', icon: 'Blocks', x: 840, y: 1240 },
      ]
      chips.forEach((c, i) => {
        const at = tServerless + i * 0.22
        layers.push(
          ...chip(c.text, S(at), {
            x: c.x,
            y: c.y,
            size: 28,
            dur: D(at),
            icon: c.icon,
            keys: K([{ t: 0, y: c.y + 10 }, { t: 2.2 + i * 0.3, y: c.y - 10 }, { t: 4.4, y: c.y + 10 }]),
          }),
        )
        fx('pop', at, 0.09)
      })
      layers.push(
        layer('Text', S(tCloud), {
          id: id('hook-cloud'),
          text: 'Serverless containers · on Azure',
          x: 540,
          y: 1330,
          width: 900,
          size: 36,
          weight: 700,
          font: F.body,
          color: C.blue,
          align: 'center',
          effect: 'Rise',
          exit: 'Defocus',
          duration: D(tCloud),
        }),
      )
      fx('sweep', 0.1, 0.15)
      fx('sweep', dur - 0.6, 0.14)
    }

    // ── 2. THE PROBLEM: the ops stack ─────────────────────────────────────
    if (ch.key === 'ops') {
      const items = [
        { text: 'Clusters', icon: 'Boxes', word: 'clusters' },
        { text: 'Virtual machines', icon: 'Server', word: 'virtual' },
        { text: 'Upgrades', icon: 'TrendingUp', word: 'upgrades' },
        { text: 'Patching', icon: 'Plug', word: 'patching' },
        { text: 'Load balancers', icon: 'Scale', word: 'load' },
        { text: 'Networking', icon: 'Network', word: 'load' },
      ]
      const tBefore = T('before', 0.72)
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 980, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 900, scale: 1.04, angle: 0, blur: 0 },
          ]),
        }),
        layer('Text', S(0.1), {
          id: id('ops-eyebrow'),
          text: 'Things you would have to manage',
          x: 540,
          y: 500,
          width: 900,
          size: 30,
          weight: 700,
          font: F.body,
          color: C.sub,
          align: 'center',
          effect: 'Fade',
          exit: 'Fade',
          duration: round(tBefore - 0.1),
        }),
      )
      // stack rows rise from the bottom upward
      items.forEach((it, i) => {
        const rel = T(it.word, 0.1 + i * 0.12) - (i === 5 ? 0.5 : 0)
        const y = 1180 - i * 118
        const wobble = [
          { t: 0, y: y + 40, angle: 0 },
          { t: 0.35, y, angle: 0 },
          { t: Math.max(0.6, tBefore - 0.1), y, angle: 0 },
          { t: Math.max(0.9, tBefore + 0.1), y, angle: i % 2 ? -1.6 : 1.6 },
          { t: Math.max(1.1, tBefore + 0.35), y, angle: i % 2 ? 1.2 : -1.2 },
          { t: Math.max(1.3, tBefore + 0.6), y, angle: 0 },
        ]
        layers.push(
          layer('Box', S(rel), {
            id: id('ops-card'),
            x: 540,
            y,
            width: 700,
            height: 96,
            radius: 28,
            fill: C.paper,
            shadow: true,
            effect: 'Rise',
            exit: 'Defocus',
            duration: D(rel),
            keys: K(wobble),
          }),
          badge(it.icon, 235, y, 66, S(rel + 0.05), D(rel + 0.05), { fill: C.pale, color: C.deep, radius: 20, shadow: false, keys: K(wobble) }),
          label(it.text, S(rel + 0.08), { x: 590, y: y, width: 600, size: 36, weight: 700, align: 'left', dur: D(rel + 0.08), effect: 'Fade', keys: K(wobble) }),
        )
        fx('pop', rel, 0.12)
      })
      // "before you've written a single line of app code" — the label becomes the verdict
      layers.push(
        ...chip('Your app code: still zero lines', S(tBefore), {
          x: 540,
          y: 500,
          size: 26,
          dur: D(tBefore),
          fill: C.ink,
          color: C.paper,
          icon: 'File',
          iconColor: C.sky,
          exit: 'Defocus',
        }),
      )
      fx('stamp', tBefore, 0.16)
      fx('sweep', dur - 0.55, 0.14)
    }

    // ── 3. THE PLATFORM ───────────────────────────────────────────────────
    if (ch.key === 'platform') {
      const tFlip = T('flips', 0.08)
      const tBring = T('bring', 0.26)
      const tAzure = T('azure', 0.42, 1)
      const handles = [
        { text: 'Servers', word: 'servers' },
        { text: 'Orchestration', word: 'orchestration' },
        { text: 'Scaling', word: 'scaling' },
        { text: 'Upgrades', word: 'upgrades' },
      ]
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 420, y: 900, scale: 1.04, angle: 0, blur: 0 },
            { t: 1.4, x: 540, y: 900, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 880, scale: 1.04, angle: 0, blur: 0 },
          ]),
        }),
        // the heavy stack falls away at "flips that around"
        ...[0, 1, 2].flatMap((i) =>
          layer('Box', start, {
            id: id('plat-old'),
            x: 540,
            y: 560 + i * 110,
            width: 640,
            height: 84,
            radius: 24,
            fill: C.pale,
            shadow: false,
            effect: 'None',
            exit: 'Lift',
            duration: round(tFlip + 0.3 + i * 0.1),
            keys: K([{ t: 0, opacity: 0.8 }, { t: tFlip, opacity: 0.8 }, { t: tFlip + 0.3, opacity: 0, y: 480 + i * 110 }]),
          }),
        ),
        // developer + container
        layer('Vector', S(tFlip), {
          id: id('plat-dev'),
          art: ART('aca-dev.svg'),
          x: 190,
          y: 760,
          width: 190,
          effect: 'Pop',
          exit: 'Defocus',
          duration: D(tFlip),
          keys: K([{ t: 0, x: 120 }, { t: 0.5, x: 190 }]),
        }),
        label('You', S(tFlip + 0.2), { x: 190, y: 880, width: 200, size: 30, weight: 800, color: C.sub, dur: D(tFlip + 0.2), effect: 'Fade' }),
        layer('Vector', S(tBring - 0.1), {
          id: id('plat-box'),
          art: ART('aca-container.svg'),
          x: 470,
          y: 760,
          width: 330,
          effect: 'Pop',
          exit: 'Defocus',
          duration: D(tBring - 0.1),
          keys: K([
            { t: 0, x: 470, y: 760, scale: 1 },
            { t: Math.max(0.6, tAzure - tBring), x: 540, y: 760, scale: 1 },
            { t: Math.max(0.9, tAzure - tBring + 0.3), x: 540, y: 995, scale: 1 },
            { t: Math.max(1.05, tAzure - tBring + 0.45), scale: 0.93 },
            { t: Math.max(1.25, tAzure - tBring + 0.65), scale: 1 },
          ]),
        }),
        layer('Text', S(tBring + 0.1), {
          id: id('plat-bring'),
          text: 'Your container',
          x: 540,
          y: 620,
          width: 600,
          size: 32,
          weight: 800,
          font: F.body,
          color: C.blue,
          align: 'center',
          effect: 'Rise',
          exit: 'Defocus',
          duration: D(tBring + 0.1),
        }),
        // Azure platform bar rises at "Azure handles"
        layer('Box', S(tAzure), {
          id: id('plat-bar'),
          x: 540,
          y: 1120,
          width: 60,
          height: 130,
          radius: 40,
          fill: C.blue,
          shadow: true,
          effect: 'None',
          exit: 'Defocus',
          duration: D(tAzure),
          keys: K([
            { t: 0, width: 60, x: 540 },
            { t: 0.6, width: 900, x: 540 },
          ]),
        }),
        layer('Text', S(tAzure + 0.3), {
          id: id('plat-azure'),
          text: 'AZURE CONTAINER APPS',
          x: 540,
          y: 1120,
          width: 860,
          size: 30,
          weight: 800,
          font: F.body,
          color: C.paper,
          align: 'center',
          effect: 'Fade',
          exit: 'Defocus',
          duration: D(tAzure + 0.3),
        }),
      )
      fx('pop', tFlip, 0.15)
      fx('sweep', tAzure, 0.16)
      handles.forEach((h, i) => {
        const rel = T(h.word, 0.55 + i * 0.1)
        layers.push(
          ...chip(h.text, S(rel), { x: 540, y: 1260 + i * 0, size: 24, dur: D(rel), icon: 'Check', iconColor: C.deep, pad: 14, keys: K([{ t: 0, x: 540, y: 1250, scale: 1 }, { t: 0.35, x: 150 + i * 260, y: 1250, scale: 1 }]) }),
        )
        fx('pop', rel, 0.1)
      })
      layers.push(
        label('…handled for you, automatically', S(T('automatically', 0.97)), {
          x: 540,
          y: 1340,
          width: 800,
          size: 28,
          weight: 700,
          color: C.sub,
          dur: D(T('automatically', 0.97)),
          effect: 'Fade',
        }),
      )
    }

    // ── 4. ANY APP, ANY REGISTRY ──────────────────────────────────────────
    if (ch.key === 'registry') {
      const tContainer = T('container', 0.3)
      const tPull = T('pull', 0.45)
      const tDocker = T('docker', 0.55)
      const tAcr = T('registry', 0.68)
      const tPrivate = T('private', 0.9)
      const langs = ['Node.js', 'Python', '.NET', 'Java', 'Go', 'Ruby']
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 840, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 900, scale: 1.03, angle: 0, blur: 0 },
          ]),
        }),
        layer('Vector', S(0.2), {
          id: id('reg-open'),
          art: ART('aca-container-open.svg'),
          x: 540,
          y: 820,
          width: 400,
          effect: 'Pop',
          exit: 'Shrink',
          duration: round(tContainer + 0.2),
          loop: 'Float',
          amount: 6,
          period: 3,
        }),
        layer('Vector', S(tContainer + 0.1), {
          id: id('reg-closed'),
          art: ART('aca-container.svg'),
          x: 540,
          y: 840,
          width: 360,
          effect: 'Pop',
          exit: 'Defocus',
          duration: D(tContainer + 0.1),
          loop: 'Breathe',
          amount: 2,
          period: 3,
        }),
      )
      langs.forEach((l, i) => {
        const rel = 0.3 + i * 0.14
        const x = 120 + i * 168
        layers.push(
          ...chip(l, S(rel), {
            x,
            y: 560,
            size: 28,
            dur: round(tContainer - rel + 0.25),
            effect: 'Pop',
            exit: 'Shrink',
            keys: K([
              { t: 0, x, y: 560, scale: 1, opacity: 1 },
              { t: Math.max(0.4, tContainer - rel - 0.5), x, y: 560, scale: 1, opacity: 1 },
              { t: Math.max(0.7, tContainer - rel), x: 540, y: 800, scale: 0.3, opacity: 0.2 },
            ]),
          }),
        )
        fx('pop', rel, 0.08)
      })
      fx('sweep', tContainer, 0.15)
      // registries
      const regs = [
        { text: 'Docker Hub', art: 'aca-hub.svg', at: tDocker },
        { text: 'Azure Container Registry', art: 'aca-acr.svg', at: tAcr },
        { text: 'Any private registry', art: null, icon: 'Lock', at: tPrivate },
      ]
      regs.forEach((r, i) => {
        const x = 200 + i * 340
        layers.push(
          card(x, 1180, 300, 290, S(r.at), D(r.at), { effect: 'Rise' }),
          r.art
            ? layer('Vector', S(r.at + 0.08), {
                id: id('reg-art'),
                art: ART(r.art),
                x,
                y: 1130,
                width: 150,
                effect: 'Pop',
                exit: 'Defocus',
                duration: D(r.at + 0.08),
              })
            : badge('Lock', x, 1130, 130, S(r.at + 0.08), D(r.at + 0.08), { fill: C.pale, color: C.deep, radius: 40 }),
          label(r.text, S(r.at + 0.12), { x, y: 1250, width: 280, size: 24, weight: 700, dur: D(r.at + 0.12), effect: 'Fade' }),
        )
        fx('pop', r.at, 0.13)
        layers.push(
          trace([`M${P(x, 1030)} C ${P(x, 960)} ${P(540, 980)} ${P(540, 930)}`], S(r.at + 0.2), D(r.at + 0.2), { draw: 0.6, dots: 2, speed: 1.1, delay: 0 }),
        )
      })
      fx('sweep', dur - 0.55, 0.14)
    }

    // ── 5. SCALE TO ZERO ──────────────────────────────────────────────────
    if (ch.key === 'scale') {
      const tSpike = T('spikes', 0.04)
      const tScales = T('scales', 0.16)
      const tHttp = T('http', 0.3)
      const tKeda = T('keda', 0.5)
      const tStops = T('stops', 0.58)
      const tZero = T('zero', 0.76)
      const tPay = T('pay', 0.84)
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 900, scale: 1, angle: 0, blur: 0 },
            { t: tZero, x: 540, y: 920, scale: 1.02, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 920, scale: 1.05, angle: 0, blur: 0 },
          ]),
        }),
        // meter card
        card(540, 560, 820, 170, S(0.1), D(0.1)),
        layer('Counter', S(0.3), {
          id: id('scale-up'),
          text: 'Requests / second',
          x: 540,
          y: 560,
          from: 0,
          to: 10000,
          color: C.blue,
          fill: C.paper,
          width: 760,
          size: 64,
          pad: 30,
          shadow: false,
          speed: 1,
          effect: 'None',
          exit: 'Fade',
          duration: round(tStops - 0.3),
        }),
        layer('Counter', S(tStops - 0.3), {
          id: id('scale-down'),
          text: 'Requests / second',
          x: 540,
          y: 560,
          speed: round((dur - tStops + 0.3) / Math.max(0.8, tZero - tStops + 0.3)),
          from: 10000,
          to: 0,
          color: C.ink,
          fill: C.paper,
          width: 760,
          size: 64,
          pad: 30,
          shadow: false,
          speed: 1,
          effect: 'None',
          exit: 'Defocus',
          duration: D(tStops - 0.3),
        }),
      )
      fx('sweep', tSpike, 0.14)
      // replicas: 12 containers pop in with the traffic, then vanish to zero
      const reps = Array.from({ length: 12 }, (_, i) => ({ x: 250 + (i % 4) * 195, y: 760 + Math.floor(i / 4) * 150 }))
      const upDur = tStops - 0.3 - 0.3
      reps.forEach((r, i) => {
        const born = round(0.3 + (i / 12) * upDur * 0.85)
        const die = round(tStops + 0.1 + (11 - i) * 0.07)
        layers.push(
          badge('Container', r.x, r.y, 120, S(born), round(Math.min(die + 0.15, dur) - born), {
            fill: C.paper,
            color: C.blue,
            radius: 30,
            shadow: true,
            effect: 'Pop',
            exit: 'Shrink',
            keys: K([{ t: 0, scale: 1 }, { t: Math.max(0.3, die - born), scale: 1 }, { t: Math.max(0.45, die - born + 0.15), scale: 0, opacity: 0 }]),
          }),
        )
        if (i % 3 === 0) fx('pop', born, 0.08)
      })
      // scaler chips
      ;[
        { text: 'HTTP requests', at: tHttp, x: 215 },
        { text: 'CPU & memory', at: tHttp + 0.7, x: 540 },
        { text: 'Any KEDA scaler', at: tKeda, x: 865 },
      ].forEach((c) => {
        layers.push(...chip(c.text, S(c.at), { x: c.x, y: 1250, size: 26, dur: round(Math.min(tStops + 0.2, dur) - c.at), icon: 'Gauge', iconColor: C.deep, pad: 14 }))
        fx('pop', c.at, 0.1)
      })
      fx('rush', tScales, 0.14)
      // ZERO
      layers.push(
        layer('Glow', S(tZero - 0.1), { id: id('glow'), color: C.sky, opacity: 0.35, duration: D(tZero - 0.1), effect: 'Fade', exit: 'Fade' }),
        layer('Text', S(tZero), {
          id: id('zero'),
          text: 'ZERO',
          x: 540,
          y: 860,
          width: 900,
          size: 300,
          font: F.display,
          weight: 400,
          color: C.blue,
          align: 'center',
          effect: 'Zoom',
          exit: 'Defocus',
          duration: D(tZero),
          keys: K([{ t: 0, scale: 1 }, { t: 1.2, scale: 1.04 }, { t: 2.4, scale: 1 }]),
        }),
        label('replicas running · nothing to pay for', S(tZero + 0.5), { x: 540, y: 1040, width: 800, size: 30, weight: 700, color: C.ink, dur: D(tZero + 0.5), effect: 'Fade' }),
        // billing bar drains
        layer('Box', S(tZero + 0.3), { id: id('bill-track'), x: 540, y: 1160, width: 700, height: 44, radius: 22, fill: C.pale, shadow: false, effect: 'Fade', exit: 'Fade', duration: D(tZero + 0.3) }),
        layer('Box', S(tZero + 0.3), {
          id: id('bill-fill'),
          x: 540,
          y: 1160,
          width: 700,
          height: 44,
          radius: 22,
          fill: C.blue,
          shadow: false,
          effect: 'Fade',
          exit: 'Fade',
          duration: D(tZero + 0.3),
          keys: K([
            { t: 0, width: 700, x: 540 },
            { t: Math.max(0.5, tPay - tZero - 0.3), width: 700, x: 540 },
            { t: Math.max(0.9, tPay - tZero), width: 2, x: 191 },
          ]),
        }),
        ...chip('$0 while it sleeps', S(tPay), { x: 540, y: 1262, size: 28, dur: D(tPay), fill: C.ink, color: C.paper, icon: 'Dollar', iconColor: C.sky, pad: 16 }),
      )
      fx('stamp', tZero, 0.2)
      fx('notify', tPay, 0.14)
      fx('sweep', dur - 0.55, 0.14)
    }

    // ── 6. INGRESS ────────────────────────────────────────────────────────
    if (ch.key === 'ingress') {
      const tHttps = T('https', 0.2)
      const tDomain = T('domain', 0.34)
      const tTls = T('tls', 0.44)
      const tLb = T('load', 0.58)
      const tPrivate = T('private', 0.7)
      const tInternal = T('internal', 0.78)
      const tDiscovery = T('discovery', 0.88)
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 960, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 940, scale: 1.03, angle: 0, blur: 0 },
          ]),
        }),
        // browser card
        layer('Vector', S(0.1), {
          id: id('ing-browser'),
          art: ART('aca-browser.svg'),
          x: 540,
          y: 820,
          width: 900,
          effect: 'Rise',
          exit: 'Defocus',
          duration: D(0.1),
          keys: K([{ t: 0, y: 820 }, { t: Math.max(0.8, tPrivate - 0.2), y: 820 }, { t: Math.max(1.1, tPrivate + 0.1), y: 700, scale: 0.84 }]),
        }),
        badge('Globe', 150, 470, 90, S(0.5), D(0.5), { fill: C.pale, color: C.deep, radius: 30, effect: 'Pop' }),
        trace([`M${P(198, 492)} C ${P(235, 560)} ${P(250, 586)} ${P(282, 586)}`], S(0.6), D(0.6), { draw: 0.6, dots: 3, speed: 1.2, stroke: 5 }),
        layer('Text', S(tHttps), {
          id: id('ing-url'),
          text: 'https://api.contoso.azurecontainerapps.io',
          x: 650,
          y: 586,
          width: 610,
          size: 24,
          weight: 600,
          font: F.body,
          color: C.ink,
          align: 'left',
          effect: 'Type',
          exit: 'Defocus',
          duration: D(tHttps),
          keys: K([{ t: 0, y: 586 }, { t: Math.max(0.8, tPrivate - 0.2), y: 586 }, { t: Math.max(1.1, tPrivate + 0.1), y: 498, scale: 0.84 }]),
        }),
        badge('Lock', 302, 586, 40, S(tHttps), D(tHttps), { fill: C.blue, color: C.paper, radius: 10, effect: 'Pop', shadow: false, keys: K([{ t: 0, y: 586 }, { t: Math.max(0.8, tPrivate - 0.2), y: 586 }, { t: Math.max(1.1, tPrivate + 0.1), y: 498, scale: 0.84 }]) }),
        // browser content: the app answering
        layer('Box', S(tHttps + 1.2), {
          id: id('ing-app'),
          x: 540,
          y: 880,
          width: 760,
          height: 300,
          radius: 32,
          fill: C.paler,
          shadow: false,
          effect: 'Fade',
          exit: 'Defocus',
          duration: D(tHttps + 1.2),
          keys: K([{ t: 0, y: 880 }, { t: Math.max(0.8, tPrivate - tHttps - 1.4), y: 880 }, { t: Math.max(1.1, tPrivate - tHttps - 1.1), y: 750, scale: 0.84 }]),
        }),
        badge('Container', 540, 850, 140, S(tHttps + 1.3), D(tHttps + 1.3), { fill: C.blue, color: C.paper, radius: 36, effect: 'Pop', keys: K([{ t: 0, y: 850 }, { t: Math.max(0.8, tPrivate - tHttps - 1.5), y: 850 }, { t: Math.max(1.1, tPrivate - tHttps - 1.2), y: 725, scale: 0.84 }]) }),
        label('Your app · live in seconds', S(tHttps + 1.5), { x: 540, y: 990, width: 700, size: 28, weight: 700, color: C.sub, dur: D(tHttps + 1.5), effect: 'Fade', keys: K([{ t: 0, y: 990 }, { t: Math.max(0.8, tPrivate - tHttps - 1.7), y: 990 }, { t: Math.max(1.1, tPrivate - tHttps - 1.4), y: 843, scale: 0.84 }]) }),
      )
      fx('sweep', 0.1, 0.14)
      fx('type', tHttps, 0.13)
      fx('lock', tHttps + 0.3, 0.15)
      layers.push(
        ...chip('Ready-made domain', S(tDomain), { x: 540, y: 1180, size: 25, dur: round(Math.min(tPrivate, dur) - tDomain), icon: 'Link', iconColor: C.deep, pad: 14 }),
        ...chip('TLS certificate included', S(tTls), { x: 540, y: 1255, size: 25, dur: round(Math.min(tPrivate, dur) - tTls), icon: 'Shield', iconColor: C.deep, pad: 14 }),
        ...chip('No load balancer to configure', S(tLb), { x: 540, y: 1330, size: 25, dur: round(Math.min(tPrivate, dur) - tLb), icon: 'Check', iconColor: C.deep, pad: 14 }),
      )
      fx('pop', tDomain, 0.1)
      fx('pop', tTls, 0.1)
      fx('pop', tLb, 0.1)
      // private / internal
      layers.push(
        layer('Box', S(tPrivate), {
          id: id('ing-env'),
          x: 540,
          y: 1170,
          width: 940,
          height: 440,
          radius: 48,
          fill: C.paler,
          shadow: false,
          effect: 'Rise',
          exit: 'Defocus',
          duration: D(tPrivate),
        }),
        label('Container Apps environment', S(tPrivate + 0.2), { x: 300, y: 982, width: 500, size: 24, weight: 800, color: C.deep, align: 'left', dur: D(tPrivate + 0.2), effect: 'Fade' }),
        card(300, 1170, 300, 220, S(tInternal - 0.2), D(tInternal - 0.2), { effect: 'Pop' }),
        badge('Cloud', 300, 1120, 110, S(tInternal - 0.1), D(tInternal - 0.1), { fill: C.pale, color: C.deep, radius: 34 }),
        label('Service A', S(tInternal), { x: 300, y: 1240, width: 280, size: 28, weight: 800, dur: D(tInternal), effect: 'Fade' }),
        card(780, 1170, 300, 220, S(tInternal + 0.3), D(tInternal + 0.3), { effect: 'Pop' }),
        badge('Server', 780, 1120, 110, S(tInternal + 0.4), D(tInternal + 0.4), { fill: C.pale, color: C.deep, radius: 34 }),
        label('Service B', S(tInternal + 0.5), { x: 780, y: 1240, width: 280, size: 28, weight: 800, dur: D(tInternal + 0.5), effect: 'Fade' }),
        trace([`M${P(460, 1170)} C ${P(560, 1120)} ${P(520, 1220)} ${P(620, 1170)}`], S(tInternal + 0.6), D(tInternal + 0.6), { draw: 0.5, dots: 3, speed: 1, stroke: 5 }),
        ...chip('Built-in DNS service discovery', S(tDiscovery), { x: 540, y: 1350, size: 24, dur: D(tDiscovery), icon: 'Search', iconColor: C.deep, pad: 14 }),
      )
      fx('sweep', tPrivate, 0.14)
      fx('pop', tInternal - 0.2, 0.12)
      fx('pop', tInternal + 0.3, 0.12)
      fx('notify', tDiscovery, 0.13)
    }

    // ── 7. REVISIONS & TRAFFIC SPLITTING ──────────────────────────────────
    if (ch.key === 'revisions') {
      const tDeploy = T('deployment', 0.05)
      const tImmutable = T('immutable', 0.16)
      const tTest = T('testing', 0.34)
      const tSplit = T('split', 0.46)
      const tEighty = T('eighty', 0.52)
      const tMetrics = T('metrics', 0.72)
      const tRoll = T('roll', 0.8)
      const splitAt = tEighty
      const rollAt = tRoll
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 960, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 960, scale: 1, angle: 0, blur: 0 },
          ]),
        }),
        badge('Globe', 540, 520, 110, S(tDeploy + 0.3), D(tDeploy + 0.3), { fill: C.blue, color: C.paper, radius: 36 }),
        label('Traffic', S(tDeploy + 0.4), { x: 540, y: 596, width: 300, size: 24, weight: 800, color: C.sub, dur: D(tDeploy + 0.4), effect: 'Fade' }),
        // revision cards
        card(540, 740, 800, 170, S(tDeploy), D(tDeploy)),
        badge('Container', 230, 740, 120, S(tDeploy + 0.1), D(tDeploy + 0.1), { fill: C.pale, color: C.deep, radius: 32 }),
        label('Revision  v1', S(tDeploy + 0.15), { x: 600, y: 710, width: 560, size: 38, weight: 800, font: F.head, align: 'left', dur: D(tDeploy + 0.15), effect: 'Fade' }),
        label('immutable snapshot', S(tImmutable), { x: 600, y: 775, width: 560, size: 24, weight: 600, color: C.sub, align: 'left', dur: D(tImmutable), effect: 'Fade' }),
        ...chip('100%', S(tDeploy + 0.4), { x: 860, y: 740, size: 26, dur: round(Math.max(0.3, splitAt - tDeploy - 0.4)), fill: C.blue, color: C.paper, pad: 14 }),
        card(540, 950, 800, 170, S(tTest), D(tTest), { effect: 'Pop' }),
        badge('Container', 230, 950, 120, S(tTest + 0.1), D(tTest + 0.1), { fill: C.blue, color: C.paper, radius: 32 }),
        label('Revision  v2', S(tTest + 0.15), { x: 600, y: 920, width: 560, size: 38, weight: 800, font: F.head, align: 'left', dur: D(tTest + 0.15), effect: 'Fade' }),
        ...chip('NEW', S(tTest + 0.3), { x: 860, y: 950, size: 22, dur: D(tTest + 0.3), fill: C.ink, color: C.paper, pad: 12 }),
        trace([`M${P(540, 640)} C ${P(540, 700)} ${P(540, 680)} ${P(540, 655)}`], S(tDeploy + 0.6), D(tDeploy + 0.6), { draw: 0.5, dots: 0, arrow: false, stroke: 0 }),
        // traffic bar
        layer('Box', S(tSplit), { id: id('trk'), x: 540, y: 1140, width: 800, height: 56, radius: 28, fill: C.pale, shadow: false, effect: 'Rise', exit: 'Defocus', duration: D(tSplit) }),
        layer('Box', S(tSplit + 0.2), {
          id: id('fill-a'),
          x: 540,
          y: 1140,
          width: 800,
          height: 56,
          radius: 28,
          fill: C.blue,
          shadow: false,
          effect: 'Fade',
          exit: 'Defocus',
          duration: D(tSplit + 0.2),
          keys: K([
            { t: 0, width: 800, x: 540 },
            { t: Math.max(0.4, splitAt - tSplit - 0.2), width: 800, x: 540 },
            { t: Math.max(0.7, splitAt - tSplit + 0.1), width: 640, x: 460 },
            { t: Math.max(1.0, rollAt - tSplit - 0.2), width: 640, x: 460 },
            { t: Math.max(1.3, rollAt - tSplit + 0.1), width: 800, x: 540 },
          ]),
        }),
        layer('Box', S(tSplit + 0.2), {
          id: id('fill-b'),
          x: 900,
          y: 1140,
          width: 2,
          height: 56,
          radius: 28,
          fill: C.sky,
          shadow: false,
          effect: 'Fade',
          exit: 'Defocus',
          duration: D(tSplit + 0.2),
          keys: K([
            { t: 0, width: 2, x: 900 },
            { t: Math.max(0.4, splitAt - tSplit - 0.2), width: 2, x: 900 },
            { t: Math.max(0.7, splitAt - tSplit + 0.1), width: 160, x: 860 },
            { t: Math.max(1.0, rollAt - tSplit - 0.2), width: 160, x: 860 },
            { t: Math.max(1.3, rollAt - tSplit + 0.1), width: 2, x: 900 },
          ]),
        }),
        layer('Counter', S(splitAt), { id: id('pct-a'), text: '', x: 460, y: 1140, from: 100, to: 80, suffix: '%', color: C.paper, fill: 'transparent', shadow: false, pad: 0, width: 200, size: 36, effect: 'None', exit: 'Defocus', duration: round(Math.max(0.5, rollAt - splitAt)), keys: K([{ t: 0, x: 540 }, { t: 0.3, x: 460 }]) }),
        layer('Counter', S(rollAt + 0.1), { id: id('pct-a2'), text: '', x: 540, y: 1140, from: 80, to: 100, suffix: '%', color: C.paper, fill: 'transparent', shadow: false, pad: 0, width: 200, size: 36, effect: 'None', exit: 'Defocus', duration: D(rollAt + 0.1), keys: K([{ t: 0, x: 460 }, { t: 0.3, x: 540 }]) }),
        layer('Counter', S(splitAt), { id: id('pct-b'), text: '', x: 860, y: 1140, from: 0, to: 20, suffix: '%', color: C.paper, fill: 'transparent', shadow: false, pad: 0, width: 140, size: 36, effect: 'None', exit: 'Shrink', duration: round(Math.max(0.4, rollAt - splitAt + 0.1)) }),
      )
      layers.push(
        layer('Text', S(tSplit), {
          id: id('trk-label'),
          text: 'Traffic split',
          x: 540,
          y: 1200,
          width: 400,
          size: 24,
          weight: 800,
          font: F.body,
          color: C.sub,
          align: 'center',
          effect: 'Fade',
          exit: 'Defocus',
          duration: D(tSplit),
        }),
        trace([`M${P(540, 640)} C ${P(470, 700)} ${P(300, 560)} ${P(300, 650)}`], S(tDeploy + 0.6), D(tDeploy + 0.6), { draw: 0.6, dots: 6, speed: 1.1, stroke: 6 }),
        trace([`M${P(540, 640)} C ${P(760, 700)} ${P(760, 800)} ${P(760, 856)}`], S(tTest + 0.4), round(Math.max(0.5, rollAt - tTest - 0.4)), { draw: 0.6, dots: 2, speed: 1.1, stroke: 5, dotColor: C.sky, color: C.sky }),
        ...chip('Watch the metrics', S(tMetrics), { x: 540, y: 1275, size: 24, dur: round(Math.max(0.4, rollAt - tMetrics)), icon: 'Activity', iconColor: C.deep, pad: 14 }),
        // rollback button + pointer
        ...chip('Roll back', S(tRoll - 0.5), { x: 540, y: 1275, size: 28, dur: round(Math.max(0.5, rollAt - tRoll + 0.4)), fill: C.ink, color: C.paper, pad: 18, exit: 'Shrink' }),
        layer('Pointer', S(tRoll - 0.5), {
          id: id('ptr'),
          text: '',
          color: C.blue,
          x: 700,
          y: 1360,
          clickAt: 0.5,
          duration: round(Math.max(0.5, rollAt - tRoll + 0.6)),
          exit: 'Fade',
          keys: K([{ t: 0, x: 700, y: 1360 }, { t: 0.45, x: 590, y: 1292 }, { t: Math.max(0.6, rollAt - tRoll + 0.6), x: 590, y: 1292 }]),
        }),
        badge('CircleCheck', 860, 740, 90, S(tRoll + 0.3), D(tRoll + 0.3), { fill: C.blue, color: C.paper, radius: 999, effect: 'Pop' }),
        label('Rolled back · zero downtime', S(tRoll + 0.5), { x: 540, y: 1280, width: 800, size: 26, weight: 800, color: C.blue, dur: D(tRoll + 0.5), effect: 'Rise' }),
      )
      fx('sweep', 0.1, 0.14)
      fx('pop', tTest, 0.14)
      fx('sweep', tSplit, 0.13)
      fx('click', tRoll, 0.2)
      fx('lock', tRoll + 0.2, 0.16)
      fx('notify', tRoll + 0.35, 0.12)
    }

    // ── 8. JOBS ───────────────────────────────────────────────────────────
    if (ch.key === 'jobs') {
      const tTask = T('task', 0.1)
      const tDemand = T('demand', 0.4)
      const tSchedule = T('schedule', 0.52)
      const tEvents = T('events', 0.66)
      const tDone = T('done', 0.94)
      const triggers = [
        { text: 'On demand', icon: 'Play', at: tDemand, x: 200 },
        { text: 'On a schedule', icon: 'Calendar', at: tSchedule, x: 540 },
        { text: 'On an event', icon: 'Bolt', at: tEvents, x: 880 },
      ]
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 880, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 900, scale: 1.03, angle: 0, blur: 0 },
          ]),
        }),
        label('Container Apps Jobs', S(0.1), { x: 540, y: 470, width: 800, size: 30, weight: 800, color: C.blue, dur: D(0.1), effect: 'Fade' }),
        card(540, 1090, 560, 250, S(tTask), D(tTask)),
        badge('Boxes', 540, 1030, 110, S(tTask + 0.1), D(tTask + 0.1), { fill: C.blue, color: C.paper, radius: 34 }),
        label('Job execution', S(tTask + 0.2), { x: 540, y: 1130, width: 500, size: 30, weight: 800, dur: D(tTask + 0.2), effect: 'Fade' }),
        layer('Box', S(tTask + 0.4), { id: id('job-track'), x: 540, y: 1190, width: 460, height: 24, radius: 12, fill: C.pale, shadow: false, effect: 'Fade', exit: 'Fade', duration: D(tTask + 0.4) }),
        layer('Box', S(tTask + 0.4), {
          id: id('job-fill'),
          x: 310,
          y: 1190,
          width: 2,
          height: 24,
          radius: 12,
          fill: C.blue,
          shadow: false,
          effect: 'None',
          exit: 'Fade',
          duration: D(tTask + 0.4),
          keys: K([
            { t: 0, width: 2, x: 310 },
            { t: Math.max(0.5, tDone - tTask - 0.6), width: 460, x: 540 },
          ]),
        }),
      )
      fx('pop', tTask, 0.13)
      triggers.forEach((tr) => {
        layers.push(
          card(tr.x, 640, 280, 230, S(tr.at), D(tr.at), { effect: 'Pop' }),
          badge(tr.icon, tr.x, 600, 110, S(tr.at + 0.08), D(tr.at + 0.08), { fill: C.pale, color: C.deep, radius: 34 }),
          label(tr.text, S(tr.at + 0.15), { x: tr.x, y: 715, width: 260, size: 24, weight: 800, dur: D(tr.at + 0.15), effect: 'Fade' }),
          trace([`M${P(tr.x, 760)} C ${P(tr.x, 900)} ${P(540 + (tr.x - 540) * 0.4, 880)} ${P(540 + (tr.x - 540) * 0.5, 970)}`], S(tr.at + 0.25), D(tr.at + 0.25), { draw: 0.55, dots: 2, speed: 1, stroke: 5 }),
        )
        fx('pop', tr.at, 0.13)
      })
      layers.push(
        badge('CircleCheck', 770, 1090, 90, S(tDone), D(tDone), { fill: C.blue, color: C.paper, radius: 999, effect: 'Pop' }),
        label('Done · replicas exit', S(tDone + 0.15), { x: 540, y: 1250, width: 500, size: 24, weight: 800, color: C.blue, dur: D(tDone + 0.15), effect: 'Fade' }),
      )
      fx('stamp', tDone, 0.16)
    }

    // ── 9. DAPR MICROSERVICES ─────────────────────────────────────────────
    if (ch.key === 'dapr') {
      const tMicro = T('microservices', 0.05)
      const tDapr = T('dapr', 0.18)
      const tCalls = T('calls', 0.42)
      const tPub = T('publish', 0.54)
      const tState = T('state', 0.7)
      const tSmall = T('small', 0.86)
      const services = [
        { text: 'Orders', icon: 'Bag', x: 230, y: 560 },
        { text: 'Payments', icon: 'Coins', x: 850, y: 560 },
        { text: 'Inventory', icon: 'Boxes', x: 230, y: 1200 },
        { text: 'Notifications', icon: 'Mail', x: 850, y: 1200 },
      ]
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 880, scale: 1, angle: 0, blur: 0 },
            { t: dur * 0.5, x: 540, y: 880, scale: 1.04, angle: 1 },
            { t: dur, x: 540, y: 880, scale: 1, angle: 0 },
          ]),
        }),
        layer('Vector', start, {
          id: id('dapr-ring'),
          art: ART('aca-ring.svg'),
          x: 540,
          y: 880,
          width: 760,
          loop: 'Spin',
          period: 50,
          effect: 'Fade',
          exit: 'Defocus',
          duration: dur,
        }),
      )
      services.forEach((sv, i) => {
        const rel = tMicro + 0.2 + i * 0.18
        layers.push(
          card(sv.x, sv.y, 260, 190, S(rel), D(rel), { effect: 'Pop', radius: 34 }),
          badge(sv.icon, sv.x, sv.y - 30, 96, S(rel + 0.05), D(rel + 0.05), { fill: C.pale, color: C.deep, radius: 30 }),
          label(sv.text, S(rel + 0.1), { x: sv.x, y: sv.y + 56, width: 240, size: 22, weight: 800, dur: D(rel + 0.1), effect: 'Fade' }),
          trace([`M${P(sv.x + (sv.x < 540 ? 130 : -130), sv.y)} C ${P(540 + (sv.x - 540) * 0.5, sv.y)} ${P(540 + (sv.x - 540) * 0.55, 880)} ${P(540 + (sv.x - 540) * 0.28, 880 + (sv.y - 880) * 0.28)}`], S(tDapr + 0.1), D(tDapr + 0.1), { draw: 0.7, dots: 2, speed: 0.9, stroke: 5, arrow: false }),
        )
        fx('pop', rel, 0.1)
      })
      layers.push(
        layer('Vector', S(tDapr), {
          id: id('dapr-hub'),
          art: ART('aca-dapr.svg'),
          x: 540,
          y: 880,
          width: 260,
          loop: 'Breathe',
          amount: 4,
          period: 2.6,
          effect: 'Pop',
          exit: 'Defocus',
          duration: D(tDapr),
        }),
        label('Dapr sidecar', S(tDapr + 0.2), { x: 540, y: 1030, width: 300, size: 22, weight: 800, color: C.deep, dur: D(tDapr + 0.2), effect: 'Fade' }),
        ...chip('Service-to-service calls', S(tCalls), { x: 540, y: 448, size: 24, dur: round(tPub - tCalls), icon: 'ArrowLeftRight', iconColor: C.deep, pad: 14, exit: 'Shrink' }),
        ...chip('Pub / sub messaging', S(tPub), { x: 540, y: 448, size: 24, dur: round(tState - tPub), icon: 'Radio', iconColor: C.deep, pad: 14, exit: 'Shrink' }),
        ...chip('State management', S(tState), { x: 540, y: 448, size: 24, dur: D(tState), icon: 'Database', iconColor: C.deep, pad: 14 }),
      )
      fx('pop', tDapr, 0.15)
      fx('notify', tCalls, 0.12)
      fx('notify', tPub, 0.12)
      fx('notify', tState, 0.12)
      fx('sweep', dur - 0.55, 0.14)
    }

    // ── 10. SECURITY ──────────────────────────────────────────────────────
    if (ch.key === 'security') {
      const tSec = T('security', 0.02)
      const tIdent = T('identities', 0.2)
      const tRes = T('resources', 0.33)
      const tSecrets = T('secrets', 0.52)
      const tProtected = T('protected', 0.66)
      const tVnet = T('virtual', 0.8)
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 900, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 900, scale: 1.03, angle: 0, blur: 0 },
          ]),
        }),
        // virtual network boundary (behind everything)
        layer('Box', S(tVnet), {
          id: id('vnet'),
          x: 540,
          y: 900,
          width: 60,
          height: 60,
          radius: 56,
          fill: C.paler,
          shadow: false,
          effect: 'None',
          exit: 'Defocus',
          duration: D(tVnet),
          keys: K([
            { t: 0, width: 60, height: 60 },
            { t: 0.7, width: 960, height: 920 },
          ]),
        }),
        badge('Shield', 540, 540, 130, S(tSec), D(tSec), { fill: C.blue, color: C.paper, radius: 40, effect: 'Pop', keys: K([{ t: 0, scale: 1 }, { t: 2.0, scale: 1.06 }, { t: 4.0, scale: 1 }]) }),
        label('Your app', S(0.2), { x: 260, y: 980, width: 260, size: 24, weight: 800, color: C.sub, dur: D(0.2), effect: 'Fade' }),
        badge('Container', 260, 880, 150, S(0.15), D(0.15), { fill: C.paper, color: C.blue, radius: 40, effect: 'Pop' }),
        label('Virtual network', S(tVnet + 0.4), { x: 300, y: 480, width: 420, size: 24, weight: 800, color: C.deep, align: 'left', dur: D(tVnet + 0.4), effect: 'Fade' }),
        // managed identity card
        card(560, 880, 320, 170, S(tIdent), D(tIdent), { effect: 'Pop' }),
        badge('Fingerprint', 470, 880, 100, S(tIdent + 0.05), D(tIdent + 0.05), { fill: C.pale, color: C.deep, radius: 30 }),
        label('Managed identity', S(tIdent + 0.1), { x: 620, y: 880, width: 260, size: 24, weight: 800, align: 'center', dur: D(tIdent + 0.1), effect: 'Fade' }),
        trace([`M${P(340, 880)} C ${P(380, 880)} ${P(380, 880)} ${P(400, 880)}`], S(tIdent + 0.1), D(tIdent + 0.1), { draw: 0.4, dots: 0, arrow: true, stroke: 5 }),
        // Azure resources
        ...[
          { icon: 'Key', text: 'Key Vault', y: 640 },
          { icon: 'HardDrive', text: 'Storage', y: 880 },
          { icon: 'Database', text: 'Database', y: 1120 },
        ].flatMap((r, i) => {
          const rel = tRes + i * 0.2
          fx('pop', rel, 0.1)
          return [
            badge(r.icon, 880, r.y, 120, S(rel), D(rel), { fill: C.blue, color: C.paper, radius: 36 }),
            label(r.text, S(rel + 0.05), { x: 880, y: r.y + 90, width: 220, size: 22, weight: 800, color: C.sub, dur: D(rel + 0.05), effect: 'Fade' }),
            trace([`M${P(720, 880)} C ${P(780, 880)} ${P(820, r.y)} ${P(820, r.y)}`], S(rel), D(rel), { draw: 0.5, dots: 2, speed: 1, stroke: 5 }),
          ]
        }),
        label('Azure resources', S(tRes + 0.6), { x: 880, y: 520, width: 240, size: 22, weight: 800, color: C.deep, dur: D(tRes + 0.6), effect: 'Fade' }),
        ...chip('No secrets in your code', S(tSecrets), { x: 560, y: 1010, size: 24, dur: D(tSecrets), icon: 'Sparkles', iconColor: C.deep, pad: 14 }),
        badge('Lock', 330, 788, 72, S(tProtected), D(tProtected), { fill: C.ink, color: C.paper, radius: 999, effect: 'Pop' }),
        ...chip('Secrets protected', S(tProtected + 0.1), { x: 260, y: 1130, size: 24, dur: D(tProtected + 0.1), icon: 'Lock', iconColor: C.deep, pad: 14 }),
      )
      fx('lock', tSec, 0.18)
      fx('pop', tIdent, 0.13)
      fx('lock', tProtected, 0.16)
      fx('sweep', tVnet, 0.14)
    }

    // ── 11. OBSERVABILITY ─────────────────────────────────────────────────
    if (ch.key === 'observe') {
      const tLog = T('log', 0.06)
      const tMetric = T('metric', 0.14)
      const tLa = T('analytics', 0.4)
      const tInsights = T('insights', 0.55)
      const lines = [
        '12:04:11  GET  /api/orders      200  14 ms',
        '12:04:12  POST /api/orders      201  38 ms',
        '12:04:12  scale  replicas 3 → 4',
        '12:04:13  GET  /api/stock        200   9 ms',
        '12:04:14  INFO  job #88 completed',
        '12:04:14  GET  /api/orders      200  11 ms',
      ]
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 900, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 920, scale: 1.02, angle: 0, blur: 0 },
          ]),
        }),
        card(540, 740, 900, 480, S(0.1), D(0.1)),
        layer('Box', S(0.15), { id: id('obs-bar'), x: 540, y: 535, width: 900, height: 70, radius: 40, fill: C.paler, shadow: false, effect: 'Fade', exit: 'Defocus', duration: D(0.15) }),
        ...[0, 1, 2].map((i) => layer('Box', S(0.2), { id: id('obs-dot'), x: 140 + i * 36, y: 570, width: 18, height: 18, radius: 9, fill: i === 0 ? C.blue : C.line, shadow: false, effect: 'Fade', exit: 'Defocus', duration: D(0.2) })),
        label('Log stream · console', S(0.25), { x: 540, y: 570, width: 600, size: 24, weight: 800, color: C.sub, align: 'center', dur: D(0.25), effect: 'Fade' }),
      )
      lines.forEach((ln, i) => {
        const rel = tLog + 0.1 + i * 0.28
        layers.push(
          label(ln, S(rel), { x: 540, y: 645 + i * 62, width: 840, size: 25, weight: 600, color: i === 2 ? C.deep : C.ink, align: 'left', dur: D(rel), effect: 'Fade', font: F.body }),
        )
      })
      fx('type', tLog, 0.12)
      // metric bars
      layers.push(card(540, 1180, 900, 260, S(tMetric), D(tMetric), { effect: 'Rise' }))
      const heights = [70, 100, 85, 135, 115, 170, 150, 190]
      heights.forEach((h, i) => {
        const x = 200 + i * 97
        layers.push(
          layer('Box', S(tMetric + 0.2 + i * 0.07), {
            id: id('bar'),
            x,
            y: 1290,
            width: 48,
            height: 2,
            radius: 10,
            fill: i % 2 ? C.sky : C.blue,
            shadow: false,
            effect: 'None',
            exit: 'Defocus',
            duration: D(tMetric + 0.2 + i * 0.07),
            keys: K([
              { t: 0, height: 2, y: 1290 },
              { t: 0.5, height: h, y: 1290 - h / 2 },
            ]),
          }),
        )
      })
      layers.push(
        label('Requests per minute', S(tMetric + 0.3), { x: 540, y: 1090, width: 600, size: 24, weight: 800, color: C.sub, dur: D(tMetric + 0.3), effect: 'Fade' }),
        ...chip('Azure Log Analytics', S(tLa), { x: 300, y: 452, size: 24, dur: D(tLa), icon: 'Search', iconColor: C.deep, pad: 14 }),
        ...chip('Application Insights', S(tInsights), { x: 790, y: 452, size: 24, dur: D(tInsights), icon: 'Activity', iconColor: C.deep, pad: 14 }),
      )
      fx('pop', tLa, 0.12)
      fx('pop', tInsights, 0.12)
      fx('sweep', dur - 0.55, 0.14)
    }

    // ── 12. GET STARTED ───────────────────────────────────────────────────
    if (ch.key === 'start') {
      const tCmd = T('command', 0.08)
      const tBuilds = T('builds', 0.3)
      const tEnv = T('environment', 0.45)
      const tDeploy = T('deploys', 0.58)
      const tUrl = T('url', 0.72)
      const tMinutes = T('minutes', 0.9)
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 920, scale: 1, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 900, scale: 1.02, angle: 0, blur: 0 },
          ]),
        }),
        layer('Box', S(0.1), {
          id: id('term'),
          x: 540,
          y: 760,
          width: 920,
          height: 500,
          radius: 44,
          fill: C.ink,
          shadow: true,
          effect: 'Rise',
          exit: 'Defocus',
          duration: D(0.1),
        }),
        ...[0, 1, 2].map((i) => layer('Box', S(0.3), { id: id('term-dot'), x: 150 + i * 34, y: 560, width: 16, height: 16, radius: 8, fill: [C.sky, C.blue, C.deep][i], shadow: false, effect: 'Fade', exit: 'Defocus', duration: D(0.3) })),
        label('Azure Cloud Shell', S(0.35), { x: 540, y: 560, width: 600, size: 22, weight: 700, color: '#9aa6cc', dur: D(0.35), effect: 'Fade' }),
        layer('Text', S(tCmd), {
          id: id('term-cmd'),
          text: '$ az containerapp up \\\n    --name my-app \\\n    --image mcr.microsoft.com/k8se/quickstart:current \\\n    --ingress external --target-port 80',
          x: 540,
          y: 760,
          width: 860,
          size: 28,
          weight: 600,
          font: F.body,
          color: '#e8ecff',
          align: 'left',
          effect: 'Type',
          exit: 'Defocus',
          duration: D(tCmd),
        }),
      )
      fx('type', tCmd, 0.13)
      const steps = [
        { text: 'Environment created', at: tEnv },
        { text: 'App deployed', at: tDeploy },
        { text: 'Live URL ready', at: tUrl },
      ]
      steps.forEach((st, i) => {
        layers.push(
          badge('CircleCheck', 180, 1170 + i * 72, 56, S(st.at), D(st.at), { fill: C.blue, color: C.paper, radius: 999, effect: 'Pop' }),
          label(st.text, S(st.at + 0.05), { x: 540, y: 1170 + i * 72, width: 640, size: 28, weight: 700, align: 'left', dur: D(st.at + 0.05), effect: 'Fade' }),
        )
        fx('pop', st.at, 0.12)
      })
      layers.push(
        ...chip('https://my-app.grayrock.azurecontainerapps.io', S(tUrl + 0.4), { x: 540, y: 1072, size: 24, dur: D(tUrl + 0.4), fill: C.blue, color: C.paper, icon: 'Globe', iconColor: C.deep, pad: 14 }),
      )
      fx('notify', tUrl + 0.4, 0.15)
      fx('stamp', tMinutes, 0.15)
    }

    // ── 13. SUMMARY ───────────────────────────────────────────────────────
    if (ch.key === 'summary') {
      const tSkip = T('skip', 0.3)
      const tZero = T('zero', 0.5)
      const tPay = T('pay', 0.62)
      const tThanks = T('thanks', 0.85)
      layers.push(
        layer('Camera', start, {
          id: id('cam'),
          duration: dur,
          keys: K([
            { t: 0, x: 540, y: 900, scale: 0.98, angle: 0, blur: 0 },
            { t: dur, x: 540, y: 900, scale: 1.06, angle: 0, blur: 0 },
          ]),
        }),
        layer('Vector', start, {
          id: id('sum-ring'),
          art: ART('aca-ring.svg'),
          x: 540,
          y: 640,
          width: 620,
          loop: 'Spin',
          period: 40,
          effect: 'Fade',
          exit: 'Defocus',
          duration: dur,
        }),
        layer('Vector', start + 0.1, {
          id: id('sum-emblem'),
          art: ART('aca-emblem.svg'),
          x: 540,
          y: 640,
          width: 300,
          loop: 'Breathe',
          amount: 3,
          period: 3,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(dur - 0.1),
        }),
        ...kinetic('Bring your container.', S(0.2), { y: 920, size: 58, color: C.ink, dur: D(0.2), gap: 0.07 }),
        ...kinetic('Skip the servers.', S(tSkip), { y: 1020, size: 58, color: C.blue, dur: D(tSkip), gap: 0.07 }),
        ...kinetic('Scale to zero.', S(tZero), { y: 1120, size: 58, color: C.ink, dur: D(tZero), gap: 0.07 }),
        ...kinetic('Pay only when it runs.', S(tPay), { y: 1220, size: 58, color: C.ink, dur: D(tPay), gap: 0.07 }),
      )
      fx('pop', 0.1, 0.15)
      fx('pop', tSkip, 0.12)
      fx('pop', tZero, 0.12)
      fx('pop', tPay, 0.12)
      fx('sweep', dur - 0.5, 0.16)
    }

    // narration + timed captions
    layers.push(...result)
  }

  layers.push(...progressBar(0, bodySeconds))

  // Keys that omit a channel inherit the previous key's value (not the layer base)
  for (const l of layers) {
    if (!Array.isArray(l.keys) || !l.keys.length) continue
    const fields = ['x', 'y', 'scale', 'angle', 'opacity', 'blur', ...(l.type === 'Box' || l.type === 'Tile' ? ['width', 'height'] : [])]
    let prev = Object.fromEntries(fields.map((k) => [k, l[k] ?? 0]))
    l.keys = l.keys.map((k) => {
      const full = { ...prev }
      for (const [f, v] of Object.entries(k)) if (v != null) full[f] = v
      prev = full
      return full
    })
  }

  const project = {
    ...blank,
    name: 'Introduction to Azure Container Apps',
    assetScope: SCOPE,
    bg: '#f5f7fc',
    dots: true,
    seconds: bodySeconds,
    mix: { Voice: 1, Effects: 1, Media: 1, Bed: 0.2 },
    layers,
  }
  // Flow ending first (adds 5 s), then the music bed spans the whole film including the ending
  const ended = withFlowEnding(project, { art: 'flow-portrait.png', text: '', duration: 5 })
  return withBackgroundMusic(ended, ART('aca-ambient-bed.wav'), { max: 0.2, scope: SCOPE })
}

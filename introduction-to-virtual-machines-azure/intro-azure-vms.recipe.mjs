// Introduction to Virtual Machines — on Microsoft Azure
// A ~2½ minute narrated Studio explainer. Theme: blue 80% · purple 15% · red 5%.
// Run from project root:
//   node studio.mjs check projects/intro-azure-vms.mjs
//   node studio.mjs build projects/intro-azure-vms.mjs --out out/azure-vms-build
//   node studio.mjs render out/azure-vms-build/project.json --out out/azure-vms-final
import {
  blank,
  layer,
  round,
  sound,
  narrate,
  withBackgroundMusic,
  withFlowEnding,
} from '../studio/api.mjs'

const SCOPE = 'intro-azure-vms'
const VOICE = 'en-US-AndrewNeural'
const RATE = '+3%'
const ART = (name) => `private/${SCOPE}/${name}`
const SHARED = (name) => `assets/visuals/${name}`

// ── Palette ────────────────────────────────────────────────────────────────
const C = {
  bg: '#050a2a',
  deep: '#071245',
  navy: '#0b1a5c',
  panel: '#0a1650',
  royal: '#2f6bff',
  sky: '#5ea2ff',
  ice: '#b9d2ff',
  violet: '#7c3aed',
  lilac: '#a855f7',
  pale: '#c9b8ff',
  red: '#ff3b5c',
  white: '#f4f7ff',
  muted: '#9fb0e6',
  glass: 'rgba(255,255,255,0.07)',
}
const GRAD_TITLE = 'linear-gradient(110deg,#5ea2ff 0%,#a855f7 100%)'
const GRAD_TITLE_R = 'linear-gradient(110deg,#a855f7 0%,#5ea2ff 100%)'
const GRAD_CARD = 'linear-gradient(160deg,#1e3fae 0%,#0c1d6e 100%)'
const GRAD_PURPLE = 'linear-gradient(160deg,#7c3aed 0%,#4c1d95 100%)'
const GRAD_BAR = 'linear-gradient(90deg,#3b82f6,#a855f7)'
const FONT_UI = 'Inter'
const FONT_DISPLAY = 'Montserrat'
const FONT_ANTON = 'Anton'

let seq = 0
const id = (tag) => `vm-${tag}-${++seq}`

// ── Script ─────────────────────────────────────────────────────────────────
const CHAPTERS = [
  {
    key: 'hook',
    eyebrow: 'MICROSOFT AZURE · EXPLAINER',
    title: '',
    script:
      "Every app you use and every website you visit probably runs on a virtual machine. So what exactly is a virtual machine, and how does Microsoft Azure let you create one in minutes?",
  },
  {
    key: 'problem',
    eyebrow: 'THE OLD WAY',
    title: 'One server. One job.',
    script:
      'In the old days, one physical server ran one operating system and one application. Most of its power sat idle, and buying new hardware took weeks.',
  },
  {
    key: 'idea',
    eyebrow: 'VIRTUALIZATION',
    title: 'A computer inside a computer',
    script:
      'The breakthrough was virtualization. Software carves one powerful physical machine into several independent computers, and each one is called a virtual machine.',
  },
  {
    key: 'hypervisor',
    eyebrow: 'THE MAGIC INGREDIENT',
    title: 'Meet the hypervisor',
    script:
      'The magic ingredient is the hypervisor. It sits between the hardware and the virtual machines, fairly sharing CPU time, memory and storage, while keeping every VM isolated.',
  },
  {
    key: 'inside',
    eyebrow: 'ANATOMY',
    title: 'It feels completely real',
    script:
      'To the software running on it, a virtual machine feels completely real. It boots its own operating system, Windows or Linux, and sees its own virtual CPU, memory, disks and network card.',
  },
  {
    key: 'cloud',
    eyebrow: 'FROM HARDWARE TO CLOUD',
    title: 'Rent a slice of a datacenter',
    script:
      'Instead of buying that physical machine, you can rent a slice of one in the cloud. That is what Azure Virtual Machines offer. Microsoft runs the hardware in its datacenters, and you create VMs on demand.',
  },
  {
    key: 'iaas',
    eyebrow: 'THE SERVICE MODEL',
    title: 'Infrastructure as a Service',
    script:
      'This model is called Infrastructure as a Service. Azure provides the computing building blocks, virtual machines, storage and networking, and you decide what to run on them.',
  },
  {
    key: 'sizes',
    eyebrow: 'CHOOSE A SIZE',
    title: 'One size never fits all',
    script:
      'Azure virtual machines come in many sizes. General purpose machines balance CPU and memory. Compute, memory, storage and GPU optimized sizes cover heavier workloads. And burstable B series machines are perfect for light, occasional jobs.',
  },
  {
    key: 'create',
    eyebrow: 'GETTING STARTED',
    title: 'Create one in minutes',
    script:
      'Creating one is simple. In the Azure portal, pick an image such as Ubuntu or Windows Server, choose a size, and open the right network ports. A few minutes later, your VM is running.',
  },
  {
    key: 'network',
    eyebrow: 'NETWORK & SECURITY',
    title: 'Private by default',
    script:
      'Each VM plugs into a virtual network. A network security group works like a firewall, deciding exactly which ports are open. You can keep a machine private, or attach a public IP address to reach it from the internet.',
  },
  {
    key: 'scale',
    eyebrow: 'SCALE & AVAILABILITY',
    title: 'Grow with demand',
    script:
      'Need more power? Add more VMs, or use Virtual Machine Scale Sets to grow automatically with demand. Spread them across availability zones, and your app keeps running even if one datacenter fails.',
  },
  {
    key: 'cost',
    eyebrow: 'PAY AS YOU GO',
    title: 'Only pay while it runs',
    script:
      'You pay only while a machine is running, and compute charges stop the moment you deallocate it. For steady workloads, reservations cut the price even further.',
  },
  {
    key: 'summary',
    eyebrow: 'SUMMARY',
    title: 'The datacenter, on demand',
    script:
      'So a virtual machine is a software computer, created by a hypervisor, that you can launch in minutes and scale to anything. On Azure, the datacenter is yours, on demand.',
  },
]

const CAPTION_STYLE = {
  y: 1470,
  width: 960,
  font: FONT_UI,
  weight: 700,
  color: C.white,
  accent: '#ffffff',
  highlight: C.violet,
}

// Absolute time at which a spoken word starts (first or nth occurrence)
function wordAt(result, word, nth = 0) {
  let seen = 0
  const needle = word.toLowerCase().replace(/[^a-z0-9]/g, '')
  for (const c of result.slice(1)) {
    const words = c.text.trim().split(/\s+/)
    for (let i = 0; i < words.length; i++) {
      if (words[i].toLowerCase().replace(/[^a-z0-9]/g, '') === needle) {
        if (seen === nth) return round(c.start + c.times[i])
        seen++
      }
    }
  }
  return null
}

// ── Helpers ────────────────────────────────────────────────────────────────
function header(num, total, eyebrow, title, start, dur) {
  const step = `${String(num).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  return [
    layer('Box', start, {
      id: id('pill'),
      x: 540,
      y: 232,
      width: 520,
      height: 56,
      radius: 28,
      fill: C.glass,
      shadow: false,
      screen: true,
      effect: 'Fade',
      exit: 'Fade',
      duration: dur,
    }),
    layer('Text', start, {
      id: id('eyebrow'),
      text: `${eyebrow}  ·  ${step}`,
      x: 540,
      y: 233,
      width: 500,
      size: 21,
      weight: 700,
      font: FONT_UI,
      tracking: 2,
      color: C.sky,
      align: 'center',
      screen: true,
      effect: 'Fade',
      exit: 'Fade',
      duration: dur,
    }),
    layer('Text', start + 0.08, {
      id: id('title'),
      text: title,
      x: 540,
      y: 338,
      width: 980,
      size: 66,
      weight: 800,
      font: FONT_DISPLAY,
      gradient: true,
      color: C.ice,
      endColor: C.pale,
      align: 'center',
      screen: true,
      effect: 'Rise',
      exit: 'Defocus',
      duration: round(dur - 0.08),
    }),
  ]
}

function progressBar(start, totalSec) {
  const x0 = 90,
    x1 = 990,
    w = x1 - x0
  return [
    layer('Box', start, {
      id: id('pbg'),
      x: 540,
      y: 1856,
      width: w,
      height: 10,
      radius: 5,
      fill: 'rgba(255,255,255,0.1)',
      screen: true,
      duration: totalSec,
    }),
    layer('Box', start, {
      id: id('pfg'),
      x: x0,
      y: 1856,
      width: 2,
      height: 10,
      radius: 5,
      fill: GRAD_BAR,
      screen: true,
      duration: totalSec,
      ease: 'Linear',
      keys: [
        { t: 0, x: x0, width: 2, ease: 'Linear' },
        { t: totalSec, x: x1, width: w, ease: 'Linear' },
      ],
    }),
    layer('Box', start, {
      id: id('pdot'),
      x: x0,
      y: 1856,
      width: 16,
      height: 16,
      radius: 8,
      fill: C.red,
      shadow: true,
      screen: true,
      duration: totalSec,
      ease: 'Linear',
      keys: [
        { t: 0, x: x0 + 1, ease: 'Linear' },
        { t: totalSec, x: x1, ease: 'Linear' },
      ],
    }),
  ]
}

function iconBadge(icon, x, y, width, fill, color = '#ffffff', extra = {}) {
  return layer('Icon', 0, {
    id: id('ico'),
    icon,
    x,
    y,
    width,
    fill,
    color,
    radius: 500,
    shadow: true,
    effect: 'Pop',
    exit: 'Shrink',
    duration: 4,
    ...extra,
  })
}

function chip(text, x, y, size, fill, color, extra = {}) {
  return layer('Bubble', 0, {
    id: id('chip'),
    text,
    x,
    y,
    size,
    align: 'center',
    fill,
    color,
    pad: 20,
    radius: 40,
    shadow: true,
    effect: 'Pop',
    exit: 'Fade',
    duration: 4,
    ...extra,
  })
}

function text(str, x, y, size, color, extra = {}) {
  return layer('Text', 0, {
    id: id('txt'),
    text: str,
    x,
    y,
    width: 900,
    size,
    weight: 700,
    font: FONT_UI,
    color,
    align: 'center',
    effect: 'Rise',
    exit: 'Defocus',
    duration: 4,
    ...extra,
  })
}

function box(x, y, w, h, fill, extra = {}) {
  return layer('Box', 0, {
    id: id('box'),
    x,
    y,
    width: w,
    height: h,
    radius: 36,
    fill,
    shadow: true,
    effect: 'Rise',
    exit: 'Defocus',
    duration: 4,
    ...extra,
  })
}

function camera(start, dur, keys) {
  return layer('Camera', start, {
    id: id('cam'),
    duration: dur,
    keys: keys.map((k) => ({
      angle: 0,
      opacity: 1,
      blur: 0,
      scale: 1,
      x: 540,
      y: 960,
      ...k,
    })),
  })
}

// ── Build ──────────────────────────────────────────────────────────────────
export default async function build() {
  const layers = []
  let t = 0
  const lead = 0.35,
    tail = 0.65

  // 1. Narration first — every visual is timed to real spoken words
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
          style: CAPTION_STYLE,
        })
        break
      } catch (err) {
        if (attempt === 4) throw err
        console.warn(`[VM ${i + 1}] Edge TTS retry ${attempt}/3: ${err.message.split('\n')[0]}`)
        await new Promise((r) => setTimeout(r, 1500 * attempt))
      }
    }
    const voiceDur = result[0].duration
    const beatDur = round(lead + voiceDur + tail)
    spoken.push({ ch, index: i, start: round(t), dur: beatDur, voiceDur, result })
    console.log(
      `[VM ${String(i + 1).padStart(2, '0')}] ${ch.key.padEnd(10)} start=${t.toFixed(2)}s voice=${voiceDur.toFixed(2)}s beat=${beatDur.toFixed(2)}s`,
    )
    t = round(t + beatDur)
  }
  const totalSeconds = round(t + 0.6)
  console.log(`[VM TOTAL] speech ${totalSeconds.toFixed(2)}s + 5s Flow ending`)

  // 2. Ambient stage spanning the whole film
  layers.push(
    layer('Vector', 0, {
      id: id('bg'),
      art: ART('vm-bg.svg'),
      x: 540,
      y: 960,
      width: 1080,
      effect: 'None',
      exit: 'None',
      duration: totalSeconds + 4,
    }),
    layer('Vector', 0, {
      id: id('ring-ambient'),
      art: SHARED('nova-ring.svg'),
      x: 540,
      y: 920,
      width: 1240,
      opacity: 0.1,
      loop: 'Spin',
      period: 60,
      effect: 'None',
      exit: 'None',
      duration: totalSeconds + 4,
    }),
    layer('Vector', 0, {
      id: id('ring-ambient-2'),
      art: SHARED('nova-ring.svg'),
      x: 540,
      y: 920,
      width: 980,
      opacity: 0.07,
      loop: 'Spin',
      period: 44,
      effect: 'None',
      exit: 'None',
      duration: totalSeconds + 4,
    }),
  )

  const total = CHAPTERS.length
  for (const s of spoken) {
    const { ch, index, start, dur, voiceDur, result } = s
    const num = index + 1
    const end = start + dur
    const fx = (name, rel, gain = 0.17) => {
      if (rel >= 0 && rel < dur - 0.1) layers.push(sound(name, round(start + rel), gain))
    }
    const at = (word, nth = 0, fallback = 0.5) => {
      const w = wordAt(result, word, nth)
      return w == null ? round(start + dur * fallback) : w
    }
    const rel = (abs) => round(abs - start)
    if (index > 0) layers.push(...header(num, total, ch.eyebrow, ch.title, start, dur))

    // ── 1. HOOK ──────────────────────────────────────────────────────────
    if (ch.key === 'hook') {
      const wVm = at('virtual', 1) // "what exactly is a virtual machine"
      layers.push(
        layer('Glow', start, {
          id: id('glow'),
          color: C.royal,
          opacity: 0.5,
          duration: round(dur * 0.5),
          effect: 'Fade',
          exit: 'Fade',
        }),
        layer('Vector', start, {
          id: id('hook-ring'),
          art: SHARED('nova-ring.svg'),
          x: 540,
          y: 880,
          width: 820,
          opacity: 0.35,
          loop: 'Spin',
          period: 30,
          effect: 'Fade',
          exit: 'Defocus',
          duration: dur,
        }),
        chip('MICROSOFT AZURE · EXPLAINER', 540, 560, 24, C.glass, C.ice, {
          start: start + 0.1,
          duration: round(dur - 0.1),
          pad: 16,
          radius: 34,
          exit: 'Defocus',
        }),
        text('INTRODUCTION TO', 540, 676, 38, C.sky, {
          start: start + 0.3,
          duration: round(dur - 0.3),
          tracking: 12,
          weight: 700,
          exit: 'Defocus',
        }),
        text('VIRTUAL', 540, 812, 176, C.white, {
          start: start + 0.45,
          duration: round(dur - 0.45),
          font: FONT_ANTON,
          weight: 400,
          gradient: true,
          color: C.sky,
          endColor: C.lilac,
          exit: 'Defocus',
        }),
        text('MACHINES', 540, 982, 176, C.white, {
          start: start + 0.62,
          duration: round(dur - 0.62),
          font: FONT_ANTON,
          weight: 400,
          gradient: true,
          color: C.lilac,
          endColor: C.sky,
          exit: 'Defocus',
        }),
        chip('on Microsoft Azure', 540, 1112, 38, GRAD_PURPLE, C.white, {
          start: start + 1.3,
          duration: round(dur - 1.3),
          pad: 18,
          exit: 'Defocus',
        }),
        iconBadge('Server', 150, 640, 116, GRAD_CARD, C.white, {
          start: start + 1.0,
          duration: round(dur - 1.0),
          exit: 'Defocus',
          keys: [
            { t: 0, y: 640 },
            { t: dur, y: 616 },
          ],
        }),
        iconBadge('Cloud', 930, 700, 116, GRAD_PURPLE, C.white, {
          start: start + 1.15,
          duration: round(dur - 1.15),
          exit: 'Defocus',
          keys: [
            { t: 0, y: 700 },
            { t: dur, y: 676 },
          ],
        }),
        iconBadge('Layers', 160, 1200, 96, GRAD_PURPLE, C.white, {
          start: start + 1.3,
          duration: round(dur - 1.3),
          exit: 'Defocus',
          keys: [
            { t: 0, y: 1200 },
            { t: dur, y: 1222 },
          ],
        }),
        iconBadge('Network', 910, 1230, 96, GRAD_CARD, C.white, {
          start: start + 1.45,
          duration: round(dur - 1.45),
          exit: 'Defocus',
          keys: [
            { t: 0, y: 1230 },
            { t: dur, y: 1252 },
          ],
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 920, scale: 0.94 },
          { t: dur * 0.55, x: 540, y: 930, scale: 1.02 },
          { t: dur, x: 540, y: 940, scale: 1.06 },
        ]),
      )
      fx('sweep', 0.05, 0.16)
      fx('pop', 0.45, 0.16)
      fx('pop', 0.62, 0.14)
      fx('notify', 1.3, 0.14)
      fx('sweep', rel(wVm), 0.12)
    }

    // ── 2. THE PROBLEM ───────────────────────────────────────────────────
    if (ch.key === 'problem') {
      const wOs = at('operating'),
        wIdle = at('idle'),
        wWeeks = at('weeks')
      layers.push(
        layer('Vector', start + 0.1, {
          id: id('server'),
          art: ART('vm-server.svg'),
          x: 300,
          y: 930,
          width: 400,
          effect: 'Rise',
          exit: 'Defocus',
          duration: round(dur - 0.1),
          keys: [
            { t: 0, y: 950 },
            { t: dur, y: 910 },
          ],
        }),
        chip('1 OS · 1 app', 300, 640, 28, GRAD_CARD, C.white, {
          start: wOs,
          duration: round(end - wOs),
          pad: 14,
          radius: 30,
          exit: 'Defocus',
        }),
        iconBadge('Clock', 770, 700, 124, GRAD_PURPLE, C.white, {
          start: start + 0.4,
          duration: round(dur - 0.4),
          exit: 'Defocus',
        }),
        layer('Glow', round(wIdle - 0.1), {
          id: id('glow-red'),
          color: C.red,
          opacity: 0.2,
          duration: round(end - wIdle + 0.1),
          effect: 'Fade',
          exit: 'Fade',
        }),
        layer('Counter', wIdle, {
          id: id('util'),
          text: 'Utilised',
          x: 770,
          y: 880,
          from: 0,
          to: 12,
          suffix: '%',
          color: C.red,
          fill: C.panel,
          size: 68,
          width: 440,
          pad: 26,
          shadow: true,
          speed: 3,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(end - wIdle),
        }),
        chip('Weeks to buy new hardware', 770, 1040, 28, C.red, C.white, {
          start: wWeeks,
          duration: round(end - wWeeks),
          pad: 16,
          radius: 30,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 420, y: 900, scale: 1.1 },
          { t: rel(wIdle), x: 540, y: 900, scale: 1.0 },
          { t: dur, x: 580, y: 900, scale: 0.98 },
        ]),
      )
      fx('sweep', 0.1, 0.15)
      fx('pop', rel(wOs), 0.15)
      fx('stamp', rel(wIdle), 0.2)
      fx('notify', rel(wWeeks), 0.14)
    }

    // ── 3. THE IDEA ──────────────────────────────────────────────────────
    if (ch.key === 'idea') {
      const wSoft = at('software'),
        wSev = at('several'),
        wEach = at('each')
      const vms = [
        { x: 300, label: 'VM 1', os: 'Linux', fill: GRAD_PURPLE },
        { x: 540, label: 'VM 2', os: 'Windows', fill: GRAD_CARD },
        { x: 780, label: 'VM 3', os: 'Linux', fill: GRAD_PURPLE },
      ]
      layers.push(
        box(540, 940, 880, 640, GRAD_CARD, {
          start: start + 0.1,
          duration: round(dur - 0.1),
          keys: [
            { t: 0, width: 880, height: 300, y: 1100 },
            { t: 0.9, width: 880, height: 640, y: 940 },
          ],
        }),
        text('Physical server', 540, 1210, 30, C.ice, {
          start: start + 0.5,
          duration: round(dur - 0.5),
          weight: 600,
          exit: 'Fade',
        }),
        box(540, 1100, 800, 72, GRAD_PURPLE, {
          start: wSoft,
          duration: round(end - wSoft),
          effect: 'Slide',
          radius: 20,
        }),
        text('Hypervisor', 540, 1101, 34, C.white, {
          start: round(wSoft + 0.3),
          duration: round(end - wSoft - 0.3),
          effect: 'Fade',
          weight: 800,
          exit: 'Fade',
        }),
        ...vms.map((v, i) => [
          box(v.x, 800, 230, 300, v.fill, {
            start: wSev + i * 0.28,
            duration: round(end - wSev - i * 0.28),
            radius: 30,
            effect: 'Pop',
            keys: [
              { t: 0, y: 820 },
              { t: dur, y: 790 },
            ],
          }),
          iconBadge('Box', v.x, 745, 72, 'transparent', C.white, {
            start: round(wSev + i * 0.28 + 0.1),
            duration: round(end - wSev - i * 0.28 - 0.1),
            shadow: false,
            exit: 'Fade',
          }),
          text(v.label, v.x, 840, 34, C.white, {
            start: round(wSev + i * 0.28 + 0.15),
            duration: round(end - wSev - i * 0.28 - 0.15),
            width: 200,
            weight: 800,
            effect: 'Fade',
            exit: 'Fade',
          }),
          text(v.os, v.x, 888, 26, C.pale, {
            start: round(wSev + i * 0.28 + 0.2),
            duration: round(end - wSev - i * 0.28 - 0.2),
            width: 200,
            weight: 600,
            effect: 'Fade',
            exit: 'Fade',
          }),
        ]),
        chip('Each one is a virtual machine', 540, 1340, 30, C.glass, C.ice, {
          start: wEach,
          duration: round(end - wEach),
          pad: 16,
          radius: 30,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 980, scale: 0.96 },
          { t: dur, x: 540, y: 960, scale: 1.04 },
        ]),
      )
      fx('sweep', 0.1, 0.15)
      fx('sweep', rel(wSoft), 0.14)
      vms.forEach((_, i) => fx('pop', rel(wSev) + i * 0.28, 0.16))
      fx('notify', rel(wEach), 0.12)
    }

    // ── 4. HYPERVISOR ────────────────────────────────────────────────────
    if (ch.key === 'hypervisor') {
      const wIsolated = at('isolated')
      layers.push(
        layer('Router', start + 0.2, {
          id: id('router'),
          text: 'CPU time\nMemory\nStorage',
          icon: 'Layers',
          color: C.royal,
          width: 880,
          y: 900,
          speed: 0.55,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(dur - 0.2),
        }),
        layer('Focus', wIsolated, {
          id: id('focus'),
          width: 1080,
          height: 900,
          y: 900,
          blur: 12,
          radius: 60,
          effect: 'Fade',
          exit: 'Fade',
          duration: round(end - wIsolated),
        }),
        iconBadge('Lock', 540, 860, 160, GRAD_PURPLE, C.white, {
          start: round(wIsolated + 0.05),
          duration: round(end - wIsolated - 0.05),
          exit: 'Shrink',
        }),
        chip('Every VM stays isolated', 540, 1030, 34, C.panel, C.white, {
          start: round(wIsolated + 0.3),
          duration: round(end - wIsolated - 0.3),
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 900, scale: 0.97 },
          { t: rel(wIsolated), x: 540, y: 900, scale: 1.03 },
          { t: dur, x: 540, y: 900, scale: 1.0 },
        ]),
      )
      fx('sweep', 0.15, 0.15)
      fx('pop', 1.0, 0.12)
      fx('pop', 2.33, 0.12)
      fx('lock', rel(wIsolated), 0.22)
    }

    // ── 5. INSIDE A VM ───────────────────────────────────────────────────
    if (ch.key === 'inside') {
      const specs = [
        { w: 'CPU', icon: 'Bolt', label: '2 vCPU', fill: GRAD_CARD },
        { w: 'memory', icon: 'Layers', label: '8 GiB RAM', fill: GRAD_PURPLE },
        { w: 'disks', icon: 'Database', label: '128 GiB disk', fill: GRAD_PURPLE },
        { w: 'network', icon: 'Network', label: 'Virtual NIC', fill: GRAD_CARD },
      ]
      layers.push(
        layer('Card3D', start + 0.2, {
          id: id('card'),
          face: 'Pass',
          text: 'Azure VM\nUbuntu 24.04 LTS\nStandard_D2s_v5',
          color: C.royal,
          width: 560,
          x: 540,
          y: 760,
          yaw: 16,
          pitch: -9,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(dur - 0.2),
          keys: [
            { t: 0, yaw: 16, pitch: -9, x: 540, y: 760 },
            { t: dur, yaw: -12, pitch: -5, x: 540, y: 740 },
          ],
        }),
        ...specs.map((sp, i) => {
          const x = i % 2 ? 780 : 300,
            y = i < 2 ? 1060 : 1210,
            st = at(sp.w)
          return [
            box(x, y, 440, 136, C.glass, {
              start: st,
              duration: round(end - st),
              radius: 36,
              effect: 'Pop',
              shadow: false,
            }),
            iconBadge(sp.icon, x - 150, y, 84, sp.fill, C.white, {
              start: round(st + 0.05),
              duration: round(end - st - 0.05),
              shadow: false,
              exit: 'Fade',
            }),
            text(sp.label, x + 40, y + 2, 30, C.white, {
              start: round(st + 0.1),
              duration: round(end - st - 0.1),
              width: 300,
              align: 'left',
              weight: 700,
              effect: 'Fade',
              exit: 'Fade',
            }),
          ]
        }),
        chip('Windows or Linux', 540, 1340, 28, C.violet, C.white, {
          start: at('linux'),
          duration: round(end - at('linux')),
          pad: 14,
          radius: 30,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 820, scale: 1.04 },
          { t: dur, x: 540, y: 940, scale: 0.98 },
        ]),
      )
      fx('sweep', 0.2, 0.15)
      specs.forEach((sp) => fx('pop', rel(at(sp.w)), 0.15))
      fx('notify', rel(at('linux')), 0.12)
    }

    // ── 6. THE CLOUD ─────────────────────────────────────────────────────
    if (ch.key === 'cloud') {
      const wCloud = at('cloud'),
        wAzure = at('azure'),
        wDc = at('datacenters'),
        wDemand = at('demand')
      layers.push(
        layer('Vector', start + 0.2, {
          id: id('globe'),
          art: ART('vm-globe.svg'),
          x: 540,
          y: 720,
          width: 500,
          loop: 'Breathe',
          amount: 4,
          period: 3.6,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(dur - 0.2),
        }),
        chip('Regions worldwide', 540, 970, 28, C.glass, C.ice, {
          start: wCloud,
          duration: round(end - wCloud),
          pad: 14,
          radius: 30,
          exit: 'Fade',
        }),
        text('Azure Virtual Machines', 540, 1060, 42, C.white, {
          start: wAzure,
          duration: round(end - wAzure),
          weight: 800,
          font: FONT_DISPLAY,
          exit: 'Defocus',
        }),
        ...[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 250 + (i % 3) * 290,
            y = 1260 + Math.floor(i / 3) * 104,
            st = wDc + i * 0.12
          return [
            box(x, y, 220, 84, i % 2 ? GRAD_CARD : GRAD_PURPLE, {
              start: st,
              duration: round(end - st),
              radius: 26,
              effect: 'Pop',
              shadow: false,
            }),
            iconBadge('Server', x - 62, y, 52, 'transparent', C.white, {
              start: round(st + 0.05),
              duration: round(end - st - 0.05),
              shadow: false,
              exit: 'Fade',
            }),
            text('VM', x + 28, y + 1, 30, C.white, {
              start: round(st + 0.08),
              duration: round(end - st - 0.08),
              width: 120,
              align: 'left',
              weight: 800,
              effect: 'Fade',
              exit: 'Fade',
            }),
          ]
        }),
        chip('Create VMs on demand', 540, 1156, 28, GRAD_BAR, C.white, {
          start: wDemand,
          duration: round(end - wDemand),
          pad: 16,
          radius: 30,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 820, scale: 0.94 },
          { t: dur, x: 540, y: 960, scale: 1.02 },
        ]),
      )
      fx('sweep', 0.2, 0.15)
      fx('pop', 0.2, 0.14)
      fx('notify', rel(wAzure), 0.13)
      fx('rush', rel(wDc), 0.13)
      fx('stamp', rel(wDemand), 0.16)
    }

    // ── 7. IAAS ──────────────────────────────────────────────────────────
    if (ch.key === 'iaas') {
      const wVm = at('virtual'),
        wSt = at('storage'),
        wNet = at('networking')
      const cards = [
        { y: 950, icon: 'Server', label: 'Virtual machines · compute', at: wVm, fill: GRAD_CARD },
        { y: 1110, icon: 'Database', label: 'Storage · disks and files', at: wSt, fill: GRAD_PURPLE },
        { y: 1270, icon: 'Network', label: 'Networking · VNets and load balancers', at: wNet, fill: GRAD_CARD },
      ]
      layers.push(
        text('IaaS', 540, 620, 200, C.white, {
          start: start + 0.2,
          duration: round(dur - 0.2),
          font: FONT_ANTON,
          weight: 400,
          gradient: true,
          color: C.sky,
          endColor: C.lilac,
          exit: 'Defocus',
        }),
        text('Infrastructure as a Service', 540, 760, 40, C.ice, {
          start: start + 0.45,
          duration: round(dur - 0.45),
          weight: 600,
          font: FONT_DISPLAY,
          exit: 'Defocus',
        }),
        ...cards.map((c) => [
          box(540, c.y, 900, 136, c.fill, {
            start: c.at,
            duration: round(end - c.at),
            radius: 40,
            effect: 'Slide',
          }),
          iconBadge(c.icon, 180, c.y, 86, 'transparent', C.white, {
            start: round(c.at + 0.25),
            duration: round(end - c.at - 0.25),
            shadow: false,
            exit: 'Fade',
          }),
          text(c.label, 600, c.y + 1, 31, C.white, {
            start: round(c.at + 0.3),
            duration: round(end - c.at - 0.3),
            width: 640,
            align: 'left',
            weight: 700,
            effect: 'Fade',
            exit: 'Fade',
          }),
        ]),
        camera(start, dur, [
          { t: 0, x: 540, y: 880, scale: 1.0 },
          { t: dur, x: 540, y: 960, scale: 1.0 },
        ]),
      )
      fx('sweep', 0.2, 0.15)
      cards.forEach((c) => fx('pop', rel(c.at), 0.15))
    }

    // ── 8. SIZES ─────────────────────────────────────────────────────────
    if (ch.key === 'sizes') {
      const rows = [
        { name: 'B2s · burstable', vcpu: 2, at: at('burstable'), fill: GRAD_PURPLE },
        { name: 'D4s_v5 · general purpose', vcpu: 4, at: at('general'), fill: GRAD_BAR },
        { name: 'F16s · compute optimized', vcpu: 16, at: at('compute'), fill: GRAD_BAR },
        { name: 'E8s_v5 · memory optimized', vcpu: 8, at: at('memory'), fill: GRAD_BAR },
        { name: 'L8s · storage optimized', vcpu: 8, at: at('storage'), fill: GRAD_BAR },
        { name: 'NC4as · GPU optimized', vcpu: 4, at: at('gpu'), fill: GRAD_BAR },
      ]
      const x0 = 560,
        per = 19
      layers.push(
        ...rows.map((r, i) => {
          const y = 560 + i * 138,
            w = r.vcpu * per,
            st = r.at
          return [
            box(540, y, 920, 108, C.glass, {
              start: round(st - 0.15),
              duration: round(end - st + 0.15),
              radius: 30,
              effect: 'Pop',
              shadow: false,
            }),
            text(r.name, 310, y + 1, 27, C.white, {
              start: st,
              duration: round(end - st),
              width: 460,
              align: 'left',
              weight: 700,
              effect: 'Fade',
              exit: 'Fade',
            }),
            box(x0, y, 2, 22, r.fill, {
              start: st,
              duration: round(end - st),
              radius: 11,
              shadow: false,
              effect: 'None',
              exit: 'Fade',
              ease: 'Linear',
              keys: [
                { t: 0, width: 2, x: x0, ease: 'Linear' },
                { t: 0.7, width: w, x: x0 + w / 2, ease: 'Linear' },
              ],
            }),
            text(`${r.vcpu} vCPU`, 950, y + 1, 26, C.pale, {
              start: round(st + 0.5),
              duration: round(end - st - 0.5),
              width: 180,
              align: 'right',
              weight: 700,
              effect: 'Fade',
              exit: 'Fade',
            }),
          ]
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 760, scale: 1.0 },
          { t: dur, x: 540, y: 940, scale: 1.0 },
        ]),
      )
      fx('sweep', 0.15, 0.15)
      rows.forEach((r) => fx('pop', rel(r.at), 0.13))
      fx('stamp', rel(at('jobs')), 0.16)
    }

    // ── 9. CREATE ────────────────────────────────────────────────────────
    if (ch.key === 'create') {
      const wPortal = at('portal'),
        wImage = at('image'),
        wSize = at('size'),
        wPorts = at('ports'),
        wMinutes = at('minutes', 1),
        wRunning = at('running')
      const steps = [
        { label: 'Image', at: wImage },
        { label: 'Size', at: wSize },
        { label: 'Network', at: wPorts },
        { label: 'Review + create', at: wMinutes },
      ]
      const rows = [
        { k: 'Image', v: 'Ubuntu 24.04 LTS', at: wImage },
        { k: 'Size', v: 'Standard_D2s_v5 · 2 vCPU', at: wSize },
        { k: 'Ports', v: '22 · 443', at: wPorts },
      ]
      const top = 560
      layers.push(
        box(540, 900, 940, 760, C.panel, {
          start: round(wPortal - 0.1),
          duration: round(end - wPortal + 0.1),
          radius: 40,
          fill: 'rgba(10,22,80,0.92)',
        }),
        box(540, top + 36, 940, 72, C.navy, {
          start: round(wPortal - 0.05),
          duration: round(end - wPortal + 0.05),
          radius: 40,
          shadow: false,
          effect: 'Fade',
          exit: 'Fade',
        }),
        text('Azure Portal  ·  Create a virtual machine', 540, top + 37, 26, C.ice, {
          start: wPortal,
          duration: round(end - wPortal),
          weight: 600,
          effect: 'Fade',
          exit: 'Fade',
        }),
        ...steps.map((st, i) => {
          const x = 214 + i * 220
          return [
            box(x, 690, 196, 54, C.glass, {
              start: round(wPortal + 0.2 + i * 0.08),
              duration: round(end - wPortal - 0.2 - i * 0.08),
              radius: 27,
              shadow: false,
              effect: 'Pop',
              exit: 'Fade',
            }),
            text(st.label, x, 691, 22, C.muted, {
              start: round(wPortal + 0.25 + i * 0.08),
              duration: round(end - wPortal - 0.25 - i * 0.08),
              width: 180,
              weight: 700,
              effect: 'Fade',
              exit: 'Fade',
            }),
            box(x, 690, 196, 54, GRAD_PURPLE, {
              start: st.at,
              duration: round(end - st.at),
              radius: 27,
              shadow: true,
              effect: 'Pop',
              exit: 'Fade',
            }),
            text(st.label, x, 691, 22, C.white, {
              start: round(st.at + 0.05),
              duration: round(end - st.at - 0.05),
              width: 180,
              weight: 800,
              effect: 'Fade',
              exit: 'Fade',
            }),
          ]
        }),
        ...rows.map((r, i) => {
          const y = 820 + i * 96
          return [
            box(540, y + 44, 840, 2, C.glass, {
              start: r.at,
              duration: round(end - r.at),
              radius: 1,
              shadow: false,
              effect: 'Fade',
              exit: 'Fade',
            }),
            text(r.k, 290, y, 26, C.muted, {
              start: r.at,
              duration: round(end - r.at),
              width: 240,
              align: 'left',
              weight: 600,
              effect: 'Fade',
              exit: 'Fade',
            }),
            text(r.v, 770, y, 28, C.white, {
              start: round(r.at + 0.15),
              duration: round(end - r.at - 0.15),
              width: 440,
              align: 'right',
              weight: 700,
              effect: 'Type',
              exit: 'Fade',
            }),
          ]
        }),
        chip('Review + create', 540, 1150, 30, GRAD_BAR, C.white, {
          start: wPorts + 0.4,
          duration: round(end - wPorts - 0.4),
          pad: 18,
          radius: 44,
          exit: 'Fade',
        }),
        layer('Pointer', round(wMinutes - 0.4), {
          id: id('ptr'),
          x: 540,
          y: 1150,
          color: C.violet,
          text: '',
          clickAt: 0.4,
          duration: 1.6,
          effect: 'Fade',
          exit: 'Fade',
        }),
        iconBadge('Check', 540, 1150, 118, GRAD_PURPLE, C.white, {
          start: round(wRunning - 0.1),
          duration: round(end - wRunning + 0.1),
          exit: 'Shrink',
        }),
        chip('Deployment succeeded · VM is running', 540, 1270, 28, C.glass, C.white, {
          start: wRunning,
          duration: round(end - wRunning),
          pad: 16,
          radius: 30,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 900, scale: 1.08 },
          { t: 1.2, x: 540, y: 900, scale: 1.0 },
          { t: dur, x: 540, y: 900, scale: 0.98 },
        ]),
      )
      fx('sweep', rel(wPortal), 0.15)
      fx('type', rel(wImage), 0.14)
      fx('click', rel(wSize), 0.18)
      fx('click', rel(wPorts), 0.18)
      fx('click', rel(wMinutes), 0.2)
      fx('notify', rel(wRunning), 0.16)
    }

    // ── 10. NETWORK ──────────────────────────────────────────────────────
    if (ch.key === 'network') {
      const wVnet = at('virtual'),
        wNsg = at('security'),
        wPorts = at('ports'),
        wPrivate = at('private'),
        wPublic = at('public')
      layers.push(
        layer('Vector', start + 0.2, {
          id: id('vnet-ring'),
          art: SHARED('nova-ring.svg'),
          x: 540,
          y: 920,
          width: 860,
          opacity: 0.45,
          loop: 'Spin',
          period: 26,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(dur - 0.2),
        }),
        text('Virtual network', 540, 486, 28, C.sky, {
          start: wVnet,
          duration: round(end - wVnet),
          weight: 700,
          tracking: 2,
          effect: 'Fade',
          exit: 'Fade',
        }),
        box(540, 920, 300, 220, GRAD_CARD, {
          start: start + 0.35,
          duration: round(dur - 0.35),
          radius: 36,
        }),
        iconBadge('Server', 540, 880, 96, 'transparent', C.white, {
          start: round(start + 0.5),
          duration: round(dur - 0.5),
          shadow: false,
          exit: 'Fade',
        }),
        text('VM', 540, 972, 32, C.white, {
          start: round(start + 0.55),
          duration: round(dur - 0.55),
          width: 200,
          weight: 800,
          effect: 'Fade',
          exit: 'Fade',
        }),
        // NSG shield (purple) on the ring
        iconBadge('Shield', 860, 600, 132, GRAD_PURPLE, C.white, {
          start: wNsg,
          duration: round(end - wNsg),
          exit: 'Shrink',
        }),
        text('NSG firewall', 860, 690, 24, C.pale, {
          start: round(wNsg + 0.1),
          duration: round(end - wNsg - 0.1),
          width: 260,
          weight: 700,
          effect: 'Fade',
          exit: 'Fade',
        }),
        // Allowed / blocked ports
        iconBadge('Check', 220, 600, 86, GRAD_CARD, C.white, {
          start: wPorts,
          duration: round(end - wPorts),
          exit: 'Shrink',
        }),
        text('Allowed · 443', 220, 668, 22, C.ice, {
          start: round(wPorts + 0.1),
          duration: round(end - wPorts - 0.1),
          width: 240,
          weight: 700,
          effect: 'Fade',
          exit: 'Fade',
        }),
        iconBadge('Lock', 220, 1240, 86, C.red, C.white, {
          start: round(wPorts + 0.25),
          duration: round(end - wPorts - 0.25),
          exit: 'Shrink',
        }),
        text('Blocked · 3389', 220, 1308, 22, C.red, {
          start: round(wPorts + 0.35),
          duration: round(end - wPorts - 0.35),
          width: 240,
          weight: 700,
          effect: 'Fade',
          exit: 'Fade',
        }),
        // Public IP globe
        iconBadge('Globe', 860, 1240, 110, GRAD_CARD, C.white, {
          start: wPublic,
          duration: round(end - wPublic),
          exit: 'Shrink',
        }),
        text('Public IP', 860, 1322, 24, C.ice, {
          start: round(wPublic + 0.1),
          duration: round(end - wPublic - 0.1),
          width: 240,
          weight: 700,
          effect: 'Fade',
          exit: 'Fade',
        }),
        chip('Private by default', 540, 1080, 28, C.violet, C.white, {
          start: wPrivate,
          duration: round(wPublic - wPrivate),
          pad: 14,
          radius: 30,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 900, scale: 0.96 },
          { t: rel(wPorts), x: 540, y: 900, scale: 1.04 },
          { t: rel(wPublic), x: 540, y: 930, scale: 1.0 },
          { t: dur, x: 540, y: 940, scale: 0.98 },
        ]),
      )
      fx('sweep', 0.2, 0.15)
      fx('lock', rel(wNsg), 0.2)
      fx('pop', rel(wPorts), 0.14)
      fx('lock', rel(wPorts) + 0.25, 0.16)
      fx('pop', rel(wPublic), 0.14)
    }

    // ── 11. SCALE ────────────────────────────────────────────────────────
    if (ch.key === 'scale') {
      const wMore = at('more', 1),
        wAuto = at('automatically'),
        wZones = at('zones'),
        wFails = at('fails'),
        wRunning = at('running')
      layers.push(
        layer('Storm', start + 0.15, {
          id: id('storm'),
          text: 'VM',
          count: 64,
          color: C.royal,
          width: 1080,
          y: 900,
          speed: 1.1,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(wZones - start + 0.35),
        }),
        layer('Focus', wAuto, {
          id: id('focus'),
          width: 1080,
          height: 1000,
          y: 900,
          blur: 14,
          radius: 60,
          effect: 'Fade',
          exit: 'Fade',
          duration: round(wZones - wAuto + 0.35),
        }),
        layer('Counter', wAuto, {
          id: id('counter'),
          text: 'Instances',
          x: 540,
          y: 760,
          from: 1,
          to: 1000,
          color: C.white,
          fill: C.panel,
          size: 80,
          width: 640,
          pad: 30,
          shadow: true,
          speed: 0.5,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(wZones - wAuto + 0.1),
        }),
        ...[0, 1, 2].map((i) => {
          const x = 200 + i * 340,
            st = wZones + i * 0.25
          return [
            box(x, 1050, 280, 320, GRAD_CARD, {
              start: st,
              duration: round(end - st),
              radius: 34,
              effect: 'Pop',
            }),
            iconBadge('Server', x, 990, 80, 'transparent', C.sky, {
              start: round(st + 0.1),
              duration: round(end - st - 0.1),
              shadow: false,
              exit: 'Fade',
            }),
            text(`Zone ${i + 1}`, x, 1090, 30, C.white, {
              start: round(st + 0.12),
              duration: round(end - st - 0.12),
              width: 240,
              weight: 800,
              effect: 'Fade',
              exit: 'Fade',
            }),
            ...(i === 1
              ? [
                  box(x, 1050, 280, 320, 'rgba(255,59,92,0.22)', {
                    start: wFails,
                    duration: round(end - wFails),
                    radius: 34,
                    shadow: false,
                    effect: 'Fade',
                    exit: 'Fade',
                  }),
                  text('✕', x, 1050, 96, C.red, {
                    start: wFails,
                    duration: round(end - wFails),
                    width: 240,
                    weight: 800,
                    effect: 'Pop',
                    exit: 'Fade',
                  }),
                ]
              : []),
          ]
        }),
        chip('✓  Your app keeps running', 540, 1250, 30, GRAD_PURPLE, C.white, {
          start: round(wRunning + 0.15),
          duration: round(end - wRunning - 0.15),
          pad: 16,
          radius: 34,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 900, scale: 1.0 },
          { t: rel(wZones), x: 540, y: 930, scale: 1.0 },
          { t: dur, x: 540, y: 980, scale: 1.04 },
        ]),
      )
      fx('rush', 0.15, 0.16)
      fx('sweep', rel(wMore), 0.13)
      fx('stamp', rel(wAuto), 0.18)
      ;[0, 1, 2].forEach((i) => fx('pop', rel(wZones) + i * 0.25, 0.15))
      fx('lock', rel(wFails), 0.2)
      fx('notify', rel(wRunning), 0.14)
    }

    // ── 12. COST ─────────────────────────────────────────────────────────
    if (ch.key === 'cost') {
      const wRunning = at('running'),
        wStop = at('stop'),
        wDealloc = at('deallocate'),
        wRes = at('reservations')
      const shrinkAt = round(wDealloc - 0.2)
      layers.push(
        text('Paying for compute', 540, 650, 36, C.white, {
          start: start + 0.3,
          duration: round(wDealloc - start - 0.3),
          weight: 700,
          exit: 'Fade',
        }),
        text('Deallocated · no compute charges', 540, 650, 36, C.pale, {
          start: round(wDealloc + 0.3),
          duration: round(end - wDealloc - 0.3),
          weight: 700,
          effect: 'Fade',
          exit: 'Fade',
        }),
        box(540, 780, 880, 60, C.navy, {
          start: start + 0.2,
          duration: round(dur - 0.2),
          radius: 30,
          shadow: false,
          exit: 'Fade',
        }),
        box(540, 780, 880, 60, GRAD_BAR, {
          start: start + 0.3,
          duration: round(dur - 0.3),
          radius: 30,
          shadow: true,
          exit: 'Fade',
          ease: 'Linear',
          keys: [
            { t: 0, width: 880, x: 540 },
            { t: round(shrinkAt - start - 0.3), width: 880, x: 540 },
            { t: round(shrinkAt - start + 0.6), width: 24, x: 540 },
          ],
        }),
        layer('Counter', round(wRunning - 0.2), {
          id: id('running'),
          text: 'VMs running',
          x: 540,
          y: 960,
          from: 0,
          to: 40,
          color: C.white,
          fill: C.glass,
          size: 66,
          width: 600,
          pad: 26,
          shadow: false,
          speed: 1.2,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(wStop - wRunning + 0.2),
        }),
        layer('Counter', wStop, {
          id: id('stopped'),
          text: 'VMs running',
          x: 540,
          y: 960,
          from: 40,
          to: 0,
          color: C.pale,
          fill: C.glass,
          size: 66,
          width: 600,
          pad: 26,
          shadow: false,
          speed: 0.6,
          effect: 'Pop',
          exit: 'Defocus',
          duration: round(end - wStop),
        }),
        text('−72%', 540, 1170, 150, C.white, {
          start: wRes,
          duration: round(end - wRes),
          font: FONT_ANTON,
          weight: 400,
          gradient: true,
          color: C.lilac,
          endColor: C.sky,
          effect: 'Rise',
          exit: 'Defocus',
        }),
        text('with Azure Reservations', 540, 1272, 30, C.ice, {
          start: round(wRes + 0.2),
          duration: round(end - wRes - 0.2),
          weight: 700,
          effect: 'Fade',
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 900, scale: 1.0 },
          { t: dur, x: 540, y: 960, scale: 1.02 },
        ]),
      )
      fx('sweep', 0.2, 0.15)
      fx('click', rel(wRunning), 0.16)
      fx('stamp', rel(wStop), 0.18)
      fx('stamp', rel(wRes), 0.18)
    }

    // ── 13. SUMMARY ──────────────────────────────────────────────────────
    if (ch.key === 'summary') {
      const wHyper = at('hypervisor'),
        wLaunch = at('minutes'),
        wYours = at('yours')
      const items = [
        { icon: 'Layers', label: 'Hypervisor', fill: GRAD_CARD },
        { icon: 'Server', label: 'Any OS', fill: GRAD_PURPLE },
        { icon: 'Chart', label: 'Scale to anything', fill: GRAD_PURPLE },
        { icon: 'Bolt', label: 'Pay per use', fill: GRAD_CARD },
      ]
      layers.push(
        ...items.map((it, i) => {
          const x = i % 2 ? 780 : 300,
            y = i < 2 ? 620 : 820,
            st = start + 0.3 + i * 0.22
          return [
            box(x, y, 440, 160, C.glass, {
              start: st,
              duration: round(end - st),
              radius: 40,
              effect: 'Pop',
              shadow: false,
            }),
            iconBadge(it.icon, x - 150, y, 96, it.fill, C.white, {
              start: round(st + 0.05),
              duration: round(end - st - 0.05),
              shadow: true,
              exit: 'Fade',
            }),
            text(it.label, x + 50, y + 1, 32, C.white, {
              start: round(st + 0.1),
              duration: round(end - st - 0.1),
              width: 320,
              align: 'left',
              weight: 700,
              effect: 'Fade',
              exit: 'Fade',
            }),
          ]
        }),
        text('The datacenter,', 540, 1060, 104, C.white, {
          start: wHyper,
          duration: round(end - wHyper),
          font: FONT_ANTON,
          weight: 400,
          gradient: true,
          color: C.sky,
          endColor: C.lilac,
          exit: 'Defocus',
        }),
        text('on demand.', 540, 1180, 104, C.white, {
          start: wLaunch,
          duration: round(end - wLaunch),
          font: FONT_ANTON,
          weight: 400,
          gradient: true,
          color: C.lilac,
          endColor: C.sky,
          exit: 'Defocus',
        }),
        chip('Virtual Machines · Microsoft Azure', 540, 1300, 28, C.violet, C.white, {
          start: wYours,
          duration: round(end - wYours),
          pad: 16,
          radius: 30,
          exit: 'Fade',
        }),
        camera(start, dur, [
          { t: 0, x: 540, y: 900, scale: 0.97 },
          { t: dur, x: 540, y: 960, scale: 1.03 },
        ]),
      )
      items.forEach((_, i) => fx('pop', 0.3 + i * 0.22, 0.14))
      fx('sweep', rel(wHyper), 0.13)
      fx('notify', rel(wLaunch), 0.13)
      fx('stamp', rel(wYours), 0.17)
    }

    // Narration audio + word-synced captions
    layers.push(...result)
  }

  // 3. Progress bar across the narrated film (ending is caption-free)
  layers.push(...progressBar(0, totalSeconds - 0.4))

  const project = {
    ...blank,
    name: 'Introduction to Virtual Machines · Microsoft Azure',
    assetScope: SCOPE,
    bg: C.bg,
    dots: false,
    seconds: totalSeconds,
    mix: { Voice: 1, Effects: 1, Media: 1, Bed: 0.22 },
    layers: layers.flat(2),
  }

  // 4. Ambient bed with automatic ducking, then the branded Flow ending
  const scored = withBackgroundMusic(project, ART('vm-ambient-bed.wav'), {
    max: 0.22,
    scope: SCOPE,
  })
  return withFlowEnding(scored, {
    text: 'Hasitha Sandakelum',
    size: 58,
    color: '#ffffff',
  })
}

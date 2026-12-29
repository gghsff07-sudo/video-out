// Introduction to Virtual Machines — on Microsoft Azure  ·  v2 "Inside the Machine"
// A creative rebuild: generated SVG illustrations, kinetic typography, drawn diagrams,
// cursor interaction, swipe/iris transitions, a hero VM tile carried across shots,
// and the Flow ending with the supplied portrait.
import fs from 'node:fs'
import {
  blank,
  layer,
  round,
  sound,
  narrate,
  atom,
  withBackgroundMusic,
  withFlowEnding,
} from '../studio/api.mjs'

const SCOPE = 'azure-vm-story'
const DIR = `private/${SCOPE}/`
fs.mkdirSync(DIR, { recursive: true })

// ── Palette (blue 80 · purple 15 · red 5) ─────────────────────────────────
const C = {
  bg: '#050a2a', deep: '#071245', navy: '#0b1a5c', panel: '#0a1650',
  royal: '#2f6bff', sky: '#5ea2ff', ice: '#b9d2ff', pale: '#c9b8ff',
  violet: '#7c3aed', lilac: '#a855f7', red: '#ff3b5c',
  white: '#f4f7ff', muted: '#9fb0e6', glass: 'rgba(255,255,255,0.07)',
}
const G = {
  brand: 'linear-gradient(110deg,#5ea2ff 0%,#2f6bff 48%,#a855f7 100%)',
  card: 'linear-gradient(160deg,#1e3fae 0%,#0c1d6e 100%)',
  purple: 'linear-gradient(160deg,#7c3aed 0%,#4c1d95 100%)',
  bar: 'linear-gradient(90deg,#3b82f6,#a855f7)',
  trail: 'linear-gradient(90deg,transparent,#b9d2ff)',
}
const UI = 'Inter', DIS = 'Montserrat', ANT = 'Anton'

// ── SVG toolkit ───────────────────────────────────────────────────────────
const DEFS = `<linearGradient id="brand" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5ea2ff"/><stop offset=".5" stop-color="#2f6bff"/><stop offset="1" stop-color="#a855f7"/></linearGradient>
<linearGradient id="deep" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1e3fae"/><stop offset="1" stop-color="#0a1a5c"/></linearGradient>
<linearGradient id="purple" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a855f7"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#b9d2ff" stop-opacity=".75"/><stop offset=".5" stop-color="#2f6bff" stop-opacity=".55"/><stop offset="1" stop-color="#7c3aed" stop-opacity=".6"/></linearGradient>
<filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>`
const rect = (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`
const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`
const ell = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`
const line = (x1, y1, x2, y2, stroke, w, more = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${more}/>`
const poly = (pts, fill, more = '') => `<polygon points="${pts}" fill="${fill}" ${more}/>`
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const diamond = (cx, cy, hw, hh, fill, more = '') => poly(`${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`, fill, more)
const GLOBE = () => {
  const rg = `<radialGradient id="s" cx=".36" cy=".3" r=".8"><stop stop-color="#9cc2ff"/><stop offset=".5" stop-color="#2f6bff"/><stop offset="1" stop-color="#0a1a5c"/></radialGradient><radialGradient id="h" cx=".5" cy=".5" r=".5"><stop stop-color="#a855f7" stop-opacity=".55"/><stop offset="1" stop-color="#a855f7" stop-opacity="0"/></radialGradient>`
  return rg + dot(200, 200, 196, 'url(#h)') + dot(200, 200, 172, 'url(#s)', 'stroke="#b9d2ff" stroke-opacity=".55" stroke-width="2"') +
    `<g fill="none" stroke="#d6e4ff" stroke-opacity=".26" stroke-width="1.4"><ellipse cx="200" cy="200" rx="172" ry="52"/><ellipse cx="200" cy="200" rx="172" ry="108"/><ellipse cx="200" cy="200" rx="52" ry="172"/><ellipse cx="200" cy="200" rx="108" ry="172"/><path d="M28 200H372 M52 128H348 M52 272H348"/></g>` +
    dot(128, 148, 14, 'none', 'stroke="#c9b8ff" stroke-opacity=".55" stroke-width="2"') + dot(128, 148, 6, '#c9b8ff') +
    dot(268, 124, 14, 'none', 'stroke="#9cc2ff" stroke-opacity=".55" stroke-width="2"') + dot(268, 124, 6, '#9cc2ff') +
    dot(236, 258, 6, '#c9b8ff') + dot(150, 262, 6, '#9cc2ff')
}
const A = {
  tile: [200, 200, () => rect(8, 8, 184, 184, 46, '#5ea2ff', 'opacity=".5" filter="url(#glow)"') + rect(8, 8, 184, 184, 46, 'url(#brand)') + rect(8, 8, 184, 184, 46, 'none', 'stroke="#ffffff" stroke-opacity=".38" stroke-width="3"') + rect(46, 56, 108, 82, 16, '#071245', 'fill-opacity=".62"') + dot(62, 74, 4, '#b9d2ff') + dot(76, 74, 4, '#b9d2ff') + dot(90, 74, 4, '#b9d2ff') + rect(60, 90, 72, 7, 3.5, '#ffffff', 'opacity=".92"') + rect(60, 104, 46, 7, 3.5, '#ffffff', 'opacity=".55"') + rect(84, 142, 32, 10, 5, '#ffffff', 'opacity=".9"') + rect(70, 156, 60, 8, 4, '#ffffff', 'opacity=".7"')],
  tower: [440, 920, () => rect(10, 10, 420, 900, 40, 'url(#deep)') + rect(10, 10, 420, 900, 40, 'none', 'stroke="#3b6cf5" stroke-width="3"') + seq(8, (i) => { const y = 40 + i * 106; return rect(36, y, 368, 84, 18, '#071245') + rect(56, y + 20, 150, 5, 2.5, '#223a9a') + rect(56, y + 36, 110, 5, 2.5, '#223a9a') + rect(56, y + 52, 130, 5, 2.5, '#223a9a') + dot(384, y + 42, 6, '#243b9a') })],
  slab: [900, 360, () => diamond(450, 186, 430, 160, '#5ea2ff', 'opacity=".35" filter="url(#glow)"') + diamond(450, 180, 430, 160, 'url(#deep)', 'stroke="#3b6cf5" stroke-width="3"') + [[450, 100], [450, 260], [290, 150], [610, 150], [290, 210], [610, 210]].map(([x, y]) => diamond(x, y, 56, 26, '#1e3fae', 'stroke="#5ea2ff" stroke-opacity=".6" stroke-width="2"')).join('') + diamond(450, 180, 92, 42, 'url(#brand)', 'stroke="#ffffff" stroke-opacity=".5" stroke-width="2"')],
  plane: [900, 360, () => diamond(450, 180, 430, 160, 'url(#glass)', 'opacity=".9" stroke="#c9b8ff" stroke-width="3"') + diamond(450, 180, 286, 106, 'none', 'stroke="#ffffff" stroke-opacity=".45" stroke-width="2"') + diamond(450, 180, 143, 53, 'none', 'stroke="#ffffff" stroke-opacity=".45" stroke-width="2"') + line(450, 20, 450, 340, '#ffffff', 2, 'stroke-opacity=".35"') + line(20, 180, 880, 180, '#ffffff', 2, 'stroke-opacity=".35"')],
  cloud: [760, 440, () => `<path d="M150 410 H620 A100 100 0 0 0 650 220 A140 140 0 0 0 410 160 A160 160 0 0 0 170 250 A95 95 0 0 0 150 410 Z" fill="url(#glass)" stroke="#ffffff" stroke-opacity=".35" stroke-width="3"/>`],
  shield: [220, 260, () => `<path d="M110 12 L204 52 V140 C204 200 166 238 110 250 C54 238 16 200 16 140 V52 Z" fill="url(#purple)" stroke="#c9b8ff" stroke-width="3"/><path d="M110 44 L172 72 V138 C172 182 146 210 110 220 C74 210 48 182 48 138 V72 Z" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="2"/>`],
  grid: [1080, 1500, () => seq(29, (i) => { const k = i - 14; return line(540 + k * 16, 0, 540 + k * 230, 1500, '#5ea2ff', 2, 'stroke-opacity=".14"') }) + seq(16, (k) => { const y = 1500 * Math.pow((k + 1) / 16, 2.4); return line(0, y, 1080, y, '#5ea2ff', 1 + k / 8, 'stroke-opacity=".14"') })],
  portal: [940, 820, () => rect(0, 0, 940, 820, 36, 'rgba(10,22,80,0.96)', 'stroke="#2b48b0" stroke-width="2"') + rect(0, 0, 940, 70, 36, '#0a1440') + rect(0, 36, 940, 34, 0, '#0a1440') + seq(4, (i) => rect(34 + (i % 2) * 22, 22 + Math.floor(i / 2) * 22, 14, 14, 3, '#5ea2ff')) + rect(300, 18, 340, 36, 18, '#13277a') + dot(902, 35, 16, '#5ea2ff') + rect(0, 70, 72, 750, 0, '#091236') + seq(5, (i) => rect(20, 106 + i * 70, 32, 32, 9, i === 0 ? '#2f6bff' : '#1a2d7a')) + seq(3, (i) => rect(110, 150 + i * 110, 130, 10, 5, '#5ea2ff', 'opacity=".7"') + rect(110, 172 + i * 110, 790, 56, 14, '#0e2266', 'stroke="#2b48b0" stroke-width="2"') + poly(`860,${194 + i * 110} 890,${194 + i * 110} 875,${210 + i * 110}`, '#5ea2ff')) + rect(110, 494, 130, 10, 5, '#5ea2ff', 'opacity=".7"') + rect(110, 516, 72, 36, 18, '#13277a') + dot(128, 534, 13, '#9fb0e6') + rect(110, 730, 320, 62, 31, 'url(#brand)')],
  zone: [300, 560, () => rect(4, 4, 292, 552, 36, 'rgba(255,255,255,0.04)', 'stroke="#5ea2ff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="16 12"') + rect(4, 4, 292, 64, 36, '#13277a') + rect(4, 40, 292, 28, 0, '#13277a')],
  coin: [140, 44, () => ell(70, 30, 66, 14, '#4c1d95') + ell(70, 20, 66, 14, 'url(#brand)') + ell(70, 20, 44, 8, '#c9b8ff', 'opacity=".45"')],
  tag: [320, 220, () => `<g transform="rotate(-16 160 110)">${rect(50, 60, 240, 100, 30, 'url(#brand)')}${dot(86, 110, 12, '#071245')}</g>`],
  vnet: [760, 620, () => rect(6, 6, 748, 608, 60, 'rgba(47,107,255,0.10)', 'stroke="#5ea2ff" stroke-opacity=".7" stroke-width="4" stroke-dasharray="20 14"')],
  guard: [200, 200, () => rect(6, 6, 188, 188, 48, 'rgba(168,85,247,0.22)', 'stroke="#c9b8ff" stroke-opacity=".85" stroke-width="3"')],
  globe: [400, 400, GLOBE],
  bg: [1080, 1920, () => `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#060f38"/><stop offset=".5" stop-color="#0b1a5c"/><stop offset="1" stop-color="#070d30"/></linearGradient><rect width="1080" height="1920" fill="url(#sky)"/><radialGradient id="b" cx=".2" cy=".22" r=".6"><stop stop-color="#2f6bff" stop-opacity=".34"/><stop offset="1" stop-color="#2f6bff" stop-opacity="0"/></radialGradient><radialGradient id="p" cx=".85" cy=".8" r=".6"><stop stop-color="#7c3aed" stop-opacity=".26"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient><rect width="1080" height="1920" fill="url(#b)"/><rect width="1080" height="1920" fill="url(#p)"/>`],
  'cube-blue': [220, 240, () => poly('110,10 210,64 110,118 10,64', '#5ea2ff') + poly('10,64 110,118 110,228 10,174', '#2f6bff') + poly('210,64 110,118 110,228 210,174', '#1e3fae')],
  'cube-purple': [220, 240, () => poly('110,10 210,64 110,118 10,64', '#c9b8ff') + poly('10,64 110,118 110,228 10,174', '#a855f7') + poly('210,64 110,118 110,228 210,174', '#6d28d9')],
  'cube-ice': [220, 240, () => poly('110,10 210,64 110,118 10,64', '#ffffff') + poly('10,64 110,118 110,228 10,174', '#b9d2ff') + poly('210,64 110,118 110,228 210,174', '#5ea2ff')],
}
for (const [name, [w, h, fn]] of Object.entries(A)) {
  const file = `${DIR}${name}.svg`
  if (!fs.existsSync(file)) fs.writeFileSync(file, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${DEFS}</defs>${fn()}</svg>`)
}
const art = (name) => `${DIR}${name}.svg`
const RING = 'assets/visuals/nova-ring.svg'

// ── Layer helpers ─────────────────────────────────────────────────────────
let seqN = 0
const id = (t) => `v2-${t}-${++seqN}`
const layers = []
function put(type, a, b, opts = {}) {
  const l = layer(type, round(a), { id: id(type.toLowerCase()), duration: Math.max(1 / 30, round(round(b) - round(a))), ...opts })
  layers.push(l)
  return l
}
// key helper: [t, x, y, scale, angle, opacity, blur, ease?]
const K = (...arr) => arr.map(([t, x, y, scale = 1, angle = 0, opacity = 1, blur = 0, ease]) => ({ t: round(t), x, y, scale, angle, opacity, blur, ...(ease ? { ease } : {}) }))
const vector = (name, a, b, x, y, w, opts = {}) => put('Vector', a, b, { text: name, art: art(name), x, y, width: w, effect: 'Pop', exit: 'Shrink', ...opts })
const txt = (str, a, b, x, y, size, color, opts = {}) => put('Text', a, b, { text: str, x, y, width: 940, size, weight: 700, font: UI, color, align: 'center', effect: 'Fade', exit: 'Fade', ...opts })
const display = (str, a, b, x, y, size, opts = {}) => txt(str, a, b, x, y, size, C.white, { font: ANT, weight: 400, width: 1080, effect: 'Rise', exit: 'Defocus', gradient: true, color: C.sky, endColor: C.pale, ...opts })
const pill = (str, a, b, x, y, size, fill, color, opts = {}) => txt(str, a, b, x, y, size, color, { width: Math.round(str.length * size * 0.56 + 36), pad: 18, radius: 40, fill, shadow: true, effect: 'Pop', exit: 'Fade', ...opts })
const badge = (icon, a, b, x, y, w, fill, color = '#ffffff', opts = {}) => put('Icon', a, b, { icon, x, y, width: w, fill, color, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', ...opts })
const box = (a, b, x, y, w, h, fill, opts = {}) => put('Box', a, b, { x, y, width: w, height: h, radius: 36, fill, shadow: true, effect: 'Rise', exit: 'Defocus', ...opts })
const circle = (a, b, x, y, d, fill, opts = {}) => box(a, b, x, y, d, d, fill, { radius: d / 2, ...opts })
const trail = (a, b, y, w, angle, from, to, T = 0.8) => box(a, b, 540, y, w, 5, G.trail, { radius: 3, shadow: false, effect: 'Fade', exit: 'Fade', angle, ease: 'Linear', keys: K([0, from, y, 1, angle, 1, 0, 'Linear'], [T, to, y, 1, angle, 1, 0, 'Linear']) })
const cam = (a, b, k) => put('Camera', a, b, { keys: k.map((q) => ({ angle: 0, opacity: 1, blur: 0, x: 540, y: 960, scale: 1, ...q })), effect: 'None', exit: 'None' })
const CK = (t, x, y, scale, blur = 0) => ({ t: round(t), x, y, scale, blur })
const fx = (name, t, gain = 0.17) => { if (t >= 0) layers.push(sound(name, round(t), gain)) }
const ringBurst = (a, b, x, y, w, dur = 0.7, opacity = 0.9) => put('Vector', a, b, { id: id('ring'), text: 'ring', art: RING, x, y, width: w, opacity, effect: 'None', exit: 'None', keys: K([0, x, y, 0.3, 0, 1], [dur, x, y, 1.5, 0, 0]) })
function swipe(t) {
  ;[C.violet, C.royal, C.ice].forEach((c, i) =>
    box(t - 0.42 + i * 0.067, t + 0.32 + i * 0.067, 540, 960, 2200, 1480, c, { radius: 380, shadow: false, effect: 'None', exit: 'None', angle: -19, ease: 'Linear', keys: K([0, 540, 3100, 1, -19, 1, 0, 'Linear'], [0.73, 540, -1200, 1, -19, 1, 0, 'Linear']) }))
  fx('sweep', t - 0.26, 0.22)
}

// ── Script (identical narration → cached, verified voice) ────────────────
const CHAPTERS = [
  { key: 'hook', script: "Every app you use and every website you visit probably runs on a virtual machine. So what exactly is a virtual machine, and how does Microsoft Azure let you create one in minutes?" },
  { key: 'problem', script: 'In the old days, one physical server ran one operating system and one application. Most of its power sat idle, and buying new hardware took weeks.' },
  { key: 'idea', script: 'The breakthrough was virtualization. Software carves one powerful physical machine into several independent computers, and each one is called a virtual machine.' },
  { key: 'hypervisor', script: 'The magic ingredient is the hypervisor. It sits between the hardware and the virtual machines, fairly sharing CPU time, memory and storage, while keeping every VM isolated.' },
  { key: 'inside', script: 'To the software running on it, a virtual machine feels completely real. It boots its own operating system, Windows or Linux, and sees its own virtual CPU, memory, disks and network card.' },
  { key: 'cloud', script: 'Instead of buying that physical machine, you can rent a slice of one in the cloud. That is what Azure Virtual Machines offer. Microsoft runs the hardware in its datacenters, and you create VMs on demand.' },
  { key: 'iaas', script: 'This model is called Infrastructure as a Service. Azure provides the computing building blocks, virtual machines, storage and networking, and you decide what to run on them.' },
  { key: 'sizes', script: 'Azure virtual machines come in many sizes. General purpose machines balance CPU and memory. Compute, memory, storage and GPU optimized sizes cover heavier workloads. And burstable B series machines are perfect for light, occasional jobs.' },
  { key: 'create', script: 'Creating one is simple. In the Azure portal, pick an image such as Ubuntu or Windows Server, choose a size, and open the right network ports. A few minutes later, your VM is running.' },
  { key: 'network', script: 'Each VM plugs into a virtual network. A network security group works like a firewall, deciding exactly which ports are open. You can keep a machine private, or attach a public IP address to reach it from the internet.' },
  { key: 'scale', script: 'Need more power? Add more VMs, or use Virtual Machine Scale Sets to grow automatically with demand. Spread them across availability zones, and your app keeps running even if one datacenter fails.' },
  { key: 'cost', script: 'You pay only while a machine is running, and compute charges stop the moment you deallocate it. For steady workloads, reservations cut the price even further.' },
  { key: 'summary', script: 'So a virtual machine is a software computer, created by a hypervisor, that you can launch in minutes and scale to anything. On Azure, the datacenter is yours, on demand.' },
]
const CAPTIONS = { y: 1470, width: 960, font: UI, weight: 700, color: C.white, accent: '#ffffff', highlight: C.violet }
function wordAt(result, word, nth = 0) {
  let seen = 0
  const needle = word.toLowerCase().replace(/[^a-z0-9]/g, '')
  for (const c of result.slice(1)) {
    const words = c.text.trim().split(/\s+/)
    for (let i = 0; i < words.length; i++)
      if (words[i].toLowerCase().replace(/[^a-z0-9]/g, '') === needle) { if (seen === nth) return round(c.start + c.times[i]); seen++ }
  }
  return null
}

// ── Build ─────────────────────────────────────────────────────────────────
export default async function build() {
  let t = 0
  const lead = 0.35, tail = 0.65, spoken = []
  for (let i = 0; i < CHAPTERS.length; i++) {
    const ch = CHAPTERS[i]
    const clipStart = round(t + lead)
    let result
    for (let attempt = 1; attempt <= 4; attempt++) {
      try { result = await narrate({ text: ch.script, start: clipStart, engine: 'edge', voice: 'en-US-AndrewNeural', rate: '+3%', group: 3, volume: 1, scope: SCOPE, style: CAPTIONS }); break }
      catch (err) { if (attempt === 4) throw err; await new Promise((r) => setTimeout(r, 1500 * attempt)) }
    }
    const voiceDur = result[0].duration, dur = round(lead + voiceDur + tail)
    spoken.push({ ch, i, start: round(t), dur, result })
    t = round(t + dur)
  }
  const total = round(t + 0.6)

  // ── Stage ──
  put('Vector', 0, total + 4, { id: 'stage', text: 'stage', art: art('bg'), x: 540, y: 960, width: 1080, effect: 'None', exit: 'None' })
  put('Vector', 0, total, { id: 'floor', text: 'floor', art: art('grid'), x: 540, y: 1250, width: 1080, opacity: 0.9, effect: 'None', exit: 'None', ease: 'Linear',
    keys: Array.from({ length: 48 }, (_, k) => ({ t: round((total - 0.1) * k / 47), x: 540, y: round(1250 + 70 * Math.sin((k / 47) * Math.PI * 12)), ease: 'Linear' })) })
  put('Vector', 0, total, { id: 'ring-a', text: 'ring', art: RING, x: 540, y: 900, width: 1300, opacity: 0.1, loop: 'Spin', period: 70, effect: 'None', exit: 'None' })
  put('Vector', 0, total, { id: 'ring-b', text: 'ring', art: RING, x: 540, y: 900, width: 940, opacity: 0.07, loop: 'Spin', period: 50, effect: 'None', exit: 'None' })
  spoken.forEach((s, i) => txt(`${String(i + 1).padStart(2, '0')} / ${String(spoken.length).padStart(2, '0')}`, s.start + 0.1, s.start + s.dur - 0.05, 150, 150, 20, C.muted, { width: 200, align: 'left', weight: 700, tracking: 2, screen: true, effect: 'Fade', exit: 'Fade' }))
  put('Box', 0, total - 0.4, { id: 'pbg', x: 540, y: 1856, width: 900, height: 10, radius: 5, fill: 'rgba(255,255,255,0.1)', screen: true, effect: 'None', exit: 'None' })
  put('Box', 0, total - 0.4, { id: 'pfg', x: 540, y: 1856, width: 900, height: 10, radius: 5, fill: G.bar, screen: true, effect: 'None', exit: 'None', ease: 'Linear', keys: [{ t: 0, x: 91, width: 2, ease: 'Linear' }, { t: round(total - 0.4), x: 540, width: 900, ease: 'Linear' }] })
  put('Box', 0, total - 0.4, { id: 'pdot', x: 540, y: 1856, width: 16, height: 16, radius: 8, fill: C.red, shadow: true, screen: true, effect: 'None', exit: 'None', ease: 'Linear', keys: [{ t: 0, x: 91, ease: 'Linear' }, { t: round(total - 0.4), x: 990, ease: 'Linear' }] })

  for (const s of spoken) {
    const { ch, start, dur, result } = s
    const end = start + dur
    const E = end - 0.05
    const at = (w, nth = 0, fb = 0.5) => { const v = wordAt(result, w, nth); return v == null ? round(start + dur * fb) : v }
    layers.push(...result)

    // ══ 01 HOOK ══
    if (ch.key === 'hook') {
      const wVm = at('virtual', 0), wWhat = at('what'), wMs = at('microsoft'), wMin = at('minutes')
      const icons = ['Mail', 'Bag', 'Chart', 'Photo', 'Search', 'Globe', 'Chat', 'File']
      icons.forEach((ic, i) => {
        const x = 150 + (i % 4) * 260 + (i > 3 ? 130 : 0), d = 0.1 + i * 0.1
        badge(ic, start + d, wVm - 0.05, x, 960, 116, i % 3 === 1 ? G.purple : G.card, C.white, { effect: 'None', exit: 'None', ease: 'Linear', shadow: false,
          keys: K([0, x, 1980, 0.7, 0, 0, 10, 'Linear'], [0.5, x, 1300, 1, 0, 1, 0], [2.3, x, 60, 1, 0, 1, 0, 'Linear'], [2.9, x, -500, 1.1, 0, 0, 8, 'Linear']) })
      })
      fx('rush', start + 0.15, 0.14)
      ringBurst(wVm - 0.05, wVm + 0.75, 540, 800, 900)
      vector('tile', wVm, E, 540, 800, 250, { effect: 'Zoom', exit: 'Defocus', keys: K([0, 540, 800, 1], [wWhat - wVm, 540, 790, 1.06], [wWhat + 0.5 - wVm, 540, 620, 0.9], [dur, 540, 610, 0.92]) })
      layers.push(atom('Spark', wVm + 0.2, { x: 700, y: 640, width: 70, duration: round(wWhat - wVm), effect: 'Pop', exit: 'Fade', keys: K([0, 700, 640, 0.6, 0], [0.6, 730, 600, 1.1, 40], [1.2, 740, 590, 0.9, 80]) }))
      fx('pop', wVm, 0.2); fx('sweep', wVm - 0.05, 0.14)
      display('VIRTUAL', wWhat, wMs + 0.25, 540, 1000, 150, { effect: 'None', exit: 'Shrink', keys: K([0, -420, 1000], [0.62, 590, 1000], [0.92, 540, 1000]) })
      display('MACHINE', wWhat + 0.16, wMs + 0.25, 540, 1185, 150, { color: C.pale, endColor: C.sky, effect: 'None', exit: 'Shrink', keys: K([0, 1500, 1185], [0.62, 490, 1185], [0.92, 540, 1185]) })
      fx('stamp', wWhat + 0.55, 0.18); fx('stamp', wWhat + 0.72, 0.16)
      put('Vector', wMs - 0.1, E, { id: id('cloud'), text: 'cloud', art: art('cloud'), x: 540, y: 1290, width: 720, opacity: 0.8, effect: 'Fade', exit: 'Fade', keys: K([0, 540, 1500, 1.1], [1.2, 540, 1290, 1]) })
      display('AZURE', wMs, E, 540, 1090, 170, { effect: 'Defocus', keys: K([0, 540, 1090, 1.25, 0, 0, 20], [0.5, 540, 1090, 1]) })
      fx('notify', wMs, 0.15)
      trail(wMin - 0.2, wMin + 0.9, 930, 420, -8, -300, 1380, 0.9)
      trail(wMin - 0.05, wMin + 1.0, 1290, 380, 6, 1380, -300, 0.9)
      fx('sweep', wMin - 0.1, 0.14)
      cam(start, end, [CK(0, 540, 900, 0.96), CK(dur, 540, 960, 1.05)])
    }

    // ══ 02 PROBLEM ══
    if (ch.key === 'problem') {
      swipe(start)
      const wOs = at('operating'), wApp = at('application'), wIdle = at('idle'), wWeeks = at('weeks')
      const TX = 330, TY = 940, TW = 380, s = TW / 440
      vector('tower', start, end, TX, TY, TW, { effect: 'None', exit: 'Defocus', keys: K([0, TX, 1900, 0.9], [0.75, TX, TY, 1], [dur, TX, TY - 10, 1]) })
      fx('sweep', start + 0.05, 0.14)
      const by = TY - 378 * s
      box(wApp - 0.1, end, TX, by, 318, 73, G.bar, { radius: 16, effect: 'Pop', keys: K([0, TX, by, 0.8], [0.4, TX, by, 1]) })
      pill('1 app', wApp, end, TX, by, 26, 'rgba(5,10,42,0.55)', C.white, { effect: 'Fade', pad: 10, radius: 24 })
      txt('one operating system', wOs, wApp + 0.25, TX, 500, 28, C.ice, { width: 420, effect: 'Rise', exit: 'Fade' })
      fx('pop', wApp, 0.16)
      const gx = 820, gy = 900
      put('Vector', wIdle - 0.05, end, { id: id('gauge'), text: 'gauge', art: RING, x: gx, y: gy, width: 260, opacity: 0.8, effect: 'Pop', exit: 'Shrink' })
      put('Counter', wIdle, end, { id: id('util'), text: '', x: gx, y: gy, from: 0, to: 12, suffix: '%', color: C.red, size: 72, width: 240, pad: 0, shadow: false, fill: 'transparent', weight: 800, font: DIS, speed: 3, effect: 'Fade', exit: 'Fade' })
      txt('used', wIdle + 0.1, end, gx, gy + 60, 22, C.muted, { width: 200, effect: 'Fade', exit: 'Fade' })
      put('Glow', wIdle - 0.1, end, { id: id('warn'), color: C.red, opacity: 0.22, effect: 'Fade', exit: 'Fade', keys: K([0, 540, 960, 1, 0, 0.1], [0.5, 540, 960, 1, 0, 0.28], [1.2, 540, 960, 1, 0, 0.16]) })
      fx('stamp', wIdle, 0.2)
      badge('Clock', wWeeks - 0.5, end, 640, 1200, 96, G.purple, C.white, { exit: 'Fade' })
      for (let i = 0; i < 7; i++) circle(wWeeks - 0.3 + i * 0.11, end, 720 + i * 52, 1200, 36, i < 5 ? G.card : C.red, { radius: 18, shadow: false, effect: 'Pop', exit: 'Fade' })
      txt('weeks to provision', wWeeks + 0.6, end, 876, 1262, 22, C.muted, { width: 300, effect: 'Fade', exit: 'Fade' })
      fx('notify', wWeeks + 0.5, 0.12)
      cam(start, end, [CK(0, 540, 860, 1.06), CK(at('idle') - start, 540, 960, 1.0), CK(dur, 560, 990, 0.98)])
    }

    // ══ 03 IDEA ══
    if (ch.key === 'idea') {
      const wVirt = at('virtualization'), wSoft = at('software'), wCarve = at('carves'), wSev = at('several'), wEach = at('each')
      const TX = 330, TY = 940, TW = 380, s = TW / 440, by = TY - 378 * s
      vector('tower', start, end, TX, TY, TW, { effect: 'None', exit: 'Defocus', keys: K([0, TX, TY, 1, 0, 1], [dur, TX, TY + 30, 0.94, 0, 0.7, 2]) })
      box(start, end, TX, by, 318, 73, G.bar, { radius: 16, effect: 'None', exit: 'Defocus', keys: K([0, TX, by, 1], [dur, TX, by + 30, 1, 0, 0.5]) })
      display('VIRTUALIZATION', wVirt, wSoft + 0.3, 540, 500, 86, { effect: 'Type', exit: 'Fade', width: 1040 })
      fx('type', wVirt, 0.1)
      ;[760, 980, 1200].forEach((y, i) => { trail(wCarve - 0.1 + i * 0.16, wCarve + 0.9 + i * 0.16, y, 520, 0, -320, 1000, 0.75); fx('sweep', wCarve - 0.1 + i * 0.16, 0.13) })
      const xs = [300, 540, 780]
      xs.forEach((x, i) => {
        const a = wSev + i * 0.22
        vector('tile', a, end, x, 760, 190, { effect: 'Pop', keys: K([0, TX, 900, 0.5, -8 * (i - 1)], [0.55, x, 760, 1, 0], [dur - (a - start), x, 745, 1.04, 0]) })
        fx('pop', a, 0.16)
      })
      xs.forEach((x, i) => pill(i === 1 ? 'Windows' : 'Linux', wSev + 0.5 + i * 0.22, end, x, 870, 22, 'rgba(5,10,42,0.6)', C.ice, { effect: 'Fade', pad: 10, radius: 24 }))
      txt('independent', wSev + 1.1, end, 540, 1150, 36, C.pale, { effect: 'Rise', exit: 'Fade', font: DIS, weight: 800 })
      pill('each one is a virtual machine', wEach, end, 540, 1290, 26, C.violet, C.white, { effect: 'Pop' })
      fx('notify', wEach, 0.13)
      cam(start, end, [CK(0, 540, 960, 1.0), CK(dur, 540, 900, 1.08)])
    }

    // ══ 04 HYPERVISOR ══
    if (ch.key === 'hypervisor') {
      const wHyp = at('hypervisor'), wVm = at('virtual'), wCpu = at('cpu'), wMem = at('memory'), wSto = at('storage'), wIso = at('isolated')
      vector('slab', start + 0.1, end, 540, 1180, 900, { effect: 'Rise', keys: K([0, 540, 1300, 0.8], [0.7, 540, 1180, 1], [dur, 540, 1170, 1]) })
      txt('HARDWARE', start + 0.5, end, 540, 1345, 26, C.ice, { effect: 'Fade', exit: 'Fade', tracking: 8, weight: 800 })
      fx('sweep', start + 0.1, 0.14)
      vector('plane', wHyp - 0.1, end, 540, 1000, 900, { effect: 'Slide', keys: K([0, 540, 1130, 1], [0.6, 540, 1000, 1], [dur - (wHyp - start) + 0.1, 540, 990, 1]) })
      pill('HYPERVISOR', wHyp + 0.2, end, 540, 1000, 24, C.violet, C.white, { effect: 'Pop', pad: 14, radius: 30, tracking: 3, width: 300 })
      fx('pop', wHyp, 0.18)
      const xs = [300, 540, 780]
      xs.forEach((x, i) => {
        const a = wVm + i * 0.14
        vector('tile', a, end, x, 760, 150, { effect: 'Pop', keys: K([0, x, 800, 0.6], [0.4, x, 760, 1], [1.6, x, 745, 1.02], [2.8, x, 760, 1], [4.2, x, 745, 1.02], [dur - (a - start), x, 760, 1]) })
      })
      ;[[wCpu, xs[0], 'CPU time'], [wMem, xs[1], 'Memory'], [wSto, xs[2], 'Storage']].forEach(([w, x, label]) => {
        circle(w - 0.45, w + 0.35, 540, 1180, 26, C.ice, { shadow: true, effect: 'None', exit: 'None', ease: 'Linear', keys: K([0, 540, 1180, 1, 0, 0, 0, 'Linear'], [0.2, 540, 1180, 1, 0, 1, 0, 'Linear'], [0.6, x, 840, 0.7, 0, 0, 0, 'Linear']) })
        ringBurst(w - 0.1, w + 0.7, x, 760, 160, 0.7, 0.9)
        pill(label, w, w + 1.5, x, 630, 22, C.panel, C.white, { effect: 'Pop', exit: 'Shrink', pad: 12, radius: 26 })
        fx('pop', w, 0.13)
      })
      xs.forEach((x, i) => vector('guard', wIso + i * 0.12, end, x, 760, 178, { effect: 'Pop', keys: K([0, x, 760, 0.7], [0.4, x, 760, 1]) }))
      fx('lock', wIso, 0.22)
      pill('every VM isolated', wIso + 0.3, end, 540, 1290, 26, C.glass, C.ice, { effect: 'Pop' })
      cam(start, end, [CK(0, 540, 1000, 1.0), CK(at('fairly') - start, 540, 960, 1.05), CK(dur, 540, 960, 1.0)])
    }

    // ══ 05 INSIDE ══
    if (ch.key === 'inside') {
      const wBoot = at('boots'), wWin = at('windows'), wLinux = at('linux'), wCpu = at('cpu'), wMem = at('memory'), wDisk = at('disks'), wNet = at('network')
      box(start - 0.3, start + 0.9, 540, 960, 1080, 1920, C.deep, { radius: 0, shadow: false, effect: 'Iris', exit: 'None' })
      fx('sweep', start - 0.25, 0.16)
      box(start + 0.15, end, 540, 880, 880, 560, '#050b2a', { radius: 40, effect: 'Rise', keys: K([0, 540, 1000, 0.8, 0, 0, 12], [0.6, 540, 880, 1]) })
      box(start + 0.15, end, 540, 632, 880, 64, C.navy, { radius: 40, shadow: false, effect: 'Rise', keys: K([0, 540, 752, 0.8], [0.6, 540, 632, 1]) })
      ;[0, 1, 2].forEach((i) => circle(start + 0.3, end, 220 + i * 34, 632, 16, C.sky, { shadow: false, effect: 'Fade', exit: 'Fade' }))
      txt('vm-01 · console', start + 0.4, end, 540, 633, 24, C.ice, { effect: 'Fade', exit: 'Fade', weight: 600 })
      txt('> _', start + 0.9, wBoot - 0.1, 540, 760, 28, C.ice, { width: 760, align: 'left', effect: 'Type', exit: 'Fade', weight: 500 })
      const bootLines = ['> boot vm-01', 'loading kernel 6.8 … ok', 'mounting virtual disk /dev/sda1 … ok', 'network eth0 up · 10.0.0.4', 'welcome to your virtual machine']
      bootLines.forEach((str, i) => txt(str, wBoot - 0.3 + i * 0.42, end, 540, 760 + i * 60, 28, i === 4 ? C.pale : C.ice, { width: 760, align: 'left', effect: 'Type', exit: 'Fade', weight: 500 }))
      box(wBoot + 0.1, wBoot + 2.6, 640, 1000, 16, 30, C.ice, { radius: 3, shadow: false, effect: 'None', exit: 'None', keys: K([0, 640, 1000, 1, 0, 1], [0.4, 640, 1000, 1, 0, 0], [0.8, 640, 1000, 1, 0, 1], [1.2, 640, 1000, 1, 0, 0], [1.6, 640, 1000, 1, 0, 1], [2.0, 640, 1000, 1, 0, 0], [2.4, 640, 1000, 1, 0, 1]) })
      fx('type', wBoot - 0.3, 0.12)
      const osEnd = wCpu - 0.15
      box(wWin - 0.1, osEnd, 320, 1260, 400, 120, G.card, { radius: 36, effect: 'None', keys: K([0, -300, 1260], [0.55, 320, 1260], [0.8, 320, 1260]) })
      box(wWin - 0.1, osEnd, 760, 1260, 400, 120, G.purple, { radius: 36, effect: 'None', keys: K([0, 1380, 1260], [0.55, 760, 1260], [0.8, 760, 1260]) })
      txt('Windows Server', wWin + 0.3, osEnd, 320, 1261, 30, C.white, { width: 380, effect: 'Fade', exit: 'Fade' })
      txt('Linux · Ubuntu', wWin + 0.3, osEnd, 760, 1261, 30, C.white, { width: 380, effect: 'Fade', exit: 'Fade' })
      fx('sweep', wWin - 0.1, 0.13)
      put('Control', wLinux - 0.8, wLinux + 0.6, { id: id('cursor'), text: 'pick', glyph: 'Arrow', width: 96, x: 760, y: 1420, color: C.white, effect: 'Fade', exit: 'Fade', keys: K([0, 900, 1500, 0.8], [0.6, 760, 1310, 1], [0.75, 760, 1310, 0.82], [0.95, 760, 1310, 1.06], [1.3, 760, 1310, 1]) })
      fx('click', wLinux - 0.05, 0.2)
      ringBurst(wLinux, wLinux + 0.6, 760, 1260, 460, 0.6)
      ;[[wCpu, 'vCPU'], [wMem, 'RAM'], [wDisk, 'Disk'], [wNet, 'NIC']].forEach(([w, label], i) => {
        const x = 150 + i * 260
        put('Card3D', w, end, { id: id('part'), face: 'Button', text: label, color: i % 2 ? C.violet : C.royal, width: 210, x: 540, y: 1260, yaw: i < 2 ? 28 : -28, pitch: -6, effect: 'Pop', exit: 'Shrink',
          keys: [{ t: 0, x: 540, y: 1260, yaw: i < 2 ? 28 : -28, pitch: -6 }, { t: 0.55, x, y: 1260, yaw: i < 2 ? -10 : 10, pitch: -4 }, { t: 1.0, x, y: 1260, yaw: 0, pitch: -2 }] })
        fx('pop', w, 0.14)
      })
      cam(start, end, [CK(0, 540, 960, 1.02), CK(dur, 540, 980, 1.0)])
    }

    // ══ 06 CLOUD ══
    if (ch.key === 'cloud') {
      const wRent = at('rent'), wCloud = at('cloud'), wAzure = at('azure'), wDemand = at('demand')
      const hall = [[540, 960, 400, 1], [170, 1000, 300, 0.8], [910, 1000, 300, 0.8], [40, 1040, 200, 0.55], [1040, 1040, 200, 0.55]]
      hall.forEach(([x, y, w, o], i) => vector('tower', start + 0.05 + i * 0.1, wAzure + 0.2, x, y, w, { effect: i ? 'Pop' : 'None', opacity: o, exit: 'None', keys: K([0, x, 1500, 0.7, 0, o], [0.6, x, y, 1, 0, o], [1.5, x, y - 12, 1, 0, o], [wAzure - start - 0.2, x, y, 1, 0, o], [wAzure - start + 0.2, x, y + 200, 0.6, 0, 0]) }))
      fx('rush', start + 0.1, 0.13)
      txt('a slice of a machine', wRent, wCloud, 540, 480, 36, C.ice, { effect: 'Rise', exit: 'Fade', font: DIS, weight: 800 })
      put('Vector', wCloud - 0.1, end, { id: id('cloud'), text: 'cloud', art: art('cloud'), x: 540, y: 540, width: 760, opacity: 0.95, effect: 'Pop', exit: 'None', keys: K([0, 540, -300, 1.1, 0, 0], [0.7, 540, 540, 1, 0, 1], [wAzure - wCloud + 0.1, 540, 540, 1], [wAzure - wCloud + 0.6, 540, 760, 0.5, 0, 0]) })
      fx('pop', wCloud, 0.18)
      put('Vector', wAzure - 0.2, end, { id: id('globe'), text: 'globe', art: art('globe'), x: 540, y: 860, width: 560, loop: 'Breathe', amount: 3, period: 3.8, effect: 'Pop', exit: 'Defocus', keys: K([0, 540, 1000, 0.3], [0.6, 540, 860, 1]) })
      txt('Azure Virtual Machines', wAzure, end, 540, 1200, 44, C.white, { effect: 'Defocus', exit: 'Fade', font: DIS, weight: 800, gradient: true, endColor: C.pale, color: C.ice })
      fx('notify', wAzure, 0.15)
      const regions = ['East US', 'West Europe', 'Southeast Asia', 'Central India', 'UK South', 'Japan East']
      regions.forEach((r, i) => {
        const d = wAzure + 0.5 + i * 0.12, L = round(E - d)
        const ks = Array.from({ length: 24 }, (_, j) => { const u = j / 23, a = (i * Math.PI) / 3 + u * 1.2; return { t: round(L * u), x: round(540 + 420 * Math.cos(a)), y: round(860 + 320 * Math.sin(a)), scale: 0.85 + 0.2 * (0.5 + 0.5 * Math.sin(a)), ease: 'Linear' } })
        pill(r, d, E, ks[0].x, ks[0].y, 24, i % 2 ? G.purple : G.card, C.white, { effect: 'Fade', exit: 'Fade', ease: 'Linear', keys: ks, pad: 12, radius: 26 })
        fx('pop', d, 0.1)
      })
      ;[0, 1, 2, 3].forEach((i) => { const a = wDemand - 0.2 + i * 0.09, x = 300 + i * 160; vector('tile', a, E, x, 1310, 96, { effect: 'Pop', keys: K([0, 540, 860, 0.2], [0.4, x, 1310, 1]) }) })
      fx('rush', wDemand - 0.2, 0.15)
      cam(start, end, [CK(0, 540, 1000, 0.98), CK(wAzure - start, 540, 960, 1.0), CK(dur, 540, 940, 1.04)])
    }

    // ══ 07 IAAS ══
    if (ch.key === 'iaas') {
      swipe(start)
      const wInfra = at('infrastructure'), wServ = at('service'), wVm = at('virtual'), wSto = at('storage'), wNet = at('networking'), wDec = at('decide')
      ;['I', 'a', 'a', 'S', 'S'].forEach((chL, i) => display(chL, start + 0.45 + i * 0.08, end, 210 + i * 165, 640, 230, { effect: 'None', exit: 'Defocus', keys: K([0, 210 + i * 165, -300], [0.5, 210 + i * 165, 690, 1.06], [0.75, 210 + i * 165, 640]) }))
      fx('stamp', start + 0.95, 0.2)
      txt('Infrastructure as a Service', wServ, end, 540, 870, 34, C.ice, { effect: 'Fade', exit: 'Fade', font: DIS, weight: 600 })
      ;[[wVm, 300, 'cube-blue', 'Compute'], [wSto, 540, 'cube-purple', 'Storage'], [wNet, 780, 'cube-ice', 'Network']].forEach(([w, x, name, label]) => {
        vector(name, w - 0.1, end, x, 1150, 220, { effect: 'None', keys: K([0, x, 1480, 0.6, 0, 0], [0.55, x, 1130, 1.04, 0, 1], [0.8, x, 1150, 1]) })
        txt(label, w + 0.4, end, x, 1310, 26, C.white, { width: 240, effect: 'Fade', exit: 'Fade', weight: 800 })
        fx('pop', w - 0.1, 0.15)
      })
      vector('tile', wDec, end, 540, 1030, 170, { effect: 'Zoom', keys: K([0, 540, 1030, 0.6], [0.45, 540, 1030, 1.1], [0.7, 540, 1030, 1]) })
      fx('stamp', wDec + 0.6, 0.18)
      cam(start, end, [CK(0, 540, 900, 1.0), CK(dur, 540, 980, 1.02)])
    }

    // ══ 08 SIZES ══
    if (ch.key === 'sizes') {
      const wMany = at('many'), wGen = at('general'), wBal = at('balance'), wComp = at('compute'), wMem = at('memory', 1), wSto = at('storage'), wGpu = at('gpu'), wB = at('burstable'), wJobs = at('jobs')
      display('PICK A SIZE', start + 0.15, wMany - 0.2, 540, 900, 150, { effect: 'Defocus', exit: 'Shrink' })
      txt('one size never fits all', start + 0.5, wMany - 0.2, 540, 1020, 30, C.ice, { width: 600, effect: 'Fade', exit: 'Fade', weight: 600 })
      fx('sweep', start + 0.1, 0.14)
      const letters = ['B', 'D', 'E', 'F', 'L', 'N']
      for (let k = 0; k < 5; k++) letters.forEach((chL, j) => {
        const a = wMany - 0.5 + k * 0.3, ang = (j * Math.PI) / 3 + (k % 2) * 0.5, L = 1.3
        pill(chL, a, a + L + 0.1, 540, 900, 34, k % 2 ? G.purple : G.card, C.white, { effect: 'None', exit: 'None', ease: 'Linear', pad: 16, radius: 28,
          keys: K([0, 540, 900, 0.2, 0, 0, 0, 'Linear'], [0.25, round(540 + 60 * Math.cos(ang)), round(900 + 60 * Math.sin(ang)), 0.5, 0, 1, 0, 'Linear'], [L, round(540 + 620 * Math.cos(ang)), round(900 + 700 * Math.sin(ang)), 2.2, 0, 0, 6, 'Linear']) })
      })
      fx('rush', wMany - 0.5, 0.15)
      txt('many sizes', wMany + 0.1, wGen, 540, 560, 40, C.ice, { effect: 'Defocus', exit: 'Fade', font: DIS, weight: 800 })
      ;[['CPU', 1010, G.bar], ['Memory', 1110, G.purple]].forEach(([label, y, fill], i) => {
        txt(label, wGen, wComp, 230, y, 26, C.white, { width: 200, align: 'right', effect: 'Fade', exit: 'Fade' })
        put('Box', wGen + 0.1 + i * 0.15, wComp, { id: id('bar'), x: 530, y, width: 380, height: 28, radius: 14, fill, shadow: false, effect: 'None', exit: 'Fade', ease: 'Linear', keys: [{ t: 0, x: 341, y, width: 2, height: 28, ease: 'Linear' }, { t: 0.8, x: 530, y, width: 380, height: 28, ease: 'Linear' }] })
        fx('pop', wGen + 0.1 + i * 0.15, 0.13)
      })
      txt('balanced', wBal, wComp, 540, 1180, 24, C.pale, { width: 300, effect: 'Fade', exit: 'Fade' })
      ;[[wComp, 'Compute', 'F'], [wMem, 'Memory', 'E'], [wSto, 'Storage', 'L'], [wGpu, 'GPU', 'N']].forEach(([w, label, series], i) => {
        const x = 150 + i * 260, fill = i % 2 ? G.purple : G.card
        box(w, end, x, 1330, 220, 130, fill, { radius: 32, effect: 'Pop', keys: K([0, x, 1330, 0.6, i < 2 ? -12 : 12], [0.45, x, 1330, 1, 0]) })
        txt(series, w + 0.05, end, x, 1318, 46, C.white, { width: 200, effect: 'Fade', exit: 'Fade', font: ANT, weight: 400 })
        txt(label, w + 0.1, end, x, 1364, 21, C.ice, { width: 200, effect: 'Fade', exit: 'Fade', weight: 600 })
        fx('pop', w, 0.13)
      })
      pill('B-series · burstable', wB - 0.1, E, 540, 760, 28, C.violet, C.white, { effect: 'Pop', keys: K([0, 540, 760, 0.6], [0.4, 540, 760, 1.08], [0.6, 540, 760, 1]) })
      ringBurst(wB, E, 540, 760, 420, 0.9, 0.9)
      fx('notify', wB - 0.1, 0.15)
      txt('light, occasional jobs', wJobs - 0.2, E, 540, 850, 26, C.ice, { width: 500, effect: 'Fade', exit: 'Fade' })
      cam(start, end, [CK(0, 540, 960, 1.0), CK(at('sizes') - start, 540, 960, 0.96), CK(dur, 540, 980, 1.02)])
    }

    // ══ 09 CREATE ══
    if (ch.key === 'create') {
      const wAz = at('azure'), wPick = at('pick'), wUbuntu = at('ubuntu'), wChoose = at('choose'), wPorts = at('ports'), wFew = at('few'), wRun = at('running')
      const top = 510
      put('Vector', start + 0.25, end, { id: id('portal'), text: 'portal', art: art('portal'), x: 540, y: 920, width: 940, effect: 'Rise', exit: 'Defocus', keys: K([0, 540, 1500, 0.9, 0, 0, 14], [0.7, 540, 920, 1], [wRun - start - 0.55, 540, 920, 1], [wRun - start + 0.15, 540, 920, 0.9, 0, 0.25, 6]) })
      fx('sweep', start + 0.25, 0.15)
      txt('Azure portal · Create a virtual machine', wAz + 0.2, end, 540, top + 36, 24, C.ice, { width: 860, effect: 'Fade', exit: 'Fade', weight: 600 })
      ;[[wPick - 0.2, 'Image', 0], [wChoose - 0.2, 'Size', 1], [wPorts - 0.2, 'Inbound ports', 2]].forEach(([w, label, i]) => txt(label, w, end, 175, top + 155 + i * 110, 22, C.muted, { width: 130, align: 'left', effect: 'Fade', exit: 'Fade', weight: 600 }))
      txt('Ubuntu 24.04 LTS', wUbuntu - 0.1, end, 430, top + 200, 28, C.white, { width: 600, align: 'left', effect: 'Type', exit: 'Fade', weight: 600 })
      txt('Standard_D2s_v5 · 2 vCPU', wChoose + 0.1, end, 430, top + 310, 28, C.white, { width: 600, align: 'left', effect: 'Type', exit: 'Fade', weight: 600 })
      txt('22 · 443', wPorts + 0.1, end, 430, top + 420, 28, C.white, { width: 600, align: 'left', effect: 'Type', exit: 'Fade', weight: 600 })
      fx('type', wUbuntu - 0.1, 0.1); fx('type', wChoose + 0.1, 0.1)
      box(wPorts, end, 146, top + 534, 72, 36, C.violet, { radius: 18, shadow: false, effect: 'Fade', exit: 'Fade', opacity: 0.6 })
      circle(wPorts, end, 128, top + 534, 26, C.ice, { shadow: false, effect: 'None', exit: 'Fade', keys: K([0, 128, top + 534], [0.3, 164, top + 534]) })
      txt('Review + create', wFew - 1.6, end, 270, top + 762, 28, C.white, { width: 300, effect: 'Fade', exit: 'Fade', weight: 800 })
      put('Control', wPick - 0.5, wChoose + 0.5, { id: id('cursor'), text: 'pick', glyph: 'Arrow', width: 90, x: 1000, y: 1600, color: C.white, effect: 'Fade', exit: 'Fade', keys: K([0, 1000, 1600, 0.8], [0.6, 600, top + 200], [0.8, 600, top + 200, 0.84], [1.0, 600, top + 200, 1.05], [1.6, 600, top + 200]) })
      put('Control', wChoose - 0.4, wPorts + 0.7, { id: id('cursor'), text: 'size', glyph: 'Arrow', width: 90, x: 600, y: top + 200, color: C.white, effect: 'None', exit: 'Fade', keys: K([0, 600, top + 200], [0.5, 600, top + 310], [0.7, 600, top + 310, 0.84], [0.9, 600, top + 310, 1.05], [1.4, 600, top + 310]) })
      put('Control', wPorts - 0.5, wFew - 0.4, { id: id('cursor'), text: 'ports', glyph: 'Arrow', width: 90, x: 600, y: top + 310, color: C.white, effect: 'None', exit: 'Fade', keys: K([0, 600, top + 310], [0.45, 170, top + 534], [0.62, 170, top + 534, 0.84], [0.82, 170, top + 534, 1.05], [1.1, 170, top + 534]) })
      fx('click', wPick + 0.3, 0.18); fx('click', wChoose + 0.1, 0.18); fx('click', wPorts + 0.12, 0.18)
      put('Pointer', wFew - 0.9, wFew + 0.7, { id: id('ptr'), x: 270, y: top + 762, color: C.violet, text: '', clickAt: 0.6, effect: 'Fade', exit: 'Fade', keys: K([0, 500, top + 900], [0.55, 270, top + 762], [1.0, 270, top + 762]) })
      fx('click', wFew - 0.3, 0.22)
      box(wFew - 0.2, wFew + 0.5, 270, top + 762, 320, 62, C.pale, { radius: 31, shadow: false, effect: 'Fade', exit: 'Fade', opacity: 0.5 })
      box(wFew, wRun + 0.2, 540, top + 820, 320, 10, C.glass, { radius: 5, shadow: false, effect: 'Fade', exit: 'Fade' })
      put('Box', wFew, wRun + 0.2, { id: id('prog'), x: 540, y: top + 820, width: 320, height: 10, radius: 5, fill: G.bar, shadow: false, effect: 'Fade', exit: 'Fade', ease: 'Linear', keys: [{ t: 0, x: 381, width: 2, ease: 'Linear' }, { t: round(wRun - wFew - 0.1), x: 540, width: 320, ease: 'Linear' }] })
      txt('deploying…', wFew, wRun, 540, top + 870, 22, C.muted, { width: 300, effect: 'Fade', exit: 'Fade', weight: 600 })
      vector('tile', wRun - 0.05, end, 540, 920, 260, { effect: 'Pop', keys: K([0, 540, 920, 0.4], [0.5, 540, 920, 1.08], [0.8, 540, 920, 1]) })
      pill('●  Running', wRun + 0.3, end, 540, 1110, 28, C.violet, C.white, { effect: 'Pop' })
      fx('notify', wRun, 0.18)
      cam(start, end, [CK(0, 540, 960, 1.02), CK(dur, 540, 960, 1.0)])
    }

    // ══ 10 NETWORK ══
    if (ch.key === 'network') {
      const wVnet = at('virtual'), wNsg = at('security'), wDec = at('deciding'), wPorts = at('ports'), wPriv = at('private'), wPub = at('public'), wNet2 = at('internet')
      vector('tile', start, end, 540, 960, 200, { effect: 'None', exit: 'Defocus', keys: K([0, 540, 920, 1.3], [0.5, 540, 960, 1], [dur, 540, 960, 1]) })
      put('Vector', start + 0.45, end, { id: id('vnet'), text: 'vnet', art: art('vnet'), x: 540, y: 960, width: 760, effect: 'None', exit: 'Defocus', keys: K([0, 540, 960, 0.05, 0, 0], [0.7, 540, 960, 1, 0, 1], [wPriv - start - 0.45, 540, 960, 1], [wPriv - start - 0.05, 540, 960, 1.04, 0, 1], [wPriv - start + 0.35, 540, 960, 1]) })
      txt('Virtual network', start + 0.85, end, 310, 712, 24, C.sky, { width: 260, align: 'left', effect: 'Fade', exit: 'Fade', tracking: 2, weight: 700 })
      fx('sweep', start + 0.45, 0.13)
      vector('shield', wNsg - 0.1, end, 540, 600, 150, { effect: 'Pop', keys: K([0, 540, 520, 0.5], [0.5, 540, 600, 1.08], [0.75, 540, 600, 1]) })
      badge('Lock', wNsg + 0.15, end, 540, 592, 64, 'transparent', C.white, { shadow: false, exit: 'Fade' })
      txt('Network security group', wNsg + 0.2, end, 760, 600, 22, C.pale, { width: 300, effect: 'Fade', exit: 'Fade', weight: 700 })
      fx('lock', wNsg, 0.2)
      ;[[0, true], [1, false], [2, true], [3, false], [4, true]].forEach(([i, ok]) => {
        const a = wDec - 0.2 + i * 0.38, x = 540 + (i % 2 ? 70 : -70)
        circle(a, a + 1.1, x, 300, 26, ok ? C.pale : C.red, { shadow: true, effect: 'None', exit: 'None', ease: 'Linear',
          keys: ok ? K([0, x, 300, 0.6, 0, 0, 0, 'Linear'], [0.45, x, 560, 1, 0, 1, 0, 'Linear'], [0.7, x, 700, 1, 0, 1, 0, 'Linear'], [1.0, x, 880, 0.6, 0, 0, 0, 'Linear'])
                   : K([0, x, 300, 0.6, 0, 0, 0, 'Linear'], [0.45, x, 560, 1, 0, 1, 0, 'Linear'], [0.7, x, 470, 1, 0, 1, 0, 'Linear'], [1.0, x, 420, 0.5, 0, 0, 0, 'Linear']) })
        fx(ok ? 'pop' : 'lock', a + (ok ? 0.7 : 0.45), ok ? 0.12 : 0.17)
      })
      txt('only the ports you allow', wPorts, wPriv, 540, 1130, 28, C.white, { width: 600, effect: 'Fade', exit: 'Fade', weight: 700 })
      ringBurst(wPriv, wPriv + 0.9, 540, 600, 420, 0.9, 0.9)
      pill('private by default', wPriv + 0.2, wPub, 540, 1290, 26, C.violet, C.white, { effect: 'Pop' })
      badge('Globe', wPub, end, 880, 1250, 120, G.card, C.white, { exit: 'Shrink' })
      txt('Public IP', wPub + 0.15, end, 880, 1340, 22, C.ice, { width: 240, effect: 'Fade', exit: 'Fade', weight: 700 })
      box(wPub + 0.1, end, 790, 1150, 4, 150, G.bar, { radius: 2, shadow: false, angle: -45, effect: 'Fade', exit: 'Fade' })
      ;[0, 1, 2].forEach((i) => circle(wPub + 0.5 + i * 0.3, wPub + 1.2 + i * 0.3, 880, 1250, 18, C.pale, { shadow: true, effect: 'None', exit: 'None', ease: 'Linear', keys: K([0, 880, 1250, 0.8, 0, 0, 0, 'Linear'], [0.6, 640, 1010, 0.6, 0, 0, 0, 'Linear']) }))
      fx('pop', wPub, 0.14); fx('sweep', wNet2 - 0.1, 0.12)
      cam(start, end, [CK(0, 540, 960, 1.0), CK(wDec - start, 540, 700, 1.12), CK(wPriv - start, 540, 960, 1.0), CK(dur, 540, 980, 1.03)])
    }

    // ══ 11 SCALE ══
    if (ch.key === 'scale') {
      const wAdd = at('add'), wGrow = at('grow'), wAuto = at('automatically'), wSpread = at('spread'), wZones = at('zones'), wFail = at('fails'), wRun = at('running')
      // "Need more power?" — one VM waits on stage, then more are added beside it
      const rowX = [135, 297, 459, 621, 783, 945]
      rowX.forEach((x, i) => vector('tile', i === 0 ? start : wAdd - 0.1 + (i - 1) * 0.14, wSpread + 0.3, x, 900, 150, { effect: 'Pop', exit: 'Fade', keys: K([0, x, 900, i === 0 ? 1 : 0.3], [0.4, x, 900, 1], [i === 0 ? 1.2 : 1.2 + (i - 1) * 0.14, x, 900, 1], [i === 0 ? 1.5 : 1.5 + (i - 1) * 0.14, x, 890, 1.03], [i === 0 ? 1.8 : 1.8 + (i - 1) * 0.14, x, 900, 1]) }))
      fx('pop', start + 0.1, 0.16)
      rowX.slice(1).forEach((_, i) => fx('pop', wAdd - 0.1 + i * 0.14, 0.14))
      const hs = [40, 70, 50, 110, 80, 150, 120, 190, 160, 230]
      hs.forEach((h, i) => { const x = 140 + i * 90; put('Box', wGrow - 0.3 + i * 0.08, wSpread + 0.3, { id: id('demand'), x, y: 1150, width: 26, height: h, radius: 13, fill: i % 2 ? G.bar : G.purple, shadow: false, effect: 'None', exit: 'Fade', ease: 'Linear', keys: [{ t: 0, x, y: 1149, height: 2, ease: 'Linear' }, { t: 0.5, x, y: 1150 - h / 2, height: h, ease: 'Linear' }] }) })
      txt('demand', wGrow, wSpread + 0.3, 540, 1280, 24, C.ice, { width: 300, effect: 'Fade', exit: 'Fade', weight: 700, tracking: 6 })
      put('Counter', wAuto - 0.2, wSpread + 0.4, { id: id('inst'), text: '', x: 540, y: 620, from: 1, to: 1000, color: C.white, size: 130, width: 700, pad: 0, shadow: false, fill: 'transparent', weight: 400, font: ANT, speed: 2, effect: 'Pop', exit: 'Defocus' })
      txt('instances', wAuto, wSpread + 0.4, 540, 700, 24, C.ice, { width: 300, effect: 'Fade', exit: 'Fade', weight: 700, tracking: 6 })
      fx('stamp', wAuto - 0.1, 0.18)
      const zx = [200, 540, 880]
      zx.forEach((x, i) => {
        vector('zone', wSpread + i * 0.18, end, x, 1010, 300, { effect: 'Pop', keys: K([0, x, 1100, 0.7], [0.5, x, 1010, 1.04], [0.75, x, 1010, 1]) })
        txt(`Zone ${i + 1}`, wSpread + 0.3 + i * 0.18, end, x, 746, 24, C.white, { width: 240, effect: 'Fade', exit: 'Fade', weight: 800 })
        fx('pop', wSpread + i * 0.18, 0.14)
      })
      for (let i = 0; i < 9; i++) {
        const zi = i % 3, row = Math.floor(i / 3), x = zx[zi], y = 880 + row * 104, a = wZones - 0.1 + i * 0.09
        const ks = [{ t: 0, x: 540, y: 720, scale: 0.3, angle: 0, opacity: 0, blur: 0, ease: 'Linear' }, { t: 0.45, x, y, scale: 1, angle: 0, opacity: 1, blur: 0, ease: 'Linear' }, { t: round(wFail - a - 0.1), x, y, scale: 1, angle: 0, opacity: 1, blur: 0, ease: 'Linear' }]
        if (zi === 1) ks.push({ t: round(wFail - a + 0.1), x, y, scale: 1, angle: 0, opacity: 1, blur: 0, ease: 'Linear' }, { t: round(wFail - a + 0.6), x, y: y + 90, scale: 0.7, angle: 0, opacity: 0, blur: 0, ease: 'Linear' })
        else ks.push({ t: round(wFail - a + 0.6), x, y, scale: 1, angle: 0, opacity: 1, blur: 0, ease: 'Linear' })
        vector('tile', a, end, x, y, 92, { effect: 'None', exit: 'None', ease: 'Linear', keys: ks })
      }
      fx('rush', wZones - 0.1, 0.14)
      box(wFail, end, 540, 1010, 300, 560, 'rgba(255,59,92,0.22)', { radius: 36, shadow: false, effect: 'Fade', exit: 'Fade' })
      txt('✕', wFail, end, 540, 1010, 110, C.red, { width: 240, effect: 'Pop', exit: 'Fade', weight: 800 })
      fx('lock', wFail, 0.2)
      pill('✓  your app keeps running', wRun, end, 540, 1330, 28, C.violet, C.white, { effect: 'Pop' })
      fx('notify', wRun, 0.15)
      cam(start, end, [CK(0, 540, 960, 1.0), CK(wSpread - start, 540, 940, 1.02), CK(dur, 540, 990, 1.04)])
    }

    // ══ 12 COST ══
    if (ch.key === 'cost') {
      const wRun = at('running'), wStop = at('stop'), wDeal = at('deallocate'), wRes = at('reservations')
      vector('tile', start + 0.1, end, 300, 820, 220, { effect: 'Pop', keys: K([0, 300, 820, 0.6], [0.5, 300, 820, 1.08], [0.8, 300, 820, 1], [wStop - start - 0.1, 300, 820, 1.04, 0, 1], [wStop - start + 0.5, 300, 820, 0.9, 0, 0.35, 4]) })
      put('Vector', wRun, wStop, { id: id('runring'), text: 'ring', art: RING, x: 300, y: 820, width: 300, opacity: 0.8, effect: 'None', exit: 'None', keys: K([0, 300, 820, 0.9, 0, 0.9], [0.6, 300, 820, 1.25, 0, 0], [1.2, 300, 820, 0.9, 0, 0.9], [1.8, 300, 820, 1.25, 0, 0], [2.4, 300, 820, 0.9, 0, 0.9]) })
      txt('running', start + 0.6, wStop, 300, 970, 24, C.ice, { width: 240, effect: 'Fade', exit: 'Fade', weight: 700 })
      txt('deallocated', wStop + 0.5, end, 300, 970, 24, C.red, { width: 240, effect: 'Fade', exit: 'Fade', weight: 700 })
      fx('pop', start + 0.1, 0.16)
      for (let i = 0; i < 7; i++) {
        const a = wRun + i * ((wStop - wRun) / 7), y = 1080 - i * 26
        put('Vector', a, end, { id: id('coin'), text: 'coin', art: art('coin'), x: 640, y, width: 140, effect: 'None', exit: 'Fade', ease: 'Linear', keys: K([0, 640, y - 160, 1, 0, 0, 0, 'Linear'], [0.3, 640, y - 160, 1, 0, 1, 0, 'Linear'], [0.6, 640, y, 1, 0, 1, 0, 'Linear']) })
        fx('click', a + 0.55, 0.1)
      }
      put('Counter', wRun - 0.1, wDeal + 0.3, { id: id('mins'), text: '', x: 640, y: 760, from: 0, to: 42, color: C.white, size: 96, width: 500, pad: 0, shadow: false, fill: 'transparent', weight: 400, font: ANT, speed: 2.4, effect: 'Fade', exit: 'Fade' })
      txt('minutes billed', wRun, wDeal + 0.3, 640, 830, 22, C.ice, { width: 300, effect: 'Fade', exit: 'Fade', weight: 700 })
      fx('stamp', wStop, 0.18)
      txt('compute charges stop', wDeal, wRes, 540, 1260, 30, C.white, { width: 700, effect: 'Fade', exit: 'Fade', weight: 700 })
      put('Vector', wRes - 0.1, end, { id: id('tag'), text: 'tag', art: art('tag'), x: 540, y: 640, width: 320, effect: 'Pop', exit: 'Shrink', keys: K([0, 1300, 400, 0.6, -50], [0.5, 540, 640, 1.1, 4], [0.75, 540, 640, 1, -3], [1.0, 540, 640, 1, 0]) })
      display('−72%', wRes + 0.3, end, 540, 652, 92, { effect: 'Fade', exit: 'Shrink' })
      txt('with reservations', wRes + 0.5, end, 540, 770, 24, C.ice, { width: 400, effect: 'Fade', exit: 'Fade', weight: 600 })
      fx('notify', wRes, 0.15)
      cam(start, end, [CK(0, 540, 960, 1.0), CK(dur, 540, 960, 1.03)])
    }

    // ══ 13 SUMMARY ══
    if (ch.key === 'summary') {
      const wHyp = at('hypervisor'), wLaunch = at('launch'), wScale = at('scale'), wYours = at('yours')
      vector('tile', start + 0.1, end, 540, 820, 250, { effect: 'Pop', keys: K([0, 540, 820, 0.5], [0.5, 540, 820, 1.08], [0.8, 540, 820, 1], [dur - 0.1, 540, 810, 1.02]) })
      fx('pop', start + 0.1, 0.18)
      ;[['Layers', G.purple], ['Globe', G.card], ['Settings', G.purple], ['Chart', G.card]].forEach(([ic, fill], i) => {
        const L = round(dur - 0.3), d = 0.3 + i * 0.12
        const ks = Array.from({ length: 30 }, (_, j) => { const u = j / 29, a = (i * Math.PI) / 2 + u * Math.PI; return { t: round(L * u), x: round(540 + 390 * Math.cos(a)), y: round(820 + 260 * Math.sin(a)), scale: 0.8 + 0.35 * (0.5 + 0.5 * Math.sin(a)), ease: 'Linear' } })
        badge(ic, start + d, end, ks[0].x, ks[0].y, 104, fill, C.white, { effect: 'Fade', exit: 'Fade', ease: 'Linear', keys: ks })
      })
      display('SOFTWARE COMPUTER', wHyp - 0.2, wLaunch - 0.1, 540, 1150, 92, { effect: 'Defocus', exit: 'Fade' })
      display('LAUNCH IN MINUTES', wLaunch, wScale - 0.1, 540, 1150, 92, { effect: 'None', exit: 'Fade', keys: K([0, -500, 1150], [0.6, 560, 1150], [0.9, 540, 1150]) })
      display('SCALE TO ANYTHING', wScale, wYours - 0.1, 540, 1150, 92, { color: C.pale, endColor: C.sky, effect: 'None', exit: 'Fade', keys: K([0, 1600, 1150], [0.6, 520, 1150], [0.9, 540, 1150]) })
      trail(wScale + 0.1, wScale + 1.0, 1150, 500, -4, -300, 1380, 0.9)
      display('YOURS.', wYours, end, 540, 1150, 150, { effect: 'Zoom', exit: 'Defocus' })
      display('ON DEMAND.', wYours + 0.25, end, 540, 1300, 92, { color: C.pale, endColor: C.sky, effect: 'Zoom', exit: 'Defocus' })
      fx('stamp', wYours, 0.2); fx('sweep', wYours + 0.2, 0.13)
      cam(start, end, [CK(0, 540, 960, 0.98), CK(dur, 540, 960, 1.04)])
    }
  }

  const project = {
    ...blank, name: 'Introduction to Virtual Machines · Azure (v2)', assetScope: SCOPE,
    bg: C.bg, dots: false, seconds: total, mix: { Voice: 1, Effects: 1, Media: 1, Bed: 0.3 }, layers,
  }
  const scored = withBackgroundMusic(project, `${DIR}bed.wav`, { max: 0.3, scope: SCOPE })
  return withFlowEnding(scored, { text: 'Hasitha Sandakelum', size: 58, color: '#ffffff' })
}

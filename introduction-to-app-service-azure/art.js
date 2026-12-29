// App Service • original SVG artwork library. Every drawing embeds its own fonts so it renders
// identically as an <img>. Shapes are drawn on a 1080-wide canvas mental model.
import fs from 'node:fs'

import { privateFolder } from '../../studio/system/api.js'
export const root = privateFolder() + '/'
fs.mkdirSync(root, { recursive: true })
const b64 = (f) =>
  fs.readFileSync(root + 'fonts/' + f + '-sub.ttf').toString('base64')
const FONT = {
  I: `@font-face{font-family:'I';src:url(data:font/ttf;base64,${b64('Inter')}) format('truetype');font-weight:100 900}`,
  M: `@font-face{font-family:'M';src:url(data:font/ttf;base64,${b64('Montserrat')}) format('truetype');font-weight:100 900}`,
  O: `@font-face{font-family:'O';src:url(data:font/ttf;base64,${b64('Oswald')}) format('truetype');font-weight:200 700}`,
}
export const C = {
  ink: '#0b1f4b',
  muted: '#5b6b86',
  line: '#d7e3f2',
  blue: '#0f6cbd',
  blue2: '#2a9df4',
  blueDeep: '#0a3d7a',
  blueLight: '#e5f0fb',
  bluePale: '#f3f8fd',
  purple: '#7a3fd6',
  purpleLight: '#efe7fb',
  red: '#e5473c',
  redLight: '#fdecea',
  white: '#ffffff',
}

// ---------- primitives ----------
const r = (x, y, w, h, rx, fill, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`
const c = (x, y, rr, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}" ${more}/>`
const p = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`
const ln = (x1, y1, x2, y2, color, w = 3, more = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${more}/>`
const tx = (x, y, size, text, { fill = C.ink, weight = 600, anchor = 'start', font = 'I', ls = 0, more = '' } = {}) =>
  `<text x="${x}" y="${y}" fill="${fill}" text-anchor="${anchor}" font-family="${font}, Arial, sans-serif" font-weight="${weight}" font-size="${size}" letter-spacing="${ls}" ${more}>${text}</text>`
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const ICONS = {
  globe: `<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>`,
  code: `<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>`,
  phone: `<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>`,
  cloud: `<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>`,
  shield: `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`,
  key: `<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>`,
  chart: `<path d="M3 3v16a2 2 0 0 0 2 2h16"/><rect x="7" y="12" width="4" height="6" rx="1"/><rect x="14" y="7" width="4" height="11" rx="1"/>`,
  server: `<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>`,
  branch: `<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>`,
  terminal: `<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>`,
  sliders: `<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/><line x1="17" x2="23" y1="16" y2="16"/>`,
  box: `<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>`,
  user: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
  bolt: `<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>`,
  lock: `<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
  network: `<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>`,
  check: `<path d="M20 6 9 17l-5-5"/>`,
  x: `<path d="M18 6 6 18M6 6l12 12"/>`,
  arrow: `<path d="M5 12h14M12 5l7 7-7 7"/>`,
  clock: `<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
  swap: `<path d="M16 3h5v5"/><path d="M8 21H3v-5"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>`,
  rocket: `<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>`,
  layers: `<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>`,
}
// line icon (lucide-style strokes) at x,y with size s
export const icon = (name, x, y, s, color, w = 2) =>
  `<g transform="translate(${x} ${y}) scale(${s / 24})" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.cloud}</g>`
// filled check inside a circle
export const checkDot = (x, y, rad, bg = C.blue, fg = C.white) =>
  c(x, y, rad, bg) + `<g transform="translate(${x - rad * 0.5} ${y - rad * 0.5}) scale(${rad / 12})" fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONS.check}</g>`

const write = (name, w, h, body, fonts = ['I']) => {
  const file = root + name + '.svg'
  fs.writeFileSync(
    file,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><style>${fonts.map((f) => FONT[f]).join('')}</style>${body}</svg>\n`,
  )
  return file
}

const shadow = (id, dy = 14, blur = 22, op = 0.12) =>
  `<filter id="${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="${dy}" stdDeviation="${blur}" flood-color="#0b1f4b" flood-opacity="${op}"/></filter>`
const grad = (id, a, b, vertical = false) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`

// ---------- artwork ----------
export function cloudMark() {
  const w = 420,
    h = 300
  return write(
    'cloud-mark',
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0f6cbd')}${shadow('s', 16, 26, 0.2)}</defs>
    <g filter="url(#s)">
      <path d="M118 236c-46 0-82-34-82-76 0-38 30-69 68-74C120 44 160 16 208 16c58 0 106 42 114 96 36 6 62 36 62 72 0 42-34 76-78 76z" fill="url(#g)" transform="translate(0 8)"/>
      <path d="M118 236c-46 0-82-34-82-76 0-38 30-69 68-74C120 44 160 16 208 16c58 0 106 42 114 96 36 6 62 36 62 72 0 42-34 76-78 76z" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="4" transform="translate(0 8)"/>
    </g>
    <rect x="168" y="118" width="106" height="106" rx="26" fill="#ffffff"/>
    <rect x="168" y="118" width="106" height="106" rx="26" fill="none" stroke="#e5f0fb" stroke-width="2"/>
    ${icon('code', 190, 140, 62, C.blue, 2.4)}`,
    ['I'],
  )
}

export function appWindow(name = 'app-window', accent = C.blue) {
  const w = 620,
    h = 460
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 18, 28, 0.14)}${grad('g', '#3fb2ff', '#0f6cbd')}</defs>
    <g filter="url(#s)">
      ${r(6, 6, w - 12, h - 12, 30, C.white, `stroke="${C.line}" stroke-width="3"`)}
      ${r(6, 6, w - 12, 70, 30, C.bluePale)}
      ${r(6, 50, w - 12, 26, 0, C.bluePale)}
      ${c(42, 41, 9, C.red)}${c(70, 41, 9, '#f0b429')}${c(98, 41, 9, C.blue)}
      ${r(150, 22, 340, 38, 19, C.white, `stroke="#e1e9f5" stroke-width="2"`)}
      ${tx(320, 48, 22, 'https://my-app.azurewebsites.net', { fill: C.muted, weight: 500, anchor: 'middle' })}
      ${icon('lock', 166, 31, 18, C.blue, 2.4)}
    </g>
    ${r(34, 100, w - 68, 150, 22, 'url(#g)')}
    ${r(60, 128, 230, 22, 11, '#ffffff')}
    ${r(60, 164, 160, 14, 7, '#ffffff', 'fill-opacity=".7"')}
    ${r(60, 192, 300, 14, 7, '#ffffff', 'fill-opacity=".5"')}
    ${r(470, 122, 96, 96, 22, C.white, 'fill-opacity=".18"')}
    ${icon('bolt', 493, 145, 50, C.white, 2.2)}
    ${r(34, 272, 270, 150, 22, C.bluePale)}
    ${c(74, 312, 20, accent)}${icon('globe', 62, 300, 24, C.white, 2.2)}
    ${r(106, 300, 120, 14, 7, '#c9dbef')}${r(106, 326, 170, 12, 6, '#dde8f5')}${r(106, 350, 140, 12, 6, '#dde8f5')}
    ${r(316, 272, 270, 150, 22, C.purpleLight)}
    ${c(356, 312, 20, C.purple)}${icon('chart', 344, 300, 24, C.white, 2.2)}
    ${r(388, 300, 120, 14, 7, '#d9c8f3')}${r(388, 326, 170, 12, 6, '#e8ddf8')}${r(388, 350, 140, 12, 6, '#e8ddf8')}
    ${c(566, 120, 10, '#2bb673')}
    `,
  )
}

export function serverCard(label, sub, tone = 'red', name) {
  const w = 460,
    h = 150
  const col = tone === 'red' ? C.red : C.blue
  const lite = tone === 'red' ? C.redLight : C.blueLight
  const edge = tone === 'red' ? '#f3c3bf' : '#cfe3f7'
  return write(
    name || 'server-' + label.toLowerCase().replace(/[^a-z]+/g, '-'),
    w,
    h,
    `<defs>${shadow('s', 10, 16, 0.12)}</defs>
    <g filter="url(#s)">${r(4, 4, w - 8, h - 8, 26, C.white, `stroke="${edge}" stroke-width="3"`)}</g>
    ${c(80, h / 2, 40, lite)}
    ${icon('server', 58, h / 2 - 22, 44, col, 2)}
    ${tx(140, 66, 34, esc(label), { weight: 700 })}
    ${tx(140, 104, 24, esc(sub), { fill: C.muted, weight: 500 })}
    ${c(w - 56, 42, 22, col)}
    ${tx(w - 56, 51, 26, '!', { fill: C.white, weight: 800, anchor: 'middle' })}
    `,
  )
}

export function clockAlert(name = 'clock-alert') {
  const w = 340,
    h = 360,
    cx = 170,
    cy = 150
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 12, 20, 0.16)}${grad('g', '#ff7a6b', '#d93a2f')}</defs>
    ${c(cx, cy, 132, C.redLight)}
    ${c(cx, cy, 124, C.redLight, 'fill-opacity=".5"')}
    <g filter="url(#s)">${c(cx, cy, 110, C.white, `stroke="${C.red}" stroke-width="10"`)}</g>
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
      .map((a) => {
        const rad = (a * Math.PI) / 180
        return ln(
          cx + Math.cos(rad) * 92,
          cy + Math.sin(rad) * 92,
          cx + Math.cos(rad) * (a % 90 ? 98 : 102),
          cy + Math.sin(rad) * (a % 90 ? 98 : 102),
          a % 90 ? '#f2b2ac' : C.red,
          a % 90 ? 4 : 6,
        )
      })
      .join('')}
    ${ln(cx, cy, cx + 48, cy - 28, C.ink, 10)}
    ${ln(cx, cy, cx, cy - 84, C.ink, 8)}
    ${c(cx, cy, 9, C.red)}
    ${r(70, 290, 200, 56, 28, 'url(#g)')}
    ${tx(170, 329, 34, '2:00 AM', { fill: C.white, weight: 800, anchor: 'middle', ls: 1 })}
    `,
  )
}

export function platformPanel(name = 'platform') {
  const w = 920,
    h = 250
  return write(
    name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0b4f9e')}${shadow('s', 20, 30, 0.22)}</defs>
    <g filter="url(#s)">${r(8, 8, w - 16, h - 16, 40, 'url(#g)')}</g>
    ${r(8, 8, w - 16, 110, 40, '#ffffff', 'fill-opacity=".1"')}
    ${r(8, 90, w - 16, 28, 0, '#ffffff', 'fill-opacity=".02"')}
    <path d="M128 170c-22 0-40-17-40-38 0-19 15-34 34-37 8-21 28-35 52-35 29 0 53 21 57 48 18 3 31 18 31 36 0 21-17 38-39 38z" fill="#ffffff" fill-opacity=".95"/>
    ${icon('code', 134, 128, 30, C.blue, 2.6)}
    ${tx(246, 112, 58, 'Azure App Service', { fill: C.white, weight: 800, font: 'M', ls: -1 })}
    ${tx(248, 168, 30, 'Platform as a Service', { fill: '#cfe6ff', weight: 500 })}
    ${r(690, 134, 196, 50, 25, C.white, 'fill-opacity=".16"')}
    ${c(716, 159, 8, '#7ff0c2')}${tx(736, 169, 24, 'Managed', { fill: C.white, weight: 700 })}
    `,
    ['M', 'I'],
  )
}

export function chip(label, iconName, { color = C.blue, lite = C.blueLight, w = 0, iconRight = false } = {}) {
  const h = 112
  w = Math.max(w, 110 + Math.round(label.length * 20.5))
  const name = 'chip-' + label.toLowerCase().replace(/[^a-z]+/g, '-')
  const ix = iconRight ? w - 56 : 56
  const txa = iconRight ? 24 : 100
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 10, 16, 0.12)}</defs>
    <g filter="url(#s)">${r(4, 4, w - 8, h - 8, 56, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${c(ix, h / 2, 38, lite)}${icon(iconName, ix - 20, h / 2 - 20, 40, color, 2.1)}
    ${tx(txa, h / 2 + 13, 36, esc(label), { weight: 700 })}`,
  )
}

export function langTile(name, big, sub, color) {
  const w = 300,
    h = 300
  return write(
    'lang-' + name,
    w,
    h,
    `<defs>${shadow('s', 14, 22, 0.13)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 54, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${r(6, 6, w - 12, 14, 7, color, 'fill-opacity=".9"')}
    ${c(150, 118, 62, color)}
    ${tx(150, 136, 50, esc(big), { fill: C.white, weight: 800, anchor: 'middle', ls: -1 })}
    ${tx(150, 232, 30, esc(sub), { fill: C.ink, weight: 700, anchor: 'middle' })}
    ${tx(150, 264, 22, 'runtime', { fill: C.muted, weight: 500, anchor: 'middle', ls: 2 })}`,
  )
}

export function container(name = 'container') {
  const w = 420,
    h = 300
  return write(
    name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0f6cbd')}${shadow('s', 14, 22, 0.16)}</defs>
    <g filter="url(#s)">${r(40, 104, 340, 170, 26, 'url(#g)')}</g>
    ${r(56, 120, 308, 10, 5, '#ffffff', 'fill-opacity=".25"')}
    ${[0, 1, 2, 3].map((i) => r(68 + i * 78, 144, 62, 50, 10, C.white, 'fill-opacity=".22"')).join('')}
    ${[0, 1, 2].map((i) => r(107 + i * 78, 200, 62, 50, 10, C.white, 'fill-opacity=".38"')).join('')}
    ${[0, 1].map((i) => r(146 + i * 78, 144, 62, 50, 10, C.white, 'fill-opacity=".9"')).join('')}
    ${r(146, 200, 62, 50, 10, C.white, 'fill-opacity=".9"')}
    ${r(90, 30, 240, 54, 27, C.blueDeep)}
    ${tx(210, 67, 30, 'Docker container', { fill: C.white, weight: 700, anchor: 'middle' })}`,
  )
}

export function osToggle(active = 'linux') {
  const w = 440,
    h = 96
  return write(
    'os-' + active,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0f6cbd')}</defs>
    ${r(4, 4, w - 8, h - 8, 48, C.white, `stroke="${C.line}" stroke-width="3"`)}
    ${r(active === 'linux' ? 8 : w / 2, 8, w / 2 - 4, h - 16, 42, 'url(#g)')}
    ${tx(w / 4, 60, 30, 'Linux', { fill: active === 'linux' ? C.white : C.muted, weight: 700, anchor: 'middle' })}
    ${tx((w / 4) * 3, 60, 30, 'Windows', { fill: active === 'windows' ? C.white : C.muted, weight: 700, anchor: 'middle' })}`,
  )
}

export function editor(name = 'editor') {
  const w = 640,
    h = 420
  const colors = ['#7a3fd6', '#0f6cbd', '#2a9df4', '#e5473c', '#5b6b86']
  const lines = [
    [70, 140, 60],
    [110, 90, 120, 40],
    [90, 160],
    [130, 80, 100],
    [60, 120, 70, 50],
    [100, 60],
    [80, 140, 90],
    [120, 70, 60],
    [50, 110],
    [90, 130, 80],
    [140, 60],
    [70, 100],
  ]
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 18, 28, 0.16)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 26, '#0d1b3a')}</g>
    ${r(6, 6, w - 12, 60, 26, '#132549')}
    ${r(6, 40, w - 12, 26, 0, '#132549')}
    ${c(38, 36, 8, C.red)}${c(64, 36, 8, '#f0b429')}${c(90, 36, 8, '#2bb673')}
    ${tx(122, 45, 20, 'Program.cs', { fill: '#9fb3d9', weight: 500 })}
    ${tx(w - 36, 45, 20, 'C#', { fill: '#9fb3d9', weight: 600, anchor: 'end' })}
    ${lines
      .map((lens, i) => {
        const y = 96 + i * 25
        let x = 64
        return (
          tx(34, y + 6, 15, String(i + 1), { fill: '#5b6b86', weight: 500, anchor: 'end' }) +
          lens
            .map((len, j) => {
              const seg = r(x, y - 8, len, 12, 6, colors[(i + j) % colors.length], `fill-opacity="${j ? 0.55 + 0.15 * (j % 2) : 0.95}"`)
              x += len + 10
              return seg
            })
            .join('')
        )
      })
      .join('')}
    ${r(64, 96 + 12 * 25 - 8, 4, 16, 2, '#7ff0c2')}
    `,
  )
}

export function sourceBadge(name, label, iconName, color = C.ink) {
  const w = 300,
    h = 104
  return write(
    'src-' + name,
    w,
    h,
    `<defs>${shadow('s', 10, 16, 0.12)}</defs>
    <g filter="url(#s)">${r(4, 4, w - 8, h - 8, 52, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${c(56, h / 2, 36, C.blueLight)}${icon(iconName, 38, h / 2 - 18, 36, color, 2.1)}
    ${tx(108, h / 2 + 12, 32, esc(label), { weight: 700 })}`,
  )
}

export function urlBar(name = 'url-bar') {
  const w = 920,
    h = 120
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 10, 18, 0.12)}</defs>
    <g filter="url(#s)">${r(4, 4, w - 8, h - 8, 60, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${icon('lock', 46, 46, 28, C.blue, 2.4)}
    ${tx(92, 72, 26, 'https://', { fill: C.muted, weight: 500 })}
    ${r(560, 34, 220, 52, 26, '#e3f6ee')}
    ${c(590, 60, 9, '#2bb673')}
    ${tx(612, 70, 26, 'Live', { fill: '#17865b', weight: 700 })}
    `,
  )
}

export function loadBalancer(name = 'lb') {
  const w = 640,
    h = 170
  return write(
    name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0f6cbd')}${shadow('s', 10, 18, 0.16)}</defs>
    <g filter="url(#s)">${r(40, 50, 560, 70, 35, 'url(#g)')}</g>
    ${icon('network', 62, 68, 34, C.white, 2.2)}
    ${tx(112, 96, 32, 'Load balancer', { fill: C.white, weight: 700 })}
    ${[0, 1, 2, 3].map((i) => `<g>${ln(130 + i * 127, 120, 130 + i * 127, 158, C.blue, 6)}<path d="M${118 + i * 127} 150l12 16 12-16z" fill="${C.blue}"/></g>`).join('')}
    ${ln(320, 10, 320, 50, C.blue, 6)}<path d="M308 12h24l-12 20z" fill="${C.blue}"/>
    `,
  )
}

export function instance(name, label, color = C.blue) {
  const w = 220,
    h = 170
  return write(
    'inst-' + name,
    w,
    h,
    `<defs>${shadow('s', 10, 16, 0.14)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 28, C.white, `stroke="${color}" stroke-width="4"`)}</g>
    ${r(6, 6, w - 12, 16, 8, color)}
    ${icon('box', 86, 40, 48, color, 2)}
    ${tx(w / 2, 140, 26, esc(label), { fill: C.ink, weight: 700, anchor: 'middle' })}`,
  )
}

export function shield(name = 'shield') {
  const w = 340,
    h = 400
  return write(
    name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0b4f9e')}${shadow('s', 16, 26, 0.2)}</defs>
    ${c(170, 170, 150, C.blueLight)}
    ${c(170, 170, 118, C.white)}
    <g filter="url(#s)"><path d="M170 50l96 34v72c0 58-40 100-96 118-56-18-96-60-96-118V84z" fill="url(#g)"/></g>
    ${r(138, 150, 64, 56, 12, C.white)}
    ${p('M146 150v-18a24 24 0 0 1 48 0v18', 'none', `stroke="${C.white}" stroke-width="10" stroke-linecap="round"`)}
    ${c(170, 178, 8, C.blue)}
    ${r(70, 300, 200, 50, 25, C.blueDeep)}
    ${tx(170, 334, 28, 'HTTPS / TLS', { fill: C.white, weight: 800, anchor: 'middle', ls: 1 })}`,
  )
}

export function keyVault(name = 'keyvault') {
  const w = 260,
    h = 260
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 12, 18, 0.15)}</defs>
    <g filter="url(#s)">${r(8, 8, w - 16, h - 16, 54, C.white, `stroke="${C.purple}" stroke-width="4"`)}</g>
    ${c(130, 118, 64, C.purpleLight)}
    ${icon('key', 94, 82, 72, C.purple, 2)}
    ${tx(130, 222, 26, 'Key Vault', { fill: C.ink, weight: 700, anchor: 'middle' })}`,
  )
}

export function loginCard(name = 'login') {
  const w = 560,
    h = 430
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 16, 26, 0.15)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 32, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${tx(w / 2, 66, 34, 'Sign in', { weight: 800, anchor: 'middle' })}
    ${tx(w / 2, 104, 22, 'Built-in authentication', { fill: C.muted, weight: 500, anchor: 'middle' })}
    ${[C.blue, C.ink, C.purple].map((col, i) => r(48, 136 + i * 78, w - 96, 62, 31, col)).join('')}
    ${tx(w / 2, 176, 26, 'Continue with Microsoft', { fill: C.white, weight: 700, anchor: 'middle' })}
    ${tx(w / 2, 254, 26, 'Continue with GitHub', { fill: C.white, weight: 700, anchor: 'middle' })}
    ${tx(w / 2, 332, 26, 'Continue with Google', { fill: C.white, weight: 700, anchor: 'middle' })}
    ${tx(w / 2, 404, 20, 'No identity code to write', { fill: C.muted, weight: 500, anchor: 'middle' })}`,
  )
}

export function insightsPoints(n = 24) {
  const out = []
  for (let i = 0; i <= n; i++) {
    const x = 70 + (i / n) * 800
    const y = 420 - 60 * Math.sin((i / n) * 24 * 0.6) - 110 * Math.exp(-(((i / n) * 24 - 15) ** 2) / 18) - 40 * Math.exp(-(((i / n) * 24 - 6) ** 2) / 10)
    out.push([x, y])
  }
  return out
}
export function insightsCard(name = 'insights') {
  const w = 920,
    h = 560
  const raw = insightsPoints(),
    pts = raw.map(([x, y]) => `${x.toFixed(1)} ${(y - 40).toFixed(1)}`)
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 18, 28, 0.15)}${grad('g', '#3fb2ff', '#0f6cbd')}${grad('fill', '#3fb2ff', '#0f6cbd', true)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 36, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${tx(40, 58, 32, 'Application Insights', { weight: 800 })}
    ${c(w - 60, 46, 9, '#2bb673')}${tx(w - 80, 55, 22, 'Live', { fill: '#17865b', weight: 700, anchor: 'end' })}
    ${[0, 1, 2, 3, 4].map((i) => ln(70, 110 + i * 80, 870, 110 + i * 80, '#e8eef7', 2)).join('')}
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => ln(70 + i * 133.3, 110, 70 + i * 133.3, 430, '#f1f5fa', 2)).join('')}
    <polygon points="70 430 ${pts.join(' ')} 870 430" fill="url(#fill)" fill-opacity=".18"/>
    <polyline points="${pts.join(' ')}" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    ${r(40, 470, 270, 70, 20, C.bluePale)}
    ${tx(60, 512, 22, 'Requests', { fill: C.muted, weight: 600 })}${tx(290, 516, 30, '12,480', { weight: 800, anchor: 'end' })}
    ${r(325, 470, 270, 70, 20, C.purpleLight)}
    ${tx(345, 512, 22, 'Failures', { fill: C.muted, weight: 600 })}${tx(575, 516, 30, '0.2%', { fill: C.purple, weight: 800, anchor: 'end' })}
    ${r(610, 470, 270, 70, 20, C.bluePale)}
    ${tx(630, 512, 22, 'Latency', { fill: C.muted, weight: 600 })}${tx(860, 516, 30, '86 ms', { weight: 800, anchor: 'end' })}
    `,
  )
}

export function planBar(name = 'plan') {
  const w = 920,
    h = 150
  return write(
    name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0f6cbd')}${shadow('s', 14, 22, 0.18)}</defs>
    <g filter="url(#s)">${r(8, 8, w - 16, h - 16, 40, 'url(#g)')}</g>
    ${r(8, 8, w - 16, 60, 40, '#ffffff', 'fill-opacity=".12"')}
    ${tx(48, 90, 40, 'App Service plan', { fill: C.white, weight: 800, font: 'M', ls: -0.5 })}
    ${tx(50, 128, 24, 'Compute resources shared by your apps', { fill: '#cfe6ff', weight: 500 })}
    `,
    ['M', 'I'],
  )
}

export function tierStep(name, label, code, color, h) {
  const w = 170
  return write(
    'tier-' + name,
    w,
    h,
    `<defs>${shadow('s', 10, 16, 0.14)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 24, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${r(6, 6, w - 12, 46, 18, color)}
    ${r(6, 30, w - 12, 22, 0, color)}
    ${tx(w / 2, 39, 24, esc(code), { fill: C.white, weight: 800, anchor: 'middle', ls: 1 })}
    ${tx(w / 2, h / 2 + 24, 26, esc(label), { fill: C.ink, weight: 700, anchor: 'middle' })}`,
  )
}

export function wordMark(text, color, size = 120, weight = 800) {
  const pad = 20
  const w = Math.ceil(size * text.length * 0.72) + pad * 2
  const h = Math.ceil(size * 1.3) + pad
  return write(
    'word-' + text.toLowerCase().replace(/[^a-z]+/g, '-'),
    w,
    h,
    `${tx(w / 2, h / 2 + size * 0.36, size, esc(text), { fill: color, weight, anchor: 'middle', font: 'M', ls: -size * 0.04 })}`,
    ['M'],
  )
}

export function arrowDown(name, color = C.blue, len = 160) {
  const w = 60,
    h = len
  return write(
    'arrow-' + name,
    w,
    h,
    `${ln(30, 4, 30, h - 30, color, 8)}<path d="M10 ${h - 36}h40L30 ${h - 4}z" fill="${color}"/>`,
  )
}

export function swapArrows(name = 'swap') {
  const w = 200,
    h = 200
  return write(
    name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#7a3fd6')}${shadow('s', 10, 18, 0.16)}</defs>
    <g filter="url(#s)">${c(100, 100, 90, 'url(#g)')}</g>
    <g fill="none" stroke="${C.white}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M62 84h70M116 66l18 18-18 18"/>
      <path d="M138 118H68M84 100L66 118l18 18"/>
    </g>`,
  )
}

export function badge(text, color, { w = 300, h = 84, size = 30, fill = null } = {}) {
  return write(
    'badge-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    w,
    h,
    `<defs>${shadow('s', 8, 14, 0.14)}</defs>
    <g filter="url(#s)">${r(4, 4, w - 8, h - 8, (h - 8) / 2, fill || color)}</g>
    ${tx(w / 2, h / 2 + size * 0.36, size, esc(text), { fill: fill ? color : C.white, weight: 800, anchor: 'middle', ls: 0.5 })}`,
  )
}

export function stepRow(name, label, color = C.blue) {
  const w = 760,
    h = 104
  return write(
    'step-' + name,
    w,
    h,
    `<defs>${shadow('s', 8, 14, 0.1)}</defs>
    <g filter="url(#s)">${r(4, 4, w - 8, h - 8, 26, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${r(4, 4, 14, h - 8, 7, color)}
    ${tx(44, h / 2 + 12, 30, esc(label), { weight: 700 })}
    `,
  )
}

export function alertBanner(text, name = 'alert') {
  const w = 620,
    h = 100
  return write(
    'banner-' + name,
    w,
    h,
    `<defs>${grad('g', '#ff6f61', '#d93a2f')}${shadow('s', 10, 18, 0.2)}</defs>
    <g filter="url(#s)">${r(4, 4, w - 8, h - 8, 50, 'url(#g)')}</g>
    ${c(54, h / 2, 24, C.white)}
    ${tx(54, h / 2 + 12, 34, '!', { fill: C.red, weight: 800, anchor: 'middle' })}
    ${tx(100, h / 2 + 13, 34, esc(text), { fill: C.white, weight: 800 })}`,
  )
}

export function usageCard(name, title, sub, iconName, color = C.blue, lite = C.blueLight) {
  const w = 440,
    h = 300
  return write(
    'use-' + name,
    w,
    h,
    `<defs>${shadow('s', 12, 20, 0.13)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 40, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${c(w / 2, 112, 58, lite)}${icon(iconName, w / 2 - 30, 82, 60, color, 2)}
    ${tx(w / 2, 212, 30, esc(title), { weight: 700, anchor: 'middle' })}
    ${tx(w / 2, 250, 22, esc(sub), { fill: C.muted, weight: 500, anchor: 'middle' })}`,
  )
}

export function progressTick() {
  return write('tick', 40, 40, `${c(20, 20, 16, C.blue)}${c(20, 20, 6, C.white)}`)
}

export function generateAll() {
  // Writes every artwork so a plain JSON build can reference them.
  return {
    cloud: cloudMark(),
    app: appWindow(),
    platform: platformPanel(),
    clock: clockAlert(),
    container: container(),
    editor: editor(),
    url: urlBar(),
    lb: loadBalancer(),
    shield: shield(),
    keyvault: keyVault(),
    login: loginCard(),
    insights: insightsCard(),
    plan: planBar(),
    swap: swapArrows(),
  }
}

// ---------- v2 additions ----------
export function phoneScreen(name = 'screen-phone') {
  const w = 414,
    h = 870
  return write(
    name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0f6cbd')}${grad('g2', '#8a5cf0', '#7a3fd6')}</defs>
    ${r(0, 0, w, 150, 0, 'url(#g)')}
    ${r(0, 130, w, 20, 0, 'url(#g)')}
    ${tx(28, 62, 20, 'my-app.azurewebsites.net', { fill: '#dbeaff', weight: 600 })}
    ${tx(28, 104, 34, 'Contoso', { fill: C.white, weight: 800, font: 'M', ls: -1 })}
    ${c(352, 80, 30, C.white, 'fill-opacity=".2"')}${icon('user', 338, 66, 28, C.white, 2.2)}
    ${r(24, 182, w - 48, 190, 26, 'url(#g2)')}
    ${tx(48, 232, 24, 'Weekly report', { fill: '#efe3ff', weight: 600 })}
    ${tx(48, 292, 56, '12,480', { fill: C.white, weight: 800, font: 'M', ls: -2 })}
    ${tx(48, 334, 22, 'requests  ·  ↑ 8.4%', { fill: '#e3d3ff', weight: 600 })}
    ${r(258, 240, 124, 96, 20, C.white, 'fill-opacity=".16"')}
    ${icon('chart', 282, 262, 72, C.white, 2.2)}
    ${[0, 1, 2, 3].map((i) => r(24, 400 + i * 104, w - 48, 88, 22, i % 2 ? C.purpleLight : C.bluePale)).join('')}
    ${[0, 1, 2, 3].map((i) => c(66, 444 + i * 104, 24, i % 2 ? C.purple : C.blue)).join('')}
    ${['globe', 'code', 'shield', 'bolt'].map((n, i) => icon(n, 52, 430 + i * 104, 28, C.white, 2.2)).join('')}
    ${['Web app', 'REST API', 'HTTPS on', 'Autoscale'].map((t, i) => tx(106, 440 + i * 104, 26, t, { weight: 700 })).join('')}
    ${['Live', 'v2', 'TLS 1.3', '1 → 4'].map((t, i) => tx(106, 470 + i * 104, 20, t, { fill: C.muted, weight: 500 })).join('')}
    ${r(0, h - 90, w, 90, 0, C.white)}
    ${['globe', 'chart', 'user'].map((n, i) => icon(n, 70 + i * 137, h - 62, 34, i === 1 ? C.blue : '#9fb3d9', 2.2)).join('')}
    `,
  )
}

export function cardFace(title, sub, color = C.blue, name = 'card') {
  const w = 390,
    h = 132
  return write(
    'card-' + name,
    w,
    h,
    `<defs>${grad('g', '#3fb2ff', '#0f6cbd')}</defs>
    ${r(0, 0, w, h, 0, C.white)}
    ${r(0, 0, 18, h, 0, color)}
    ${c(74, 60, 34, C.blueLight)}
    ${icon('check', 54, 40, 40, color, 2.6)}
    ${tx(128, 56, 32, esc(title), { weight: 800 })}
    ${tx(128, 96, 24, esc(sub), { fill: C.muted, weight: 500 })}
    `,
  )
}

export function insightsChart(name = 'insights-chart') {
  const w = 920,
    h = 470
  const raw = insightsPoints(),
    pts = raw.map(([x, y]) => `${x.toFixed(1)} ${(y - 40).toFixed(1)}`)
  return write(
    name,
    w,
    h,
    `<defs>${shadow('s', 18, 28, 0.15)}${grad('g', '#3fb2ff', '#0f6cbd')}${grad('fill', '#3fb2ff', '#0f6cbd', true)}</defs>
    <g filter="url(#s)">${r(6, 6, w - 12, h - 12, 36, C.white, `stroke="${C.line}" stroke-width="3"`)}</g>
    ${tx(40, 58, 32, 'Application Insights', { weight: 800 })}
    ${c(w - 60, 46, 9, '#2bb673')}${tx(w - 80, 55, 22, 'Live', { fill: '#17865b', weight: 700, anchor: 'end' })}
    ${[0, 1, 2, 3, 4].map((i) => ln(70, 110 + i * 70, 870, 110 + i * 70, '#e8eef7', 2)).join('')}
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => ln(70 + i * 133.3, 110, 70 + i * 133.3, 390, '#f1f5fa', 2)).join('')}
    <polygon points="70 390 ${pts.join(' ')} 870 390" fill="url(#fill)" fill-opacity=".18"/>
    <polyline points="${pts.join(' ')}" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  )
}

export function tierBar(name, label, code, color) {
  const w = 170,
    h = 70
  return write(
    'tierbar-' + name,
    w,
    h,
    `${tx(w / 2, 30, 24, esc(code), { fill: color, weight: 800, anchor: 'middle', ls: 1 })}
    ${tx(w / 2, 60, 26, esc(label), { weight: 700, anchor: 'middle' })}`,
  )
}

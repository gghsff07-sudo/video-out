// Original vector artwork for "Introduction to Container Apps" (white / blue / black theme)
// Run from project root:  node projects/container-apps/container-apps-art.js
import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('projects/container-apps/assets')
fs.mkdirSync(outDir, { recursive: true })

const writeSvg = (name, body, w, h) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n${body}\n</svg>\n`
  fs.writeFileSync(path.join(outDir, name), svg, 'utf8')
  console.log('wrote', path.join('projects/container-apps/assets', name))
}

const BLUE = '#1f4fd8',
  DEEP = '#1230b8',
  SKY = '#4c8dff',
  INK = '#0b1020',
  PALE = '#e6ecff'

const defs = `
  <defs>
    <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${SKY}"/>
      <stop offset="55%" stop-color="${BLUE}"/>
      <stop offset="100%" stop-color="${DEEP}"/>
    </linearGradient>
    <linearGradient id="hi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <filter id="sh" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#1230b8" flood-opacity="0.28"/>
    </filter>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0b1020" flood-opacity="0.12"/>
    </filter>
  </defs>`

// Front-facing shipping container with vertical ribs. (x,y = top-left, w×h)
function containerFront(x, y, w, h, fill, rib, rx = 14) {
  const n = 6,
    gap = w / (n * 1.6 + 0.6)
  let ribs = ''
  for (let i = 0; i < n; i++) {
    const rx0 = x + gap * 0.8 + i * gap * 1.6
    ribs += `<rect x="${rx0.toFixed(1)}" y="${y + h * 0.16}" width="${gap.toFixed(1)}" height="${(h * 0.68).toFixed(1)}" rx="${(gap * 0.45).toFixed(1)}" fill="${rib}"/>`
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>${ribs}`
}

// 1. Hero emblem — blue rounded tile, white container, app tiles popping out
writeSvg(
  'aca-emblem.svg',
  `${defs}
  <rect x="40" y="40" width="360" height="360" rx="96" fill="url(#tile)" filter="url(#sh)"/>
  <rect x="40" y="40" width="360" height="360" rx="96" fill="url(#hi)"/>
  <rect x="52" y="52" width="336" height="336" rx="86" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="3"/>
  ${containerFront(118, 150, 204, 150, '#ffffff', '#c9d7ff', 16)}
  <rect x="118" y="150" width="204" height="34" rx="16" fill="#ffffff"/>
  <rect x="118" y="170" width="204" height="14" fill="#ffffff"/>
  <rect x="300" y="112" width="52" height="52" rx="16" fill="#ffffff"/>
  <rect x="308" y="120" width="36" height="36" rx="11" fill="${DEEP}"/>
  <rect x="356" y="160" width="40" height="40" rx="13" fill="#ffffff" fill-opacity="0.9"/>
  <rect x="363" y="167" width="26" height="26" rx="8" fill="${SKY}"/>
  <circle cx="100" cy="128" r="8" fill="#ffffff" fill-opacity="0.85"/>
  <circle cx="378" cy="112" r="5" fill="#ffffff" fill-opacity="0.7"/>`,
  440,
  440,
)

// 2. Isometric container on transparent, blue faces (for white cards)
writeSvg(
  'aca-container.svg',
  `${defs}
  <ellipse cx="160" cy="232" rx="118" ry="20" fill="#0b1020" fill-opacity="0.10"/>
  <g filter="url(#soft)">
    <polygon points="160,40 268,92 160,144 52,92" fill="#ffffff" stroke="${BLUE}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="52,92 160,144 160,226 52,174" fill="${BLUE}" stroke="${DEEP}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="160,144 268,92 268,174 160,226" fill="${SKY}" stroke="${DEEP}" stroke-width="7" stroke-linejoin="round"/>
    <line x1="160" y1="40" x2="160" y2="144" stroke="${BLUE}" stroke-width="5"/>
    <line x1="52" y1="92" x2="268" y2="92" stroke="${BLUE}" stroke-width="5"/>
    ${[0, 1, 2].map((i) => `<line x1="${80 + i * 27}" y1="${104 + i * 13.5}" x2="${80 + i * 27}" y2="${186 + i * 13.5}" stroke="#ffffff" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round"/>`).join('')}
    ${[0, 1, 2].map((i) => `<line x1="${180 + i * 27}" y1="${134 - i * 13.5}" x2="${180 + i * 27}" y2="${216 - i * 13.5}" stroke="#ffffff" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round"/>`).join('')}
  </g>`,
  320,
  250,
)

// 3. Open container (lid up) — "package your app"
writeSvg(
  'aca-container-open.svg',
  `${defs}
  <ellipse cx="160" cy="248" rx="118" ry="20" fill="#0b1020" fill-opacity="0.10"/>
  <g filter="url(#soft)">
    <polygon points="52,92 160,40 160,120 52,172" fill="#ffffff" stroke="${BLUE}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="160,40 268,92 268,172 160,120" fill="#ffffff" stroke="${BLUE}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="52,92 160,144 160,226 52,174" fill="${BLUE}" stroke="${DEEP}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="160,144 268,92 268,174 160,226" fill="${SKY}" stroke="${DEEP}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="160,144 268,92 160,40 52,92" fill="${PALE}" stroke="${BLUE}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="52,92 160,144 160,120 52,68" fill="#ffffff" stroke="${BLUE}" stroke-width="6" stroke-linejoin="round" opacity="0.96"/>
  </g>
  <g>
    <rect x="122" y="22" width="46" height="46" rx="12" fill="${DEEP}"/>
    <rect x="176" y="4" width="36" height="36" rx="10" fill="${SKY}"/>
    <rect x="96" y="-2" width="28" height="28" rx="9" fill="${INK}"/>
  </g>`,
  320,
  268,
)

// 4. Azure Container Registry style badge (text added as a Text layer on top)
writeSvg(
  'aca-acr.svg',
  `${defs}
  <rect x="20" y="20" width="160" height="160" rx="42" fill="url(#tile)" filter="url(#soft)"/>
  <rect x="20" y="20" width="160" height="160" rx="42" fill="url(#hi)"/>
  ${containerFront(56, 84, 88, 64, '#ffffff', '#c9d7ff', 8)}
  <rect x="56" y="84" width="88" height="14" rx="8" fill="#ffffff"/>
  <circle cx="100" cy="58" r="11" fill="#ffffff"/>`,
  200,
  200,
)

// 5. Stylised whale carrying containers (Docker Hub style, original shapes)
writeSvg(
  'aca-hub.svg',
  `${defs}
  <g filter="url(#soft)">
    <rect x="20" y="20" width="160" height="160" rx="42" fill="#ffffff" stroke="${PALE}" stroke-width="4"/>
    <g fill="${BLUE}">
      <rect x="62" y="58" width="18" height="16" rx="3"/>
      <rect x="82" y="58" width="18" height="16" rx="3"/>
      <rect x="62" y="76" width="18" height="16" rx="3"/>
      <rect x="82" y="76" width="18" height="16" rx="3"/>
      <rect x="102" y="76" width="18" height="16" rx="3"/>
      <rect x="62" y="94" width="18" height="16" rx="3"/>
      <rect x="82" y="94" width="18" height="16" rx="3"/>
      <rect x="102" y="94" width="18" height="16" rx="3"/>
      <rect x="122" y="94" width="18" height="16" rx="3"/>
    </g>
    <path d="M40 114 H150 C168 114 176 104 180 92 C184 104 178 118 166 124 C160 140 140 150 112 150 H72 C54 150 40 136 40 114 Z" fill="${BLUE}"/>
    <rect x="30" y="112" width="14" height="10" rx="5" fill="${SKY}"/>
  </g>`,
  200,
  200,
)

// 6. Dapr hub — hexagon with cube
writeSvg(
  'aca-dapr.svg',
  `${defs}
  <polygon points="120,14 214,68 214,172 120,226 26,172 26,68" fill="url(#tile)" filter="url(#soft)"/>
  <polygon points="120,14 214,68 214,172 120,226 26,172 26,68" fill="url(#hi)"/>
  <polygon points="120,70 160,92 120,114 80,92" fill="#ffffff"/>
  <polygon points="80,92 120,114 120,156 80,134" fill="#ffffff" fill-opacity="0.78"/>
  <polygon points="120,114 160,92 160,134 120,156" fill="#ffffff" fill-opacity="0.55"/>`,
  240,
  240,
)

// 7. Full-canvas soft blue wash (background, very light)
writeSvg(
  'aca-wash.svg',
  `<defs>
    <radialGradient id="a" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${SKY}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${SKY}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="b" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${DEEP}" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="${DEEP}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="140" cy="260" rx="620" ry="560" fill="url(#a)"/>
  <ellipse cx="960" cy="1700" rx="680" ry="600" fill="url(#b)"/>`,
  1080,
  1920,
)

// 8. Blue ring guide (thicker, blue) for orbits
writeSvg(
  'aca-ring.svg',
  `<circle cx="500" cy="500" r="470" fill="none" stroke="${BLUE}" stroke-opacity="0.18" stroke-width="3"/>
   <circle cx="500" cy="500" r="380" fill="none" stroke="${BLUE}" stroke-opacity="0.12" stroke-width="2" stroke-dasharray="10 16"/>`,
  1000,
  1000,
)

// 9. Browser window chrome (white card with three dots and an address bar)
writeSvg(
  'aca-browser.svg',
  `${defs}
  <rect x="8" y="8" width="884" height="564" rx="40" fill="#ffffff" stroke="${PALE}" stroke-width="4" filter="url(#soft)"/>
  <rect x="8" y="8" width="884" height="96" rx="40" fill="#f0f3ff"/>
  <rect x="8" y="70" width="884" height="34" fill="#f0f3ff"/>
  <circle cx="60" cy="56" r="11" fill="${BLUE}" fill-opacity="0.55"/>
  <circle cx="94" cy="56" r="11" fill="${BLUE}" fill-opacity="0.35"/>
  <circle cx="128" cy="56" r="11" fill="${BLUE}" fill-opacity="0.2"/>
  <rect x="176" y="30" width="690" height="52" rx="26" fill="#ffffff" stroke="${PALE}" stroke-width="3"/>`,
  900,
  580,
)

// 10. Developer figure (simple, original): a circle head + body, blue
writeSvg(
  'aca-dev.svg',
  `${defs}
  <circle cx="100" cy="62" r="42" fill="${DEEP}"/>
  <path d="M30 230 C30 160 60 120 100 120 C140 120 170 160 170 230 Z" fill="${BLUE}"/>
  <rect x="70" y="150" width="60" height="44" rx="10" fill="#ffffff" fill-opacity="0.9"/>
  <rect x="78" y="160" width="44" height="8" rx="4" fill="${BLUE}"/>
  <rect x="78" y="174" width="30" height="8" rx="4" fill="${SKY}"/>`,
  200,
  232,
)
console.log('art done')

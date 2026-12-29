// Introduction to Azure App Service · v2 — rebuilt with Nova's full motion vocabulary:
// 3D device shots, 3D cards, pointer clicks, Orbit / Router / Storm graphics, counters,
// area focus, Agent-QA cursors, morphing tiles, motion parts, idle loops and chapter wipes.
// Narration is generated first; every visual beat is timed to the spoken word it illustrates.
import fs from 'node:fs'
import {
  blank, layer, round, sound, narrate, withFlowEnding, atom, agentScene, privateFolder,
} from '../../studio/system/api.js'
import * as A from './art.js'

const C = A.C
const DIR = privateFolder()
const ref = (file) => 'projects/app-service/assets/' + file.split('/').pop()
const VOICE = 'en-US-AndrewNeural',
  RATE = '+2%'
const CAP = { y: 1500, size: 56, font: 'Inter', weight: 600, color: C.ink, highlight: C.blueLight, accent: C.blue }
const LINES = [
  ['hook', 'Every great app needs a home. A place to run, to grow, and to stay online, around the clock.', 1.0],
  ['title', "This is Azure App Service. Let's take a quick tour.", 1.1],
  ['problem', 'Traditionally, hosting a web app meant buying servers, patching operating systems, configuring load balancers, and hoping nothing breaks at two in the morning.', 1.0],
  ['what', "App Service changes that. It's a platform as a service that hosts your web apps, REST APIs, and mobile back ends, without you managing a single server.", 1.0],
  ['use', 'Use it for a company website, a customer portal, a REST API behind your mobile app, or an internal tool.', 1.0],
  ['stack', 'Bring your favorite stack. .NET, Java, Node, Python, or PHP. Or run a custom Docker container on Linux or Windows.', 1.0],
  ['connect', 'Need data? Connect to Azure SQL Database, Cosmos DB, or Blob Storage, and App Service injects the connection string for you.', 1.0],
  ['deploy', 'Deploying is simple. Push your code from GitHub, Visual Studio Code, or the Azure CLI. App Service builds it, runs it, and gives you a live HTTPS URL in seconds.', 1.0],
  ['cicd', 'Connect GitHub Actions, and every commit is built, tested, and deployed automatically.', 1.0],
  ['domain', 'Bring your own domain, get a free managed SSL certificate, and schedule automatic backups.', 1.0],
  ['slots', 'Not ready for prime time? Deploy to a staging slot, test it with real production settings, then swap it into production. Zero downtime, and instant rollback if anything goes wrong.', 1.0],
  ['scale', 'When traffic spikes, App Service scales. Scale up for more power, or scale out to more instances. And with autoscale, it grows and shrinks on its own.', 1.0],
  ['secure', 'Security is built in. HTTPS everywhere, easy authentication, and integration with Azure Key Vault. And with Application Insights, you can watch every request, every failure, and every slow dependency in real time.', 1.0],
  ['plan', "Everything runs inside an App Service plan. That's the set of compute resources that defines your pricing tier, from a free dev tier up to isolated hosting for mission critical workloads.", 1.0],
  ['summary', 'Azure App Service. Focus on your code, and let Azure handle the rest.', 0.6],
]

// ---------- narration first ----------
const scenes = {}
let cursor = 0.7
for (const [id, text, gap] of LINES) {
  const voice = await narrate({ text, start: cursor, engine: 'edge', voice: VOICE, rate: RATE, style: CAP })
  scenes[id] = { id, start: cursor, speech: voice[0], voice, text, gap }
  cursor = round(cursor + voice[0].duration + gap)
}
const ids = LINES.map(([id]) => id)
ids.forEach((id, i) => {
  scenes[id].end = i + 1 < ids.length ? scenes[ids[i + 1]].start : cursor
  scenes[id].next = i + 1 < ids.length ? ids[i + 1] : null
})
const S = Object.fromEntries(Object.values(scenes).map((s) => [s.id, s.start]))
const film = cursor
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '')
function at(scene, word, nth = 0) {
  const s = scenes[scene]
  let found = 0
  for (const cap of s.voice.slice(1)) {
    const words = cap.text.trim().split(/\s+/)
    for (let i = 0; i < words.length; i++)
      if (norm(words[i]) === norm(word)) {
        if (found === nth) return round(cap.start + cap.times[i])
        found++
      }
  }
  console.warn('word not found:', scene, word)
  return s.start
}

// ---------- layer helpers ----------
const layers = []
const put = (type, a, dur, opts = {}) => {
  const l = layer(type, round(a), { duration: round(Math.max(1 / 30, dur)), ...opts })
  layers.push(l)
  return l
}
const art = (file, a, dur, x, y, width, opts = {}) =>
  put('Vector', a, dur, { art: ref(file), text: file.split('/').pop(), x, y, width, ...opts })
const artTop = (file, w, h, a, dur, x, top, width, opts = {}) =>
  art(file, a, dur, x, top + (h * width) / w / 2, width, opts)
const text = (a, dur, y, str, opts = {}) => put('Text', a, dur, { text: str, y, ...opts })
const box = (a, dur, x, y, w, h, fill, radius = 0, opts = {}) =>
  put('Box', a, dur, { x, y, width: w, height: h, fill, radius, shadow: false, ...opts })
const fx = (name, t, gain = 0.18) => layers.push(sound(name, round(t), gain))
const until = (id, extra = 0) => scenes[id].end - (scenes[id].next ? 0 : 0.4) + extra
const stay = (id, a, extra = 0) => until(id, extra) - a
const title = (id, str, y = 400, opts = {}) =>
  text(S[id] - 0.1, stay(id, S[id] - 0.1), y, str, {
    font: 'Montserrat', weight: 800, size: 62, color: C.ink, effect: 'Rise', exit: 'Fade', ...opts,
  })
const pill = (a, dur, y, str, fill, color, opts = {}) =>
  text(a, dur, y, str, { size: 30, weight: 800, pad: 20, radius: 48, fill, color, shadow: true, effect: 'Pop', width: 420, ...opts })
const section = (id, index, label) => {
  const a = S[id] - 0.15
  text(a, stay(id, a), 236, `${index}  ·  ${label}`, {
    x: 290, width: 420, align: 'left', size: 24, weight: 700, color: C.muted, tracking: 2, font: 'Inter', effect: 'Fade', exit: 'Fade', screen: true,
  })
}
// cursor that travels and clicks (Control glyph), timed in clip-relative seconds
const cursorClick = (a, dur, color, path, opts = {}) =>
  put('Control', a, dur, {
    glyph: 'Arrow', width: 112, color, effect: 'Fade', exit: 'Fade', x: path[0][1], y: path[0][2],
    keys: path.map(([t, x, y, scale]) => ({ t: round(t), x, y, ...(scale ? { scale } : {}) })), ...opts,
  })
const clickKeys = (t, x, y) => [
  [t - 0.6, x + 180, y + 220, 1], [t - 0.12, x, y, 1], [t, x, y, 0.76], [t + 0.12, x, y, 1.06], [t + 0.3, x, y, 1],
]

// ---------- artwork ----------
const cloud = A.cloudMark(),
  appWin = A.appWindow(),
  platform = A.platformPanel(),
  screenApp = ref(A.root + 'screen-app.png'),
  screenPhone = ref(A.root + 'screen-phone.png')

// ---------- global chrome ----------
const total = film + 4.6
const drift = (x0, y0, x1, y1, d, fill, w) =>
  box(0, d, x0, y0, w, w, fill, w / 2, { effect: 'None', exit: 'None', ease: 'Linear', keys: [{ t: 0, x: x0, y: y0 }, { t: round(d / 2), x: x1, y: y1 }, { t: round(d), x: x0, y: y0 }] })
drift(1040, 120, 990, 190, film - 0.4, '#f3f8fd', 620)
drift(40, 1760, 110, 1700, film - 0.4, '#f8f5fd', 540)
box(0, total, 540, 1878, 960, 6, '#e8eef7', 3, { screen: true, effect: 'None', exit: 'None' })
box(0, total, 60, 1878, 2, 6, C.blue, 3, {
  screen: true, effect: 'None', exit: 'None', ease: 'Linear',
  keys: [{ t: 0, x: 60, width: 2 }, { t: film - 0.4, x: 540, width: 960 }],
})
text(S.title, film - 0.4 - S.title, 236, 'Azure App Service', {
  x: 790, width: 420, align: 'right', size: 24, weight: 700, color: '#9fb3d9', font: 'Inter', effect: 'Fade', exit: 'Fade', screen: true,
})

// ---------- 1 · hook: the app on a phone that turns to landscape ----------
{
  const id = 'hook',
    s = S[id],
    d = stay(id, 0)
  section(id, '01', 'THE PROBLEM')
  const t1 = 0.15
  text(t1, stay(id, t1), 400, 'Every great app', { font: 'Montserrat', weight: 800, size: 72, color: C.ink, effect: 'Rise', exit: 'Lift' })
  text(t1 + 0.2, stay(id, t1 + 0.2), 495, 'needs a home.', { font: 'Montserrat', weight: 800, size: 72, color: C.blue, effect: 'Rise', exit: 'Lift' })
  fx('sweep', t1, 0.14)
  // 3D phone: portrait screen, one full turn, landscape screen
  put('Product3D', 0, d, {
    shot: 'Phone', art: screenApp, satellites: [null, screenPhone, screenApp], color: C.blue, backdrop: '#ffffff',
    environment: false, details: false, text: 'App\nMy App\nOpen', cycle: round(d), width: 1080, y: 1150, scale: 0.72, effect: 'Pop', exit: 'Shrink',
    keys: [{ t: 0, scale: 0.72 }, { t: round(d), scale: 0.76 }],
  })
  fx('pop', 0.05, 0.22)
  fx('sweep', 2.6, 0.2)
  // run · grow · around the clock
  const feats = [
    ['Globe', 'run', 'Runs anywhere', C.blue, 190],
    ['Chart', 'grow', 'Grows on demand', C.purple, 540],
    ['Clock', 'clock', 'Online 24/7', C.blue, 890],
  ]
  for (const [glyph, word, label, color, x] of feats) {
    const a = at(id, word) - 0.2
    put('Icon', a, stay(id, a), { icon: glyph, width: 120, fill: C.white, color, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x, y: 690, keys: [{ t: 0, y: 690 }, { t: 1.2, y: 678 }, { t: 2.4, y: 690 }] })
    text(a + 0.1, stay(id, a + 0.1), 780, label, { x, width: 300, size: 26, weight: 700, color: C.ink, font: 'Inter', effect: 'Fade', exit: 'Fade' })
    fx('pop', a + 0.05, 0.16)
  }
  put('Camera', 0, d, { x: 540, y: 960, scale: 1, keys: [{ t: 0, x: 540, y: 960, scale: 1 }, { t: 2.4, x: 540, y: 1000, scale: 1.05 }, { t: round(d), x: 540, y: 980, scale: 1.03 }] })
}

// ---------- 2 · title: fragments arrive from both sides ----------
{
  const id = 'title',
    s = S[id],
    a = s - 0.2
  section(id, '02', 'INTRODUCTION')
  fx('sweep', a, 0.18)
  art(cloud, a, stay(id, a), 540, 640, 380, { effect: 'Zoom', exit: 'Lift', loop: 'Breathe', amount: 2, period: 2.6 })
  fx('pop', a + 0.1, 0.22)
  // glass spheres drifting at the corners
  put('Image', a + 0.2, stay(id, a + 0.2), { src: 'assets/visuals/nova-sphere.svg', text: 'Glass sphere', x: 150, y: 560, width: 170, radius: 0, opacity: 0.55, effect: 'Fade', exit: 'Fade', keys: [{ t: 0, y: 560 }, { t: 3, y: 530 }] })
  put('Image', a + 0.4, stay(id, a + 0.4), { src: 'assets/visuals/nova-sphere.svg', text: 'Glass sphere', x: 930, y: 760, width: 110, radius: 0, opacity: 0.45, effect: 'Fade', exit: 'Fade', keys: [{ t: 0, y: 760 }, { t: 3, y: 790 }] })
  const tb = a + 0.55
  text(tb, stay(id, tb), 910, 'Azure', { font: 'Montserrat', weight: 800, size: 124, color: C.blue, tracking: -4, effect: 'None', exit: 'Lift', keys: [{ t: 0, x: -260, opacity: 0 }, { t: 0.12, opacity: 1 }, { t: 0.62, x: 540 }, { t: 0.72, x: 528 }, { t: 0.86, x: 540 }] })
  text(tb + 0.1, stay(id, tb + 0.1), 1040, 'App Service', { font: 'Montserrat', weight: 800, size: 118, gradient: true, color: C.blue, endColor: C.purple, tracking: -4, effect: 'None', exit: 'Lift', keys: [{ t: 0, x: 1400, opacity: 0 }, { t: 0.12, opacity: 1 }, { t: 0.7, x: 540 }, { t: 0.8, x: 552 }, { t: 0.94, x: 540 }] })
  fx('stamp', tb + 0.7, 0.22)
  // light trails behind the words
  for (const [i, y] of [900, 1050].entries()) {
    const right = i === 0
    box(tb + 0.2, 1.6, 540, y, 420, 6, right ? `linear-gradient(90deg, transparent, ${C.blue})` : `linear-gradient(270deg, transparent, ${C.purple})`, 3, {
      angle: -4, effect: 'Fade', exit: 'Fade', keys: [{ t: 0, x: right ? -200 : 1280, opacity: 0.9 }, { t: 0.7, x: 540, opacity: 0.9 }, { t: 1.5, x: right ? 1280 : -200, opacity: 0 }],
    })
  }
  for (const [x, y, sz, dt, col] of [[214, 820, 70, 0.85, C.blue], [880, 1120, 54, 1.0, C.purple], [820, 840, 40, 1.2, C.blue]]) {
    text(tb + dt, stay(id, tb + dt), y, '✦', { x, width: sz * 1.5, size: sz, color: col, font: 'System', effect: 'Pop', exit: 'Fade', keys: [{ t: 0.3, angle: 70, scale: 0.7 }, { t: 1.3, angle: 170, scale: 1.15 }, { t: 2.6, angle: 270, scale: 0.85 }] })
  }
  const rule = tb + 1.1
  box(rule, stay(id, rule), 540, 1120, 10, 10, C.purple, 5, { effect: 'Fade', exit: 'Fade', keys: [{ t: 0, width: 10 }, { t: 0.5, width: 260 }] })
  const sub = at(id, 'tour') - 0.3
  text(sub, stay(id, sub), 1210, 'A quick tour', { size: 42, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('click', sub, 0.14)
}

// ---------- 3 · the old way: cards pile up, alerts storm in ----------
{
  const id = 'problem',
    s = S[id],
    t2 = at(id, 'two') - 0.1
  section(id, '03', 'THE OLD WAY')
  title(id, 'Hosting the old way')
  // alert storm sits behind the cards and explodes at 2 a.m.
  put('Storm', t2 - 0.1, until(id) - t2 + 0.1, { text: 'Alert!', color: C.red, width: 1080, count: 26, speed: 1.6, x: 540, y: 760, exit: 'Fade' })
  fx('rush', t2 - 0.05, 0.2)
  const cards = [
    ['Buy servers', 'Hardware, racks, cooling', 'buying', 560, -3],
    ['Patch the OS', 'Every. Single. Update.', 'patching', 730, 2.5],
    ['Load balancers', 'Configure, then reconfigure', 'load', 900, -2],
  ]
  const cardLayers = cards.map(([label, sub, word, y, angle]) => {
    const a = at(id, word) - 0.25
    const l = art(A.serverCard(label, sub), a, t2 + 2.0 - a, 540, y, 560, { effect: 'Slide', exit: 'Shrink', angle, keys: [{ t: 0, x: 540, angle }] })
    fx('click', a + 0.05, 0.2)
    return { l, a, angle }
  })
  // the 2 a.m. moment: blur the pile, keep the alarm sharp
  put('Focus', t2, until(id) - t2, { width: 660, height: 560, x: 540, y: 730, blur: 9, radius: 40, effect: 'Fade', exit: 'Fade' })
  art(A.clockAlert(), t2, until(id) - t2, 250, 1215, 270, { effect: 'Pop', exit: 'Fade', keys: [{ t: 0.3, scale: 1 }, { t: 0.45, scale: 1.1 }, { t: 0.6, scale: 1 }] })
  fx('notify', t2 + 0.05, 0.22)
  art(A.alertBanner('Server down at 2:00 AM'), t2 + 0.35, until(id) - t2 - 0.35, 665, 1215, 540, { effect: 'Slide', exit: 'Fade' })
  fx('stamp', t2 + 0.4, 0.22)
  put('Glow', t2, 1.5, { color: C.red, opacity: 0.5, width: 1080, height: 1920, y: 960, effect: 'None', exit: 'None', keys: [{ t: 0, opacity: 0 }, { t: 0.25, opacity: 0.55 }, { t: 1.1, opacity: 0 }] })
  put('Camera', t2, until(id) - t2, { x: 540, y: 960, scale: 1, keys: [{ t: 0, x: 540, y: 960, scale: 1 }, { t: 0.35, x: 520, y: 1000, scale: 1.06 }, { t: 2.4, x: 540, y: 960, scale: 1 }] })
  for (const { l, a, angle } of cardLayers) {
    const rel = round(t2 - a)
    l.keys = [
      { t: 0, x: 540, angle },
      { t: 0.1, x: 540 + angle * 2, angle },
      { t: rel, x: 540 + angle * 2, angle },
      ...[6, -6, 4, -3, 0].map((dx, k) => ({ t: round(rel + k * 0.08), x: 540 + dx + angle * 2, angle: angle + [1.5, -1.5, 1, -0.6, 0][k] })),
    ]
  }
}

// ---------- 4 · what it is: the platform and everything orbiting it ----------
{
  const id = 'what',
    s = S[id],
    a = s - 0.15
  section(id, '04', 'WHAT IS APP SERVICE')
  art(platform, a, stay(id, a), 540, 480, 940, { effect: 'Rise', exit: 'Lift' })
  fx('sweep', a, 0.2)
  fx('stamp', a + 0.25, 0.2)
  const o = at(id, 'hosts') - 0.3
  put('Orbit', o, stay(id, o), {
    icon: 'Cloud', art: ref(cloud), width: 900, color: C.blue, effect: 'Pop', exit: 'Shrink', x: 540, y: 1010, speed: 1,
    text: 'Web apps\nREST APIs\nMobile back ends\n.NET\nJava\nPython\nDocker\nGitHub\nSQL Database\nKey Vault',
  })
  fx('sweep', o, 0.18)
  // zero servers: blur the orbit, land a sharp callout in the middle
  const z = at(id, 'without') - 0.1
  put('Focus', z, stay(id, z), { width: 920, height: 820, x: 540, y: 1010, blur: 10, radius: 60, effect: 'Fade', exit: 'Shrink' })
  fx('lock', z, 0.2)
  text(z + 0.15, stay(id, z + 0.15), 1010, 'Zero servers', { font: 'Montserrat', weight: 800, size: 64, color: C.ink, effect: 'Pop', exit: 'Shrink', width: 700 })
  text(z + 0.3, stay(id, z + 0.3), 1080, 'to manage', { font: 'Montserrat', weight: 800, size: 64, color: C.blue, effect: 'Pop', exit: 'Shrink', width: 700 })
  fx('stamp', z + 0.3, 0.22)
}

// ---------- 5 · use cases: icons fan out from the cloud ----------
{
  const id = 'use',
    s = S[id],
    a = s - 0.15
  section(id, '05', 'USE CASES')
  title(id, 'What can you host?')
  art(cloud, a, stay(id, a), 540, 560, 200, { effect: 'Pop', exit: 'Shrink', loop: 'Breathe', amount: 2, period: 2.4 })
  fx('pop', a + 0.05, 0.18)
  const uses = [
    ['globe', 'Company website', 'Marketing site, blog', 'website', 250, 760, -10, C.blue, C.blueLight],
    ['user', 'Customer portal', 'Sign-in, dashboards', 'portal', 830, 760, 10, C.purple, C.purpleLight],
    ['code', 'REST API', 'Back end for any client', 'rest', 250, 1130, 8, C.purple, C.purpleLight],
    ['sliders', 'Internal tool', 'Admin, reports, automation', 'internal', 830, 1130, -8, C.blue, C.blueLight],
  ]
  for (const [icon, t1, t2, word, x, y, angle, color, lite] of uses) {
    const t = at(id, word) - 0.25
    art(A.usageCard(icon === 'sliders' ? 'tool' : icon, t1, t2, icon, color, lite), t, stay(id, t), x, y, 420, {
      effect: 'Pop', exit: 'Shrink', angle,
      keys: [{ t: 0, x: 540, y: 640, scale: 0.3, angle: 0, opacity: 0 }, { t: 0.12, opacity: 1 }, { t: 0.55, x, y, scale: 1.04, angle }, { t: 0.75, x, y, scale: 1, angle }],
    })
    fx('pop', t + 0.05, 0.16)
  }
}

// ---------- 6 · runtimes: a cursor visits each stack, then containers ----------
{
  const id = 'stack',
    s = S[id],
    a = s - 0.15
  section(id, '06', 'RUNTIMES')
  title(id, 'Your stack, your choice', 380)
  const langs = [
    ['net', '.NET', 'C# · ASP.NET', C.blue, 'net', 280, 610],
    ['java', 'Java', 'Spring · Tomcat', C.purple, 'java', 540, 610],
    ['node', 'JS', 'Node.js', C.blue, 'node', 800, 610],
    ['python', 'Py', 'Python · Django', C.purple, 'python', 410, 920],
    ['php', 'PHP', 'Laravel', C.blue, 'php', 670, 920],
  ]
  const dk = at(id, 'docker') - 0.2
  const path = []
  for (const [name, big, sub, color, word, x, y] of langs) {
    const t = at(id, word) - 0.2
    path.push([t - 0.35, x + 60, y + 60], [t, x + 60, y + 60, 0.8], [t + 0.12, x + 60, y + 60, 1.05], [t + 0.3, x + 60, y + 60, 1])
    const shrink = dk - t
    art(A.langTile(name, big, sub, color), t, stay(id, t), x, y, 290, {
      effect: 'Pop', exit: 'Shrink',
      keys: [{ t: 0, x, y, scale: 1 }, { t: round(shrink), x, y, scale: 1 }, { t: round(shrink + 0.5), x: 300 + (x - 540) * 0.52, y: 530 + (y - 610) * 0.5, scale: 0.46 }],
    })
    fx('pop', t + 0.05, 0.16)
    fx('click', t, 0.12)
  }
  const cur0 = path[0][0] - 0.1
  cursorClick(cur0, dk - cur0 - 0.3, C.ink, path.map(([t, x, y, sc]) => [round(t - cur0), x, y, sc]), { exit: 'Shrink' })
  art(A.container(), dk, stay(id, dk), 540, 930, 440, { effect: 'Rise', exit: 'Shrink', loop: 'Float', amount: 10, period: 2.8 })
  fx('pop', dk + 0.1, 0.2)
  const lin = at(id, 'linux') - 0.1,
    win = at(id, 'windows') - 0.1
  art(A.osToggle('linux'), lin, win - lin, 540, 1160, 400, { effect: 'Fade', exit: 'Fade' })
  art(A.osToggle('windows'), win, stay(id, win), 540, 1160, 400, { effect: 'Fade', exit: 'Shrink' })
  fx('click', lin, 0.16)
  cursorClick(lin - 0.2, stay(id, lin - 0.2), C.ink, [[0, 860, 1300], [0.3, 700, 1170], ...clickKeys(win - lin + 0.1, 640, 1160)])
  fx('click', win, 0.18)
}

// ---------- 7 · connect to data: router with live traffic ----------
{
  const id = 'connect',
    s = S[id],
    a = s - 0.15,
    conn = at(id, 'connection') - 0.3
  section(id, '07', 'DATA CONNECTIONS')
  title(id, 'Connect to your data')
  const r = at(id, 'sql') - 0.5
  put('Router', r, stay(id, r), { icon: 'Route', art: ref(cloud), text: 'Azure SQL\nCosmos DB\nBlob Storage', width: 960, color: C.blue, effect: 'Pop', exit: 'Shrink', x: 540, y: 820, speed: 1 })
  fx('sweep', r, 0.18)
  for (const w of ['sql', 'cosmos', 'blob']) fx('pop', at(id, w), 0.14)
  box(conn, stay(id, conn), 540, 1200, 820, 110, '#0d1b3a', 26, { effect: 'Pop', exit: 'Shrink', shadow: true })
  text(conn + 0.2, stay(id, conn + 0.2), 1238, 'SQLCONNSTR_Db  =  "Server=••••••;Database=••••••"', { size: 25, weight: 600, color: '#cfe6ff', font: 'Inter', effect: 'Type', exit: 'Shrink', width: 780 })
  fx('type', conn + 0.2, 0.12)
  fx('lock', conn + 2.1, 0.18)
  text(conn + 0.2, stay(id, conn + 0.2), 1300, 'Injected as an app setting — never hard-coded', { size: 24, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
}

// ---------- 8 · deploy: press the button, card confirms, URL types in ----------
{
  const id = 'deploy',
    s = S[id],
    a = s - 0.15
  section(id, '08', 'DEPLOYMENT')
  title(id, 'Deploy in seconds')
  art(A.editor(), a, stay(id, a), 540, 630, 520, { effect: 'Rise', exit: 'Lift' })
  fx('type', a + 0.1, 0.16)
  const srcs = [
    ['github', 'GitHub', 'branch', 'github', 190, C.ink],
    ['vscode', 'VS Code', 'code', 'visual', 540, C.blue],
    ['cli', 'Azure CLI', 'terminal', 'cli', 890, C.blue],
  ]
  for (const [name, label, icon, word, x, color] of srcs) {
    const t = at(id, word) - 0.25
    art(A.sourceBadge(name, label, icon, color), t, stay(id, t), x, 880, 290, { effect: 'Pop', exit: 'Shrink' })
    fx('pop', t + 0.05, 0.16)
  }
  // the Deploy button and a pointer pressing it
  const b = at(id, 'builds') - 0.1
  layers.push(atom('Button', b - 0.6, { text: 'Deploy →', x: 540, y: 1000, duration: stay(id, b - 0.6), fill: C.blue, effect: 'Pop', exit: 'Shrink', move: null }))
  fx('pop', b - 0.55, 0.16)
  put('Pointer', b - 0.9, 1.8, { text: 'You', color: C.purple, x: 600, y: 1010, clickAt: 0.9, effect: 'Fade', exit: 'Fade', keys: [{ t: 0, x: 900, y: 1250 }, { t: 0.75, x: 600, y: 1010 }, { t: 1.1, x: 610, y: 1010 }, { t: 1.6, x: 760, y: 1120 }] })
  fx('click', b, 0.22)
  // build → run → live
  art(A.arrowDown('deploy'), b, 1.2, 540, 1085, 40, { effect: 'Fade', exit: 'Fade' })
  fx('sweep', b + 0.1, 0.18)
  art(cloud, b + 0.35, stay(id, b + 0.35), 420, 1230, 190, { effect: 'Pop', exit: 'Shrink', loop: 'Breathe', amount: 2, period: 2 })
  fx('pop', b + 0.4, 0.18)
  const u = at(id, 'url') - 0.5
  put('Card3D', u - 0.2, stay(id, u - 0.2), { face: 'Message', art: ref(A.cardFace('Deployed', 'Just now · build 128', C.blue, 'deployed')), text: 'Deployed', color: C.blue, width: 430, x: 720, y: 1240, yaw: -16, pitch: 6, effect: 'Pop', exit: 'Shrink', keys: [{ t: 0, yaw: -28, pitch: 10, x: 760 }, { t: 2.6, yaw: 14, pitch: -6, x: 700 }] })
  fx('notify', u, 0.2)
  art(A.urlBar(), u + 0.2, stay(id, u + 0.2), 540, 1375, 880, { effect: 'Slide', exit: 'Lift' })
  text(u + 0.5, stay(id, u + 0.5), 1383, 'my-app.azurewebsites.net', { x: 540, width: 480, align: 'left', size: 27, weight: 600, color: C.ink, font: 'Inter', effect: 'Type', exit: 'Lift' })
  fx('type', u + 0.5, 0.12)
}

// ---------- 9 · CI/CD: GitHub Actions checks with reviewer cursors ----------
{
  const id = 'cicd',
    s = S[id],
    a = s - 0.15
  section(id, '09', 'CI / CD')
  const g = a + 0.1
  box(g, 1.45, 540, 900, 440, 86, '#0d1b3a', 26, { effect: 'Pop', exit: 'Shrink', shadow: true })
  text(g + 0.15, 1.3, 912, 'git push origin main', { size: 30, weight: 600, color: '#cfe6ff', font: 'Inter', effect: 'Type', exit: 'Shrink' })
  fx('type', g + 0.15, 0.14)
  const qa = agentScene('Agent QA', 0, { agent: 'CI pipeline', checks: ['Build', 'Test', 'Deploy', 'Verify'], backdrop: false, withSound: false })
  const q0 = s + 1.3,
    k = 0.82,
    sc = 0.8
  for (const l of qa) {
    if (l.text === 'Internal QA') l.text = 'GitHub Actions'
    if (l.text === 'Testing') l.text = 'Running checks'
    if (l.text === '4 of 4 passed') l.color = C.blue
    if (l.text === 'Ready to launch') { l.text = 'Deployed to production'; l.fill = C.blue }
    if (l.type === 'Icon' && l.icon === 'Check') l.fill = C.blue
    if (l.type === 'Pointer') l.text = 'CI'
    if (l.text === 'Chat panel') l.fill = 'linear-gradient(#ffffff,#f3f8fd 50%,#d7e3f2)'
    if (l.text === 'Backdrop') l.hidden = true
    // compress time to 0.82 and scale the composition to 86% around the canvas centre
    const rel = l.start * k
    l.start = round(q0 + rel)
    l.duration = round(until(id) - l.start)
    if (l.clickAt != null) l.clickAt = round(l.clickAt * k)
    const mapY = (y) => round(880 + (y - 960) * sc),
      mapX = (x) => round(540 + (x - 540) * sc),
      sz = (v) => Math.round(v * sc)
    if (Number.isFinite(l.x)) l.x = mapX(l.x)
    if (Number.isFinite(l.y)) l.y = mapY(l.y)
    for (const key of l.keys || []) {
      key.t = round(key.t * k)
      if (Number.isFinite(key.x)) key.x = mapX(key.x)
      if (Number.isFinite(key.y)) key.y = mapY(key.y)
    }
    if (Number.isFinite(l.width)) l.width = sz(l.width)
    if (Number.isFinite(l.height)) l.height = sz(l.height)
    if (Number.isFinite(l.size)) l.size = sz(l.size)
    if (l.pad) l.pad = sz(l.pad)
    layers.push(l)
  }
  for (const t of [2.04, 2.8, 3.55, 4.45]) fx('pop', q0 + t * k + 0.09, 0.12)
  fx('notify', q0 + 4.57 * k, 0.16)
}

// ---------- 10 · domain, SSL, backups: the site on every screen ----------
{
  const id = 'domain',
    s = S[id],
    a = s - 0.15,
    ssl = at(id, 'ssl') - 0.25,
    backups = at(id, 'backups') - 0.3
  section(id, '10', 'DOMAIN · SSL · BACKUPS')
  title(id, 'Your domain, secured')
  box(a, stay(id, a), 540, 560, 860, 96, C.white, 48, { effect: 'Pop', exit: 'Shrink', shadow: true })
  put('Icon', a + 0.1, stay(id, a + 0.1), { icon: 'Globe', width: 48, fill: C.bluePale, color: C.muted, radius: 500, x: 190, y: 560, effect: 'Fade', exit: 'Shrink' })
  text(a + 0.25, stay(id, a + 0.25), 572, 'www.contoso.com', { x: 620, width: 720, align: 'left', size: 34, weight: 600, color: C.ink, font: 'Inter', effect: 'Type', exit: 'Shrink' })
  fx('type', a + 0.25, 0.12)
  // the same site morphs from a phone screen to a desktop window
  put('Tile', ssl - 0.2, stay(id, ssl - 0.2), { art: screenApp, x: 540, y: 1180, width: 230, height: 400, radius: 34, shade: 0, effect: 'Pop', exit: 'Shrink', keys: [{ t: 0, width: 230, height: 400, radius: 34 }, { t: 1.0, width: 560, height: 416, radius: 22 }] })
  put('Icon', ssl, 0.6, { icon: 'Lock', width: 90, fill: C.purple, color: C.white, radius: 500, x: 540, y: 1180, shadow: true, effect: 'Pop', exit: 'Shrink', keys: [{ t: 0.3, scale: 1 }, { t: 0.5, scale: 1.4 }, { t: 0.6, scale: 1.6, opacity: 0 }] })
  const rows = [
    ['domain', 'Custom domain', 'Map any domain you own', 'check', a + 0.3, C.blue],
    ['ssl', 'Free managed SSL', 'Certificate issued and renewed for you', 'lock', ssl, C.purple],
    ['backup', 'Automatic backups', 'Scheduled snapshots of app and database', 'clock', backups, C.blue],
  ]
  rows.forEach(([name, t1, t2, glyph, t, color], i) => {
    const y = 720 + i * 130
    put('Icon', t, stay(id, t), { icon: glyph === 'lock' ? 'Lock' : glyph === 'clock' ? 'Clock' : 'Check', width: 84, fill: color, color: C.white, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x: 180, y })
    text(t + 0.08, stay(id, t + 0.08), y - 12, t1, { x: 580, width: 700, align: 'left', size: 34, weight: 800, color: C.ink, font: 'Inter', effect: 'Slide', exit: 'Shrink' })
    text(t + 0.16, stay(id, t + 0.16), y + 32, t2, { x: 580, width: 700, align: 'left', size: 24, weight: 500, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
    fx('pop', t + 0.05, 0.16)
  })
  fx('stamp', ssl + 0.05, 0.18)
}

// ---------- 11 · deployment slots: press Swap ----------
{
  const id = 'slots',
    s = S[id],
    a = s - 0.15,
    end = until(id),
    xl = 300,
    xr = 780
  section(id, '11', 'DEPLOYMENT SLOTS')
  title(id, 'Deployment slots', 380)
  const staging = at(id, 'staging') - 0.3,
    swap = at(id, 'swap') - 0.1,
    back = at(id, 'rollback') - 0.1,
    test = at(id, 'test') - 0.1
  const slotCard = (x, name, fill, color, t) => {
    box(t, end - t, x, 760, 400, 230, fill, 36, { effect: 'Pop', exit: 'Shrink', shadow: true })
    text(t + 0.1, end - t - 0.1, 700, name, { x, width: 360, size: 36, weight: 800, color, font: 'Inter', effect: 'Fade', exit: 'Shrink' })
  }
  slotCard(xl, 'Production', C.blue, C.white, a)
  fx('pop', a + 0.05, 0.2)
  slotCard(xr, 'Staging', C.purpleLight, C.purple, staging)
  fx('pop', staging + 0.05, 0.2)
  const version = (str, color, t, x, untilSwap) =>
    text(t, (untilSwap ? swap + 0.35 : end) - t, 820, str, { x, width: 360, size: 56, weight: 800, color, font: 'Montserrat', effect: 'Pop', exit: untilSwap ? 'Fade' : 'Shrink' })
  version('v1.0', C.white, a + 0.3, xl, true)
  version('v1.1', C.purple, staging + 0.3, xr, true)
  version('v1.1', C.white, swap + 0.4, xl, false)
  version('v1.0', C.purple, swap + 0.4, xr, false)
  box(staging - 0.6, 0.7, 540, 500, 40, 40, C.purple, 12, { effect: 'Pop', exit: 'Shrink', shadow: true, keys: [{ t: 0, x: 540, y: 500 }, { t: 0.55, x: xr, y: 680 }] })
  fx('sweep', staging - 0.6, 0.16)
  put('Icon', test, swap - test, { icon: 'Check', width: 70, fill: C.purple, color: C.white, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x: xr + 150, y: 670 })
  text(test + 0.1, swap - test - 0.1, 940, 'Tested with production settings', { size: 26, weight: 600, color: C.purple, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('pop', test, 0.16)
  // Swap button + pointer press
  layers.push(atom('Button', test + 0.2, { text: 'Swap  ⇄', x: 540, y: 560, duration: swap - test - 0.1, fill: C.purple, effect: 'Pop', exit: 'Shrink', move: null }))
  put('Pointer', swap - 1.1, 1.5, { text: 'You', color: C.blue, x: 590, y: 570, clickAt: 1.0, effect: 'Fade', exit: 'Fade', keys: [{ t: 0, x: 900, y: 460 }, { t: 0.85, x: 590, y: 570 }, { t: 1.2, x: 600, y: 575 }, { t: 1.5, x: 540, y: 640 }] })
  art(A.swapArrows(), swap, end - swap, 540, 760, 130, { effect: 'Pop', exit: 'Shrink', keys: [{ t: round(back - swap + 0.4), angle: 0 }, { t: round(back - swap + 0.7), angle: 180 }] })
  fx('click', swap, 0.22)
  fx('sweep', swap + 0.25, 0.22)
  text(swap + 0.9, end - swap - 0.9, 960, 'v1.1 is now live in production', { size: 26, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  const zero = at(id, 'zero') - 0.1
  pill(zero, end - zero, 1040, 'Zero downtime', C.blue, C.white, { size: 32, pad: 26, width: 420 })
  fx('stamp', zero + 0.05, 0.2)
  pill(back, end - back, 1150, 'Instant rollback', C.red, C.white, { size: 32, pad: 26, width: 420 })
  fx('click', back + 0.05, 0.2)
}

// ---------- 12 · scaling: request storm, router, autoscale counter ----------
{
  const id = 'scale',
    s = S[id],
    a = s - 0.15,
    end = until(id),
    sp = at(id, 'spikes') - 0.1,
    up = at(id, 'up') - 0.1,
    out = at(id, 'out') - 0.1,
    auto = at(id, 'autoscale') - 0.1
  section(id, '12', 'SCALING')
  title(id, 'Scale with confidence')
  put('Storm', sp, 3.2, { text: 'GET /', color: C.blue, width: 1080, count: 28, speed: 1.5, x: 540, y: 900, exit: 'Fade' })
  fx('rush', sp, 0.18)
  put('Router', sp + 0.5, end - sp - 0.5, { icon: 'Route', art: ref(cloud), text: 'Instance 1\nInstance 2\nInstance 3', width: 900, color: C.blue, effect: 'Pop', exit: 'Lift', x: 540, y: 820, speed: 1.2 })
  fx('sweep', sp + 0.5, 0.18)
  text(up, out - up, 1210, 'Scale up  ·  more CPU & memory', { size: 28, weight: 700, color: C.blue, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('sweep', up, 0.18)
  text(out + 0.1, auto - out - 0.1, 1210, 'Scale out  ·  more instances', { size: 28, weight: 700, color: C.purple, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('pop', out + 0.1, 0.16)
  pill(auto, end - auto, 1210, 'Autoscale', C.purple, C.white, { size: 30, pad: 20, width: 300 })
  fx('notify', auto + 0.05, 0.2)
  put('Counter', auto + 0.3, end - auto - 0.3, { text: 'Instances', from: 1, to: 4, size: 60, width: 420, x: 540, y: 1330, color: C.ink, fill: C.bluePale, radius: 30, pad: 24, shadow: true, effect: 'Pop', exit: 'Shrink', speed: 1 })
  put('Camera', out, end - out, { x: 540, y: 960, scale: 1, keys: [{ t: 0, x: 540, y: 960, scale: 1 }, { t: 0.6, x: 540, y: 950, scale: 0.95 }, { t: 2.2, x: 540, y: 950, scale: 0.95 }] })
}

// ---------- 13 · security & monitoring ----------
{
  const id = 'secure',
    s = S[id],
    a = s - 0.15,
    end = until(id),
    https = at(id, 'https') - 0.2,
    auth = at(id, 'authentication') - 0.3,
    vault = at(id, 'vault') - 0.25,
    ins = at(id, 'insights') - 0.3
  section(id, '13', 'SECURITY & MONITORING')
  const t1 = title(id, 'Secure by default', 400)
  t1.duration = round(ins - (S[id] - 0.1))
  text(ins + 0.2, end - ins - 0.2, 400, 'Monitor everything', { font: 'Montserrat', weight: 800, size: 62, color: C.ink, effect: 'Rise', exit: 'Fade' })
  art(A.shield(), https, ins - https + 0.3, 235, 790, 350, { effect: 'Pop', exit: 'Shrink', loop: 'Breathe', amount: 2, period: 2.4 })
  fx('stamp', https + 0.05, 0.2)
  art(A.loginCard(), auth, ins - auth + 0.3, 805, 790, 490, { effect: 'Pop', exit: 'Shrink' })
  fx('pop', auth + 0.05, 0.18)
  art(A.keyVault(), vault, ins - vault + 0.3, 540, 1140, 270, { effect: 'Pop', exit: 'Shrink', loop: 'Float', amount: 8, period: 2.6 })
  fx('pop', vault + 0.05, 0.18)
  art(A.insightsChart(), ins, end - ins, 540, 790, 900, { effect: 'Rise', exit: 'Lift' })
  fx('sweep', ins, 0.2)
  const pts = A.insightsPoints(14)
  const k = pts.map(([x, y], i) => ({ t: round(0.8 + i * 0.2), x: round(540 + (x - 460) * (900 / 920)), y: round(790 + (y - 40 - 235) * (900 / 920)) }))
  box(ins + 0.3, end - ins - 0.3, k[0].x, k[0].y, 22, 22, C.blue, 11, { effect: 'Pop', exit: 'Shrink', shadow: true, keys: k })
  const metrics = [['Requests', 12480, '', C.bluePale, C.blue], ['Failures', 3, '', C.purpleLight, C.purple], ['Latency', 86, ' ms', C.bluePale, C.blue]]
  metrics.forEach(([label, to, suffix, fill, color], i) => {
    const t = ins + 0.5 + i * 0.25,
      x = 195 + i * 345
    put('Counter', t, end - t, { text: label, from: 0, to, suffix, size: 46, width: 335, x, y: 1200, color, fill, radius: 30, pad: 20, shadow: true, effect: 'Pop', exit: 'Shrink', speed: 1.4 })
    fx('click', t, 0.14)
  })
  for (const w of ['request', 'failure', 'dependency']) fx('click', at(id, w) - 0.05, 0.16)
  put('Camera', at(id, 'request') - 0.3, end - at(id, 'request') + 0.3, { x: 540, y: 960, scale: 1, keys: [{ t: 0, x: 540, y: 960, scale: 1 }, { t: 0.5, x: 540, y: 990, scale: 1.05 }, { t: 3.2, x: 540, y: 990, scale: 1.05 }] })
}

// ---------- 14 · App Service plan: apps on a plan, then a rising tier ladder ----------
{
  const id = 'plan',
    s = S[id],
    a = s - 0.15,
    end = until(id),
    plan = at(id, 'plan') - 0.2,
    pricing = at(id, 'pricing') - 0.4,
    free = at(id, 'free') - 0.1,
    iso = at(id, 'isolated') - 0.2
  section(id, '14', 'PRICING TIERS')
  title(id, 'The App Service plan')
  const appsEnd = pricing + 0.4
  art(A.planBar(), plan, appsEnd - plan, 540, 760, 900, { effect: 'Rise', exit: 'Shrink' })
  fx('sweep', plan, 0.18)
  ;[330, 540, 750].forEach((x, i) => {
    const t = plan + 0.4 + i * 0.2
    box(t, appsEnd - t, x, 600, 180, 120, C.white, 26, { effect: 'Pop', exit: 'Shrink', shadow: true })
    put('Icon', t, appsEnd - t, { icon: 'Cloud', width: 64, fill: C.blueLight, color: C.blue, radius: 500, x, y: 590, effect: 'Pop', exit: 'Shrink' })
    fx('pop', t + 0.05, 0.14)
  })
  text(plan + 0.2, appsEnd - plan - 0.2, 480, 'Your apps', { size: 28, weight: 700, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  // tier bars rise from a common baseline
  const tiers = [
    ['free', 'Free', 'F1', `linear-gradient(180deg, ${C.blueLight}, #dbe9f7)`, 110],
    ['basic', 'Basic', 'B1', 'linear-gradient(180deg, #9cc3ea, #c9def3)', 170],
    ['std', 'Standard', 'S1', 'linear-gradient(180deg, #2a9df4, #7fc3f7)', 240],
    ['prem', 'Premium', 'P1v3', `linear-gradient(180deg, ${C.blue}, #4a9be0)`, 320],
    ['iso', 'Isolated', 'ASE', `linear-gradient(180deg, ${C.purple}, #a98ae8)`, 400],
  ]
  const base = 1230
  box(pricing, end - pricing, 540, base + 12, 940, 8, '#e8eef7', 4, { effect: 'Fade', exit: 'Fade' })
  box(free, iso - free, 150, base - 55, 166, 126, C.blueLight, 20, { effect: 'Fade', exit: 'Fade', opacity: 0.6 })
  box(iso, end - iso, 870, base - 200, 166, 416, C.purpleLight, 20, { effect: 'Fade', exit: 'Fade', opacity: 0.75 })
  tiers.forEach(([name, label, code, fill, h], i) => {
    const t = pricing + 0.25 + i * 0.2,
      x = 150 + i * 180
    box(t, end - t, x, base - h / 2, 150, h, fill, 18, { effect: 'None', exit: 'Shrink', shadow: true, keys: [{ t: 0, height: 2, y: base - 1 }, { t: 0.6, height: h + 24, y: base - h / 2 - 12 }, { t: 0.85, height: h, y: base - h / 2 }] })
    put('Vector', t + 0.5, end - t - 0.5, { art: ref(A.tierBar(name, label, code, i === 4 ? C.purple : C.blue)), text: label, x, y: base - h - 40, width: 170, effect: 'Fade', exit: 'Shrink' })
    fx('click', t + 0.02, 0.14)
  })
  // a cursor picks the Standard tier, then the ends of the ladder light up
  cursorClick(pricing + 0.6, end - pricing - 0.6, C.ink, [[0, 900, 1450], ...clickKeys(free - pricing - 0.8, 510, base - 240 - 10)], { exit: 'Fade' })
  fx('click', free - 0.2, 0.18)
  fx('stamp', iso + 0.05, 0.18)
}

// ---------- 15 · summary ----------
{
  const id = 'summary',
    s = S[id],
    a = s - 0.1
  section(id, '15', 'SUMMARY')
  art(cloud, a, film - 0.5 - a, 540, 520, 220, { effect: 'Pop', exit: 'Fade', loop: 'Breathe', amount: 2, period: 2.4 })
  fx('pop', a + 0.05, 0.18)
  const words = [
    ['Build', C.blue, 700, 0.3],
    ['Deploy', C.purple, 820, 0.6],
    ['Scale', C.blue, 940, 0.9],
  ]
  for (const [w, color, y, dt] of words) {
    const t = a + dt
    art(A.wordMark(w + '.', color, 100), t, film - 0.5 - t, 540, y, Math.ceil(100 * (w.length + 1) * 0.72) + 40, { effect: 'Rise', exit: 'Fade' })
    fx('stamp', t + 0.05, 0.16)
  }
  put('Image', a + 0.3, film - 0.5 - a - 0.3, { src: 'assets/visuals/nova-sphere.svg', text: 'Glass sphere', x: 170, y: 760, width: 140, radius: 0, opacity: 0.5, effect: 'Fade', exit: 'Fade', keys: [{ t: 0, y: 760 }, { t: 3, y: 735 }] })
  put('Image', a + 0.5, film - 0.5 - a - 0.5, { src: 'assets/visuals/nova-sphere.svg', text: 'Glass sphere', x: 910, y: 900, width: 100, radius: 0, opacity: 0.45, effect: 'Fade', exit: 'Fade', keys: [{ t: 0, y: 900 }, { t: 3, y: 925 }] })
  const f = at(id, 'focus') - 0.2
  put('Bubble', f, film - 0.5 - f, { text: 'Focus on your code', fill: C.blue, color: C.white, x: 600, y: 1080, size: 34, effect: 'Pop', exit: 'Fade' })
  fx('pop', f, 0.16)
  const r2 = at(id, 'rest') - 0.6
  put('Bubble', r2, film - 0.5 - r2, { text: 'Azure handles the rest.', fill: C.white, color: C.ink, x: 470, y: 1180, size: 34, effect: 'Pop', exit: 'Fade', shadow: true })
  fx('pop', r2, 0.16)
  text(f + 0.2, film - 0.5 - f - 0.2, 1320, 'Azure App Service', { font: 'Montserrat', weight: 800, size: 70, gradient: true, color: C.blue, endColor: C.purple, effect: 'Rise', exit: 'Fade', tracking: -2 })
  fx('notify', f + 0.05, 0.18)
}

// ---------- chapter wipes ----------
for (const id of ['problem', 'what', 'deploy', 'scale']) {
  const t = S[id] - 0.55
  const sweep = (w, fill, lead) =>
    box(t, 0.55, 0, 960, w, 1920, fill, 0, { screen: true, effect: 'None', exit: 'None', ease: 'Linear', keys: [{ t: 0, x: 540 + 1140 + lead }, { t: 0.275, x: 540 + lead }, { t: 0.55, x: 540 - 1140 + lead }] })
  sweep(1240, C.blue, 0)
  sweep(28, C.purple, -634)
  fx('sweep', t + 0.05, 0.24)
}

// ---------- assemble ----------
for (const sc of Object.values(scenes)) layers.push(...sc.voice)
let project = {
  ...blank,
  name: 'Introduction to Azure App Service',
  seconds: film,
  bg: '#ffffff',
  dots: false,
  layers,
}
fs.writeFileSync(DIR + '/../temp/timeline.json', JSON.stringify({ film, scenes: Object.values(scenes).map((sc) => ({ id: sc.id, start: sc.start, end: sc.end, duration: sc.speech.duration })) }, null, 2))
project = withFlowEnding(project, { art: 'projects/app-service/assets/flow-portrait.png', text: 'Hasitha Sandakelum', size: 46, color: '#dce3f5' })
export default project

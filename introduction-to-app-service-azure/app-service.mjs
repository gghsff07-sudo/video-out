// Introduction to Azure App Service • a Nova motion-graphics explainer.
// Narration is generated first; every visual beat is timed to the spoken word it illustrates.
import fs from 'node:fs'
import { blank, layer, round, sound, narrate, withFlowEnding } from '../studio/api.mjs'
import * as A from './app-service-art.mjs'

const C = A.C
const VOICE = 'en-US-AndrewNeural',
  RATE = '+2%'
const CAP = { y: 1500, size: 56, font: 'Inter', weight: 600, color: C.ink, highlight: C.blueLight, accent: C.blue }
const LINES = [
  ['hook', 'Every great app needs a home. A place to run, to grow, and to stay online, around the clock.', 1.0],
  ['title', "This is Azure App Service. Let's take a quick tour.", 1.1],
  ['problem', 'Traditionally, hosting a web app meant buying servers, patching operating systems, configuring load balancers, and hoping nothing breaks at two in the morning.', 1.0],
  ['what', "App Service changes that. It's a platform as a service that hosts your web apps, REST APIs, and mobile back ends, without you managing a single server.", 0.9],
  ['use', 'Use it for a company website, a customer portal, a REST API behind your mobile app, or an internal tool.', 1.0],
  ['stack', 'Bring your favorite stack. .NET, Java, Node, Python, or PHP. Or run a custom Docker container on Linux or Windows.', 1.0],
  ['connect', 'Need data? Connect to Azure SQL Database, Cosmos DB, or Blob Storage, and App Service injects the connection string for you.', 1.0],
  ['deploy', 'Deploying is simple. Push your code from GitHub, Visual Studio Code, or the Azure CLI. App Service builds it, runs it, and gives you a live HTTPS URL in seconds.', 0.9],
  ['cicd', 'Connect GitHub Actions, and every commit is built, tested, and deployed automatically.', 1.0],
  ['domain', 'Bring your own domain, get a free managed SSL certificate, and schedule automatic backups.', 1.0],
  ['slots', 'Not ready for prime time? Deploy to a staging slot, test it with real production settings, then swap it into production. Zero downtime, and instant rollback if anything goes wrong.', 1.0],
  ['scale', 'When traffic spikes, App Service scales. Scale up for more power, or scale out to more instances. And with autoscale, it grows and shrinks on its own.', 1.0],
  ['secure', 'Security is built in. HTTPS everywhere, easy authentication, and integration with Azure Key Vault. And with Application Insights, you can watch every request, every failure, and every slow dependency in real time.', 1.0],
  ['plan', "Everything runs inside an App Service plan. That's the set of compute resources that defines your pricing tier, from a free dev tier up to isolated hosting for mission critical workloads.", 0.9],
  ['summary', 'Azure App Service. Focus on your code, and let Azure handle the rest.', 0.5],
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
const film = cursor // last spoken word + gap
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '')
// absolute time of a spoken word inside a scene (searches the word-timed captions)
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
  put('Vector', a, dur, { art: file, text: file.split('/').pop(), x, y, width, ...opts })
const artTop = (file, w, h, a, dur, x, top, width, opts = {}) =>
  art(file, a, dur, x, top + (h * width) / w / 2, width, opts)
const text = (a, dur, y, str, opts = {}) => put('Text', a, dur, { text: str, y, ...opts })
const box = (a, dur, x, y, w, h, fill, radius = 0, opts = {}) =>
  put('Box', a, dur, { x, y, width: w, height: h, fill, radius, shadow: false, ...opts })
const fx = (name, t, gain = 0.18) => layers.push(sound(name, round(t), gain))
const until = (id, extra = 0) => scenes[id].end - (scenes[id].next ? 0 : 0.4) + extra
const stay = (id, a, extra = 0.15) => until(id, extra) - a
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

// ---------- global chrome ----------
const total = film + 4.6
// a whisper of depth on the white stage: two faint corner tints drifting behind everything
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
const app = A.appWindow(),
  cloud = A.cloudMark()

// ---------- 1 · hook ----------
{
  const id = 'hook',
    s = S[id],
    d = stay(id, s)
  section(id, '01', 'THE PROBLEM')
  const t1 = 0.15
  text(t1, stay(id, t1), 430, 'Every great app', { font: 'Montserrat', weight: 800, size: 74, color: C.ink, effect: 'Rise', exit: 'Lift' })
  text(t1 + 0.25, stay(id, t1 + 0.25), 530, 'needs a home.', { font: 'Montserrat', weight: 800, size: 74, color: C.blue, effect: 'Rise', exit: 'Lift' })
  fx('sweep', t1, 0.14)
  // the app floats in and breathes
  const w = 620
  const win = art(app, 0, stay(id, 0), 540, 1010, w, {
    effect: 'Pop', exit: 'Shrink', shadow: false,
    keys: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => ({ t: round(d * (k / 7)), y: 1010 - (k % 2 ? 14 : 0), scale: 1 + (k % 2 ? 0.012 : 0) })),
  })
  fx('pop', 0.02, 0.2)
  // orbiting badges: run · grow · clock
  const badges = [
    ['Globe', 'run', 'Run anywhere', C.blue, -0.6],
    ['Chart', 'grow', 'Grow on demand', C.blue, 0.8],
    ['Clock', 'clock', 'Online 24/7', C.purple, 2.4],
  ]
  const cx = 540,
    cy = 1010,
    rx = 415,
    ry = 300
  for (const [glyph, word, label, color, phase] of badges) {
    const a = at(id, word) - 0.15
    const n = 10
    const keys = Array.from({ length: n + 1 }, (_, k) => {
      const u = k / n,
        ang = phase + u * Math.PI * 0.9
      return { t: round((d - (a - s)) * u), x: round(cx + rx * Math.cos(ang)), y: round(cy + ry * Math.sin(ang) * 0.55 - 60), scale: 1 - 0.08 * Math.sin(ang) }
    })
    put('Icon', a, stay(id, a), { icon: glyph, width: 128, fill: C.white, color, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x: keys[0].x, y: keys[0].y, keys })
    fx('pop', a + 0.05, 0.16)
  }
}

// ---------- 2 · title ----------
{
  const id = 'title',
    s = S[id],
    a = s - 0.2
  section(id, '02', 'INTRODUCTION')
  fx('sweep', a, 0.18)
  art(cloud, a, stay(id, a), 540, 690, 400, { effect: 'Zoom', exit: 'Lift', keys: [{ t: 0.5, y: 690 }, { t: 3.5, y: 672 }] })
  fx('pop', a + 0.1, 0.22)
  const tb = a + 0.5
  text(tb, stay(id, tb), 930, 'Azure', { font: 'Montserrat', weight: 800, size: 118, color: C.blue, effect: 'Rise', exit: 'Lift', tracking: -4 })
  text(tb + 0.18, stay(id, tb + 0.18), 1060, 'App Service', { font: 'Montserrat', weight: 800, size: 118, gradient: true, color: C.blue, endColor: C.purple, effect: 'Rise', exit: 'Lift', tracking: -4 })
  fx('stamp', tb + 0.2, 0.2)
  const rule = tb + 0.6
  box(rule, stay(id, rule), 540, 1140, 10, 10, C.purple, 5, { effect: 'Fade', exit: 'Fade', keys: [{ t: 0, width: 10 }, { t: 0.5, width: 260 }] })
  const sub = at(id, 'tour') - 0.3
  text(sub, stay(id, sub), 1230, 'A quick tour', { size: 42, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('click', sub, 0.14)
}

// ---------- 3 · problem ----------
{
  const id = 'problem',
    s = S[id],
    cards = [
      ['Buy servers', 'Hardware, racks, cooling', 'buying', 560, -3],
      ['Patch the OS', 'Every. Single. Update.', 'patching', 730, 2.5],
      ['Load balancers', 'Configure, then reconfigure', 'load', 900, -2],
    ]
  section(id, '03', 'THE OLD WAY')
  title(id, 'Hosting the old way')
  const t2 = at(id, 'two') - 0.1
  const cardLayers = cards.map(([label, sub, word, y, angle]) => {
    const a = at(id, word) - 0.25
    const f = A.serverCard(label, sub)
    const l = art(f, a, t2 + 1.9 - a, 540, y, 560, { effect: 'Slide', exit: 'Shrink', angle, keys: [{ t: 0, x: 540, angle }] })
    fx('click', a + 0.05, 0.2)
    return { l, a, angle }
  })
  // the 2 a.m. moment
  const clock = A.clockAlert()
  art(clock, t2, until(id) - t2, 250, 1215, 270, { effect: 'Pop', exit: 'Fade', keys: [{ t: 0.3, scale: 1 }, { t: 0.45, scale: 1.1 }, { t: 0.6, scale: 1 }] })
  fx('notify', t2 + 0.05, 0.22)
  const banner = A.alertBanner('Server down at 2:00 AM')
  art(banner, t2 + 0.35, until(id) - t2 - 0.35, 665, 1215, 540, { effect: 'Slide', exit: 'Fade' })
  fx('stamp', t2 + 0.4, 0.22)
  put('Glow', t2, 1.5, { color: C.red, opacity: 0.5, width: 1080, height: 1920, y: 960, effect: 'None', exit: 'None', keys: [{ t: 0, opacity: 0 }, { t: 0.25, opacity: 0.55 }, { t: 1.1, opacity: 0 }] })
  // camera flinches toward the clock
  put('Camera', t2, until(id) - t2, { x: 540, y: 960, scale: 1, keys: [{ t: 0, x: 540, y: 960, scale: 1 }, { t: 0.35, x: 520, y: 1000, scale: 1.06 }, { t: 2.4, x: 540, y: 960, scale: 1 }] })
  // shake the cards when the alarm hits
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

// ---------- 4 · what it is ----------
{
  const id = 'what',
    s = S[id],
    a = s - 0.15
  section(id, '04', 'WHAT IS APP SERVICE')
  const platform = A.platformPanel()
  art(platform, a, stay(id, a), 540, 560, 940, { effect: 'Rise', exit: 'Lift' })
  fx('sweep', a, 0.2)
  fx('stamp', a + 0.25, 0.2)
  const chips = [
    ['Web apps', 'globe', 'web', C.blue, C.blueLight, 760],
    ['REST APIs', 'code', 'rest', C.purple, C.purpleLight, 880],
    ['Mobile back ends', 'phone', 'mobile', C.blue, C.blueLight, 1000],
  ]
  for (const [label, icon, word, color, lite, y] of chips) {
    const t = at(id, word, word === 'rest' ? 0 : 0) - 0.2
    const f = A.chip(label, icon, { color, lite })
    art(f, t, stay(id, t), 540, y, 440, { effect: 'Pop', exit: 'Shrink' })
    fx('pop', t + 0.05, 0.16)
  }
  const z = at(id, 'without') - 0.1
  text(z, stay(id, z), 1150, 'Zero servers to manage', { font: 'Montserrat', weight: 800, size: 46, color: C.ink, effect: 'Rise', exit: 'Fade' })
  const managed = ['Servers', 'OS patching', 'Load balancing', 'SSL / HTTPS']
  managed.forEach((m, i) => {
    const t = z + 0.35 + i * 0.22,
      x = 185 + i * 237
    put('Icon', t, stay(id, t), { icon: 'Check', width: 64, fill: C.blue, color: C.white, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x, y: 1250 })
    text(t + 0.05, stay(id, t + 0.05), 1322, m, { x, width: 230, size: 24, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
    fx('click', t, 0.14)
  })
  fx('stamp', z + 0.1, 0.18)
}

// ---------- 5 · use cases ----------
{
  const id = 'use',
    s = S[id],
    a = s - 0.15
  section(id, '05', 'USE CASES')
  title(id, 'What can you host?')
  art(cloud, a, stay(id, a), 540, 300, 150, { effect: 'Pop', exit: 'Shrink' })
  const uses = [
    ['web', 'Company website', 'Marketing site, blog', 'globe', 'website', 280, 640, C.blue, C.blueLight],
    ['portal', 'Customer portal', 'Sign-in, dashboards', 'user', 'portal', 800, 640, C.purple, C.purpleLight],
    ['api', 'REST API', 'Back end for any client', 'code', 'rest', 280, 990, C.purple, C.purpleLight],
    ['tool', 'Internal tool', 'Admin, reports, automation', 'sliders', 'internal', 800, 990, C.blue, C.blueLight],
  ]
  for (const [name, t1, t2, icon, word, x, y, color, lite] of uses) {
    const t = at(id, word) - 0.25
    art(A.usageCard(name, t1, t2, icon, color, lite), t, stay(id, t), x, y, 440, { effect: 'Pop', exit: 'Shrink' })
    fx('pop', t + 0.05, 0.16)
  }
}

// ---------- 6 · stacks ----------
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
  for (const [name, big, sub, color, word, x, y] of langs) {
    const t = at(id, word) - 0.2
    const shrink = dk - t
    art(A.langTile(name, big, sub, color), t, stay(id, t), x, y, 290, {
      effect: 'Pop', exit: 'Shrink',
      keys: [{ t: 0, x, y, scale: 1 }, { t: round(shrink), x, y, scale: 1 }, { t: round(shrink + 0.5), x: 300 + (x - 540) * 0.52, y: 530 + (y - 610) * 0.5, scale: 0.46 }],
    })
    fx('pop', t + 0.05, 0.16)
  }
  const cont = A.container()
  art(cont, dk, stay(id, dk), 540, 900, 440, { effect: 'Rise', exit: 'Shrink' })
  fx('pop', dk + 0.1, 0.2)
  const lin = at(id, 'linux') - 0.1,
    win = at(id, 'windows') - 0.1
  art(A.osToggle('linux'), lin, win - lin, 540, 1160, 400, { effect: 'Fade', exit: 'Fade' })
  art(A.osToggle('windows'), win, stay(id, win), 540, 1160, 400, { effect: 'Fade', exit: 'Shrink' })
  fx('click', lin, 0.16)
  fx('click', win, 0.18)
}

// ---------- 6b · connect to data ----------
{
  const id = 'connect',
    s = S[id],
    a = s - 0.15,
    sql = at(id, 'sql') - 0.3,
    cosmos = at(id, 'cosmos') - 0.3,
    blob = at(id, 'blob') - 0.3,
    conn = at(id, 'connection') - 0.3
  section(id, '07', 'DATA CONNECTIONS')
  title(id, 'Connect to your data')
  art(cloud, a, stay(id, a), 540, 600, 220, { effect: 'Pop', exit: 'Shrink' })
  fx('pop', a + 0.05, 0.18)
  const stores = [
    ['Database', 'Azure SQL', sql, 190, C.blue, C.blueLight],
    ['Globe', 'Cosmos DB', cosmos, 540, C.purple, C.purpleLight],
    ['Box', 'Blob Storage', blob, 890, C.blue, C.blueLight],
  ]
  for (const [glyph, label, t, x, color, lite] of stores) {
    // connector from the app down to the store
    const x0 = 540,
      y0 = 690,
      x1 = x,
      y1 = 860,
      len = Math.hypot(x1 - x0, y1 - y0),
      ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI
    box(t, stay(id, t), (x0 + x1) / 2, (y0 + y1) / 2, len, 6, color, 3, { effect: 'Fade', exit: 'Fade', angle: ang, opacity: 0.5 })
    put('Icon', t, stay(id, t), { icon: glyph, width: 128, fill: lite, color, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x, y: 900 })
    text(t + 0.1, stay(id, t + 0.1), 1000, label, { x, width: 280, size: 28, weight: 700, color: C.ink, font: 'Inter', effect: 'Fade', exit: 'Fade' })
    fx('pop', t + 0.05, 0.16)
  }
  // the connection string arrives as an environment setting
  box(conn, stay(id, conn), 540, 1200, 820, 110, '#0d1b3a', 26, { effect: 'Pop', exit: 'Shrink', shadow: true })
  text(conn + 0.2, stay(id, conn + 0.2), 1238, 'SQLCONNSTR_Db  =  "Server=••••••;Database=••••••"', { size: 25, weight: 600, color: '#cfe6ff', font: 'Inter', effect: 'Type', exit: 'Shrink', width: 780 })
  fx('type', conn + 0.2, 0.12)
  fx('lock', conn + 2.1, 0.18)
  text(conn + 0.2, stay(id, conn + 0.2), 1300, 'Injected as an app setting — never hard-coded', { size: 24, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
}

// ---------- 7 · deploy ----------
{
  const id = 'deploy',
    s = S[id],
    a = s - 0.15
  section(id, '08', 'DEPLOYMENT')
  title(id, 'Deploy in seconds')
  const ed = A.editor()
  art(ed, a, stay(id, a), 540, 630, 520, { effect: 'Rise', exit: 'Lift' })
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
  const b = at(id, 'builds') - 0.15
  const arrow = A.arrowDown('deploy')
  art(arrow, b, stay(id, b), 540, 1010, 40, { effect: 'Fade', exit: 'Fade' })
  fx('sweep', b, 0.18)
  art(cloud, b + 0.3, stay(id, b + 0.3), 540, 1180, 190, { effect: 'Pop', exit: 'Shrink' })
  fx('pop', b + 0.35, 0.18)
  const u = at(id, 'url') - 0.4
  const url = A.urlBar()
  art(url, u, stay(id, u), 540, 1350, 880, { effect: 'Slide', exit: 'Lift' })
  fx('sweep', u, 0.18)
  text(u + 0.3, stay(id, u + 0.3), 1358, 'my-app.azurewebsites.net', { x: 300 + 240, width: 480, align: 'left', size: 27, weight: 600, color: C.ink, font: 'Inter', effect: 'Type', exit: 'Lift' })
  fx('type', u + 0.3, 0.12)
  fx('notify', u + 2.2, 0.2)
}

// ---------- 8 · CI/CD ----------
{
  const id = 'cicd',
    s = S[id],
    a = s - 0.15
  section(id, '09', 'CI / CD')
  title(id, 'Automate every commit')
  const g = a + 0.1
  box(g, stay(id, g), 540, 560, 440, 86, '#0d1b3a', 26, { effect: 'Pop', exit: 'Shrink', shadow: true })
  text(g + 0.2, stay(id, g + 0.2), 572, 'git push origin main', { size: 30, weight: 600, color: '#cfe6ff', font: 'Inter', effect: 'Type', exit: 'Shrink' })
  fx('type', g + 0.2, 0.14)
  const steps = [
    ['build', 'Build   ·   dotnet publish -c Release', 'built'],
    ['test', 'Test   ·   42 unit tests passed', 'tested'],
    ['ship', 'Deploy   ·   publish to App Service', 'deployed'],
  ]
  steps.forEach(([name, label, word], i) => {
    const t = at(id, word) - 0.35,
      y = 760 + i * 140
    art(A.stepRow(name, label), t, stay(id, t), 540, y, 720, { effect: 'Slide', exit: 'Shrink' })
    fx('click', t + 0.05, 0.16)
    put('Icon', t + 0.45, stay(id, t + 0.45), { icon: 'Check', width: 60, fill: C.blue, color: C.white, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x: 820, y })
    fx('pop', t + 0.45, 0.14)
  })
  const done = at(id, 'automatically') - 0.1
  pill(done, stay(id, done), 1240, '✓  Deployed automatically', C.purple, C.white, { size: 32, pad: 24, width: 560 })
  fx('notify', done + 0.05, 0.2)
}

// ---------- 8b · custom domain, SSL, backups ----------
{
  const id = 'domain',
    s = S[id],
    a = s - 0.15,
    ssl = at(id, 'ssl') - 0.25,
    backups = at(id, 'backups') - 0.3
  section(id, '10', 'DOMAIN · SSL · BACKUPS')
  title(id, 'Your domain, secured')
  // address bar with the custom domain typed in
  box(a, stay(id, a), 540, 580, 860, 96, C.white, 48, { effect: 'Pop', exit: 'Shrink', shadow: true })
  put('Icon', a + 0.1, stay(id, a + 0.1), { icon: 'Globe', width: 48, fill: C.bluePale, color: C.muted, radius: 500, x: 190, y: 580, effect: 'Fade', exit: 'Shrink' })
  text(a + 0.25, stay(id, a + 0.25), 592, 'www.contoso.com', { x: 620, width: 720, align: 'left', size: 34, weight: 600, color: C.ink, font: 'Inter', effect: 'Type', exit: 'Shrink' })
  fx('type', a + 0.25, 0.12)
  const rows = [
    ['domain', 'Custom domain', 'Map any domain you own', 'check', a + 0.3, C.blue],
    ['ssl', 'Free managed SSL', 'Certificate issued and renewed for you', 'lock', ssl, C.purple],
    ['backup', 'Automatic backups', 'Scheduled snapshots of app and database', 'clock', backups, C.blue],
  ]
  rows.forEach(([name, t1, t2, glyph, t, color], i) => {
    const y = 760 + i * 170
    put('Icon', t, stay(id, t), { icon: glyph === 'lock' ? 'Lock' : glyph === 'clock' ? 'Clock' : 'Check', width: 96, fill: color, color: C.white, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x: 210, y })
    text(t + 0.08, stay(id, t + 0.08), y - 14, t1, { x: 600, width: 640, align: 'left', size: 36, weight: 800, color: C.ink, font: 'Inter', effect: 'Slide', exit: 'Shrink' })
    text(t + 0.16, stay(id, t + 0.16), y + 34, t2, { x: 600, width: 640, align: 'left', size: 26, weight: 500, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
    fx('pop', t + 0.05, 0.16)
  })
  box(ssl, 0.6, 210, 930, 96, 96, C.purple, 48, { effect: 'Fade', exit: 'Fade', opacity: 0.35, keys: [{ t: 0, scale: 1 }, { t: 0.3, scale: 1.35 }, { t: 0.6, scale: 1.5, opacity: 0 }] })
  fx('stamp', ssl + 0.05, 0.18)
}

// ---------- 11 · deployment slots ----------
{
  const id = 'slots',
    s = S[id],
    a = s - 0.15,
    end = until(id),
    xl = 300,
    xr = 780
  section(id, '11', 'DEPLOYMENT SLOTS')
  title(id, 'Deployment slots')
  const staging = at(id, 'staging') - 0.3,
    swap = at(id, 'swap') - 0.2,
    back = at(id, 'rollback') - 0.1,
    test = at(id, 'test') - 0.1
  // two slots; the slots stay put and their content swaps
  const slotCard = (x, name, fill, color, t) => {
    box(t, end - t, x, 700, 400, 230, fill, 36, { effect: 'Pop', exit: 'Shrink', shadow: true })
    text(t + 0.1, end - t - 0.1, 640, name, { x, width: 360, size: 36, weight: 800, color, font: 'Inter', effect: 'Fade', exit: 'Shrink' })
  }
  slotCard(xl, 'Production', C.blue, C.white, a)
  fx('pop', a + 0.05, 0.2)
  slotCard(xr, 'Staging', C.purpleLight, C.purple, staging)
  fx('pop', staging + 0.05, 0.2)
  const version = (str, color, t, x, untilSwap) =>
    text(t, (untilSwap ? swap + 0.35 : end) - t, 760, str, { x, width: 360, size: 56, weight: 800, color, font: 'Montserrat', effect: 'Pop', exit: untilSwap ? 'Fade' : 'Shrink' })
  version('v1.0', C.white, a + 0.3, xl, true)
  version('v1.1', C.purple, staging + 0.3, xr, true)
  version('v1.1', C.white, swap + 0.4, xl, false)
  version('v1.0', C.purple, swap + 0.4, xr, false)
  // new code lands in staging
  box(staging - 0.6, 0.7, 540, 470, 40, 40, C.purple, 12, { effect: 'Pop', exit: 'Shrink', shadow: true, keys: [{ t: 0, x: 540, y: 470 }, { t: 0.55, x: xr, y: 620 }] })
  fx('sweep', staging - 0.6, 0.16)
  // verified against production settings
  put('Icon', test, swap - test, { icon: 'Check', width: 70, fill: C.purple, color: C.white, radius: 500, shadow: true, effect: 'Pop', exit: 'Shrink', x: xr + 150, y: 610 })
  text(test + 0.1, swap - test - 0.1, 880, 'Tested with production settings', { size: 26, weight: 600, color: C.purple, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('pop', test, 0.16)
  // the swap
  art(A.swapArrows(), swap, end - swap, 540, 700, 130, { effect: 'Pop', exit: 'Shrink', keys: [{ t: round(back - swap + 0.4), angle: 0 }, { t: round(back - swap + 0.7), angle: 180 }] })
  fx('sweep', swap + 0.25, 0.22)
  text(swap + 0.9, end - swap - 0.9, 880, 'v1.1 is now live in production', { size: 26, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  const zero = at(id, 'zero') - 0.1
  pill(zero, end - zero, 1010, 'Zero downtime', C.blue, C.white, { size: 32, pad: 26, width: 420 })
  fx('stamp', zero + 0.05, 0.2)
  pill(back, end - back, 1140, 'Instant rollback', C.red, C.white, { size: 32, pad: 26, width: 420 })
  fx('click', back + 0.05, 0.2)
}

// ---------- 12 · scaling ----------
{
  const id = 'scale',
    s = S[id],
    a = s - 0.15
  section(id, '12', 'SCALING')
  title(id, 'Scale with confidence')
  const end = until(id),
    sp = at(id, 'spikes') - 0.1,
    up = at(id, 'up') - 0.1,
    out = at(id, 'out') - 0.1,
    auto = at(id, 'autoscale') - 0.1
  art(A.loadBalancer(), a, end - a, 540, 560, 600, { effect: 'Rise', exit: 'Lift' })
  fx('sweep', a, 0.18)
  // traffic rains onto the load balancer
  for (let i = 0; i < 7; i++) {
    const t = sp + i * 0.14
    const x = 300 + ((i * 137) % 480)
    box(t, 0.55, x, 0, 22, 22, i % 3 === 1 ? C.purple : C.blue, 11, { effect: 'None', exit: 'None', keys: [{ t: 0, x, y: 330, opacity: 0 }, { t: 0.1, opacity: 1 }, { t: 0.5, x, y: 520, opacity: 1 }, { t: 0.55, opacity: 0 }] })
  }
  fx('rush', sp, 0.16)
  const inst = A.instance('a', 'Instance 1')
  const inst2 = A.instance('b', 'Instance 2', C.purple),
    inst3 = A.instance('c', 'Instance 3'),
    inst4 = A.instance('d', 'Instance 4', C.purple)
  art(inst, sp + 0.6, end - sp - 0.6, 540, 880, 220, { effect: 'Pop', exit: 'Shrink', keys: [{ t: 0, x: 540, y: 880, scale: 1 }, { t: round(up - sp - 0.6), x: 540, y: 880, scale: 1 }, { t: round(up - sp - 0.6 + 0.5), x: 540, y: 880, scale: 1.5 }, { t: round(out - sp - 0.6), x: 540, y: 880, scale: 1.5 }, { t: round(out - sp - 0.6 + 0.5), x: 180, y: 880, scale: 0.95 }] })
  fx('pop', sp + 0.65, 0.2)
  text(up, out - up, 1110, 'Scale up  ·  more CPU & memory', { size: 28, weight: 700, color: C.blue, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('sweep', up, 0.18)
  ;[
    [inst2, 420],
    [inst3, 660],
    [inst4, 900],
  ].forEach(([f, x], i) => {
    const t = out + 0.55 + i * 0.18
    art(f, t, end - t, x, 880, 210, { effect: 'Pop', exit: 'Shrink' })
    fx('pop', t + 0.05, 0.16)
  })
  text(out + 0.1, auto - out - 0.1, 1070, 'Scale out  ·  more instances', { size: 28, weight: 700, color: C.purple, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  pill(auto, end - auto, 1190, 'Autoscale', C.purple, C.white, { size: 30, pad: 20, width: 300 })
  fx('notify', auto + 0.05, 0.2)
  put('Counter', auto + 0.3, end - auto - 0.3, { text: 'Instances', from: 1, to: 4, size: 60, width: 420, x: 540, y: 1310, color: C.ink, fill: C.bluePale, radius: 30, pad: 24, shadow: true, effect: 'Pop', exit: 'Shrink', speed: 1 })
  put('Camera', out, end - out, { x: 540, y: 960, scale: 1, keys: [{ t: 0, x: 540, y: 960, scale: 1 }, { t: 0.6, x: 540, y: 940, scale: 0.94 }, { t: 2.2, x: 540, y: 940, scale: 0.94 }] })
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
  const t2 = text(ins + 0.2, end - ins - 0.2, 400, 'Monitor everything', { font: 'Montserrat', weight: 800, size: 62, color: C.ink, effect: 'Rise', exit: 'Fade' })
  art(A.shield(), https, ins - https + 0.3, 235, 790, 350, { effect: 'Pop', exit: 'Shrink' })
  fx('stamp', https + 0.05, 0.2)
  art(A.loginCard(), auth, ins - auth + 0.3, 805, 790, 490, { effect: 'Pop', exit: 'Shrink' })
  fx('pop', auth + 0.05, 0.18)
  art(A.keyVault(), vault, ins - vault + 0.3, 540, 1140, 270, { effect: 'Pop', exit: 'Shrink' })
  fx('pop', vault + 0.05, 0.18)
  // Application Insights
  const card = A.insightsCard()
  art(card, ins, end - ins, 540, 830, 900, { effect: 'Rise', exit: 'Lift' })
  fx('sweep', ins, 0.2)
  // scan dot rides the chart line while the metrics are named
  const pts = A.insightsPoints(14)
  const k = pts.map(([x, y], i) => ({ t: round(0.8 + i * 0.2), x: round(540 + (x - 460) * (900 / 920)), y: round(830 + (y - 280) * (900 / 920)) }))
  box(ins + 0.3, end - ins - 0.3, k[0].x, k[0].y, 22, 22, C.blue, 11, { effect: 'Pop', exit: 'Shrink', shadow: true, keys: k })
  const marks = [['request', 540, 1245], ['failure', 540, 1245], ['dependency', 540, 1245]]
  for (const [word] of marks) fx('click', at(id, word) - 0.05, 0.16)
  put('Camera', at(id, 'request') - 0.3, end - at(id, 'request') + 0.3, { x: 540, y: 960, scale: 1, keys: [{ t: 0, x: 540, y: 960, scale: 1 }, { t: 0.5, x: 540, y: 1000, scale: 1.06 }, { t: 3.2, x: 540, y: 1000, scale: 1.06 }] })
}

// ---------- 14 · App Service plan ----------
{
  const id = 'plan',
    s = S[id],
    a = s - 0.15,
    end = until(id),
    plan = at(id, 'plan') - 0.2,
    pricing = at(id, 'pricing') - 0.3,
    free = at(id, 'free') - 0.1,
    iso = at(id, 'isolated') - 0.2
  section(id, '14', 'PRICING TIERS')
  title(id, 'The App Service plan')
  // apps sit on the plan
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
  // tier ladder
  const tiers = [
    ['free', 'Free', 'F1', '#9cc3ea', 200],
    ['basic', 'Basic', 'B1', '#5aa9ea', 260],
    ['std', 'Standard', 'S1', '#2a9df4', 320],
    ['prem', 'Premium', 'P1v3', '#0f6cbd', 380],
    ['iso', 'Isolated', 'ASE', '#7a3fd6', 440],
  ]
  const base = 1180
  box(free, iso - free, 150, base - 100, 196, 226, C.blueLight, 28, { effect: 'Fade', exit: 'Fade', opacity: 0.85 })
  box(iso, end - iso, 870, base - 220, 196, 466, C.purpleLight, 28, { effect: 'Fade', exit: 'Fade', opacity: 0.9 })
  tiers.forEach(([name, label, code, color, h], i) => {
    const t = pricing + 0.2 + i * 0.22,
      x = 150 + i * 180
    artTop(A.tierStep(name, label, code, color, h), 170, h, t, end - t, x, base - h, 170, { effect: 'Rise', exit: 'Shrink' })
    fx('click', t + 0.02, 0.14)
  })
  fx('stamp', iso + 0.05, 0.18)
}

// ---------- 15 · summary ----------
{
  const id = 'summary',
    s = S[id],
    a = s - 0.1
  section(id, '15', 'SUMMARY')
  art(cloud, a, film - 0.5 - a, 540, 560, 220, { effect: 'Pop', exit: 'Fade' })
  fx('pop', a + 0.05, 0.18)
  const words = [
    ['Build', C.blue, 760, 0.3],
    ['Deploy', C.purple, 900, 0.6],
    ['Scale', C.blue, 1040, 0.9],
  ]
  for (const [w, color, y, dt] of words) {
    const t = a + dt
    art(A.wordMark(w + '.', color, 110), t, film - 0.5 - t, 540, y, Math.ceil(110 * (w.length + 1) * 0.72) + 40, { effect: 'Rise', exit: 'Fade' })
    fx('stamp', t + 0.05, 0.16)
  }
  const f = at(id, 'focus') - 0.2
  text(f, film - 0.5 - f, 1230, 'Azure App Service', { font: 'Montserrat', weight: 800, size: 70, gradient: true, color: C.blue, endColor: C.purple, effect: 'Rise', exit: 'Fade', tracking: -2 })
  text(f + 0.3, film - 0.5 - f - 0.3, 1310, 'Focus on your code. Azure handles the rest.', { size: 32, weight: 600, color: C.muted, font: 'Inter', effect: 'Fade', exit: 'Fade' })
  fx('notify', f + 0.05, 0.18)
}

// ---------- assemble ----------
for (const sc of Object.values(scenes)) layers.push(...sc.voice)
// A blue panel with a purple leading edge sweeps across the cut at four major transitions.
for (const id of ['problem', 'what', 'deploy', 'scale']) {
  const t = S[id] - 0.55
  const sweep = (w, fill, lead) =>
    box(t, 0.55, 0, 960, w, 1920, fill, 0, { screen: true, effect: 'None', exit: 'None', ease: 'Linear', keys: [{ t: 0, x: 540 + 1140 + lead }, { t: 0.275, x: 540 + lead }, { t: 0.55, x: 540 - 1140 + lead }] })
  sweep(1240, C.blue, 0)
  sweep(28, C.purple, -634)
  fx('sweep', t + 0.05, 0.24)
}

let project = {
  ...blank,
  name: 'Introduction to Azure App Service',
  seconds: film,
  bg: '#ffffff',
  dots: false,
  layers,
}
fs.writeFileSync('private/app-service/timeline.json', JSON.stringify({ film, scenes: Object.values(scenes).map((s) => ({ id: s.id, start: s.start, end: s.end, duration: s.speech.duration })) }, null, 2))
project = withFlowEnding(project, { text: 'Hasitha Sandakelum', size: 46, color: '#dce3f5' })
export default project

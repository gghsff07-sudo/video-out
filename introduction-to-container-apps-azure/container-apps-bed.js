// Original, seamless 32-second ambient tech bed (stereo 44.1 kHz 16-bit WAV)
// Soft pad + plucked arpeggio + gentle sub pulse. Stored privately for the Bed bus (auto-ducked under Voice).
// Run from project root:  node projects/container-apps/container-apps-bed.js
import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('projects/container-apps/assets')
fs.mkdirSync(outDir, { recursive: true })
const outFile = path.join(outDir, 'aca-ambient-bed.wav')

const sr = 44100,
  seconds = 32,
  total = sr * seconds,
  buf = Buffer.alloc(44 + total * 4)
buf.write('RIFF', 0)
buf.writeUInt32LE(36 + total * 4, 4)
buf.write('WAVE', 8)
buf.write('fmt ', 12)
buf.writeUInt32LE(16, 16)
buf.writeUInt16LE(1, 20)
buf.writeUInt16LE(2, 22)
buf.writeUInt32LE(sr, 24)
buf.writeUInt32LE(sr * 4, 28)
buf.writeUInt16LE(4, 32)
buf.writeUInt16LE(16, 34)
buf.write('data', 36)
buf.writeUInt32LE(total * 4, 40)

// D major lift: Dmaj7 – Bm7 – Gmaj7 – A7sus4  (4 chords × 8 s)
const chords = [
  [146.83, 185.0, 220.0, 293.66],
  [123.47, 146.83, 185.0, 220.0],
  [98.0, 146.83, 196.0, 246.94],
  [110.0, 164.81, 220.0, 246.94],
]
const bass = [73.42, 61.74, 49.0, 55.0]
const arp = [
  [587.33, 739.99, 880.0, 1174.66],
  [493.88, 587.33, 739.99, 880.0],
  [392.0, 587.33, 783.99, 987.77],
  [440.0, 659.26, 880.0, 987.77],
]

let lpL = 0,
  lpR = 0
for (let i = 0; i < total; i++) {
  const t = i / sr
  const cIdx = Math.floor(t / 8) % 4
  const local = t % 8
  const fade = Math.min(1, local / 0.8, (8 - local) / 0.8)
  const breath = 0.82 + 0.18 * Math.sin((2 * Math.PI * t) / 8 - Math.PI / 2)

  let l = 0,
    r = 0
  const ch = chords[cIdx]
  for (let k = 0; k < ch.length; k++) {
    const f = ch[k],
      det = (k - 1.5) * 0.22
    const wL = Math.sin(2 * Math.PI * (f - det) * t) + 0.18 * Math.sin(2 * Math.PI * (f * 2 - det) * t)
    const wR = Math.sin(2 * Math.PI * (f + det) * t) + 0.18 * Math.sin(2 * Math.PI * (f * 2 + det) * t)
    const g = (k === 0 ? 0.2 : 0.12) * fade * breath
    l += wL * g
    r += wR * g
  }
  // sub: one soft note per chord, slight swell
  const sub = Math.sin(2 * Math.PI * bass[cIdx] * t) * 0.16 * fade * (0.7 + 0.3 * Math.sin((2 * Math.PI * t) / 4))
  l += sub
  r += sub

  // plucked arpeggio: 2 notes per second, decaying
  const step = Math.floor(t * 2) % 4,
    sLocal = (t * 2) % 1,
    pluck = Math.exp(-sLocal * 5) * (1 - Math.exp(-sLocal * 60))
  const af = arp[cIdx][step],
    pan = step % 2 === 0 ? 0.38 : 0.62,
    a = Math.sin(2 * Math.PI * af * t) * pluck * 0.07
  l += a * (1 - pan * 0.6)
  r += a * (0.4 + pan * 0.6)

  // gentle pulse every beat (0.5 s): filtered noise-free "tick" via short sine burst at 2 kHz
  const bLocal = (t * 2) % 1,
    tick = Math.exp(-bLocal * 40) * (1 - Math.exp(-bLocal * 400)) * Math.sin(2 * Math.PI * 1800 * t) * 0.012
  l += tick
  r += tick * 0.8

  lpL += 0.09 * (l - lpL)
  lpR += 0.09 * (r - lpR)
  const loopEnv = Math.min(1, t / 0.3, (seconds - t) / 0.3)
  const sL = Math.max(-1, Math.min(1, lpL * 0.7 * loopEnv)),
    sR = Math.max(-1, Math.min(1, lpR * 0.7 * loopEnv))
  buf.writeInt16LE(Math.round(sL * 32767), 44 + i * 4)
  buf.writeInt16LE(Math.round(sR * 32767), 44 + i * 4 + 2)
}
fs.writeFileSync(outFile, buf)
console.log('wrote', path.relative(process.cwd(), outFile), `${seconds}s`, `${(buf.length / 1024 / 1024).toFixed(2)} MB`)

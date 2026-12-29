// Run with node scripts/draw.mjs. All coordinates are in logical pixels.
import { writeFileSync } from 'node:fs'

const ink = '#111027',
  deep = '#1b1938',
  dark = '#29254b',
  blue = '#403966',
  mauve = '#665282',
  cream = '#fff3cb',
  gold = '#ffcd71',
  orange = '#f5874e',
  red = '#bb4441',
  pink = '#fa8181',
  mint = '#74edcf',
  sea = '#339ba2',
  teal = '#21536c',
  white = '#fff8e5'
let svg, seed, css
function rand(n) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return Math.floor((seed / 4294967296) * n)
}
function box(x, y, w, h, c, extra = '') {
  svg += '<path fill="' + c + '" d="M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z"' + extra + '/>'
}
function group(x = 0, y = 0, attr = '') {
  svg += '<g transform="translate(' + x + ' ' + y + ')" ' + attr + '>'
}
function end() {
  svg += '</g>'
}
function motion(cls) {
  svg += '<g class="' + cls + '">'
}

function define(id, draw) {
  const scene = svg
  svg = ''
  draw()
  defs += '<g id="' + id + '">' + svg + '</g>'
  svg = scene
}
function use(id, x = 0, y = 0) {
  svg += '<use href="#' + id + '" x="' + x + '" y="' + y + '"/>'
}
function save(name, w, h, title) {
  const data = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 3}" height="${h * 3}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" role="img">
<title>${title}</title>
<style>${poster}${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs><clipPath id="frame"><path d="M5 0H${w - 5}v2h3v3h2V${h - 5}h-2v3h-3v2H5v-2H2v-3H0V5h2V2h3Z"/></clipPath>${defs}</defs>
<g clip-path="url(#frame)">${svg}</g></svg>\n`
  writeFileSync(new URL('../assets/' + name + '.svg', import.meta.url), data)
  const still = data.replace(/<style>[\s\S]*?<\/style>/, '<style>' + poster + '</style>')
  writeFileSync(new URL('../assets/' + name + '-still.svg', import.meta.url), still)
}
// Seven-row pixel lettering. Each row is a five-bit mask.
const font = {
  5: [31, 16, 16, 30, 1, 1, 30],
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [15, 16, 16, 16, 16, 16, 15],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [15, 16, 16, 23, 17, 17, 15],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14],
  J: [7, 2, 2, 2, 2, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 21, 10],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  a: [0, 0, 14, 1, 15, 17, 15],
  b: [16, 16, 30, 17, 17, 17, 30],
  c: [0, 0, 15, 16, 16, 16, 15],
  d: [1, 1, 15, 17, 17, 17, 15],
  e: [0, 0, 14, 17, 31, 16, 15],
  f: [3, 4, 15, 4, 4, 4, 4],
  g: [0, 0, 15, 17, 17, 15, 1, 14],
  h: [16, 16, 30, 17, 17, 17, 17],
  i: [4, 0, 4, 4, 4, 4, 4],
  j: [2, 0, 2, 2, 2, 2, 18, 12],
  k: [16, 16, 18, 20, 24, 20, 18],
  l: [6, 2, 2, 2, 2, 2, 7],
  m: [0, 0, 26, 21, 21, 21, 21],
  n: [0, 0, 30, 17, 17, 17, 17],
  o: [0, 0, 14, 17, 17, 17, 14],
  p: [0, 0, 30, 17, 17, 30, 16, 16],
  q: [0, 0, 15, 17, 17, 15, 1, 1],
  r: [0, 0, 11, 12, 8, 8, 8],
  s: [0, 0, 15, 16, 14, 1, 30],
  t: [4, 4, 15, 4, 4, 4, 3],
  u: [0, 0, 17, 17, 17, 17, 15],
  v: [0, 0, 17, 17, 17, 10, 4],
  w: [0, 0, 17, 17, 21, 21, 10],
  x: [0, 0, 17, 10, 4, 10, 17],
  y: [0, 0, 17, 17, 17, 15, 1, 14],
  z: [0, 0, 31, 2, 4, 8, 31],
  6: [14, 16, 16, 30, 17, 17, 14],
  0: [14, 17, 19, 21, 25, 17, 14],
  1: [4, 12, 4, 4, 4, 4, 14],
  2: [14, 17, 1, 2, 4, 8, 31],
  3: [30, 1, 1, 14, 1, 1, 30],
  4: [2, 6, 10, 18, 31, 2, 2],
  9: [14, 17, 17, 15, 1, 1, 14],
  '?': [14, 17, 1, 2, 4, 0, 4],
  '-': [0, 0, 0, 15, 0, 0, 0],
  '!': [4, 4, 4, 4, 4, 0, 4],
  '.': [0, 0, 0, 0, 0, 0, 4],
  '/': [1, 1, 2, 4, 8, 16, 16],
  '+': [0, 4, 4, 31, 4, 4, 0],
}
function label(str, x, y, c = cream, size = 1, center = false, bold = 0) {
  let d = '',
    pos = 0
  for (const l of str) {
    if (l === ' ') {
      pos += 4
      continue
    }
    // A wider M keeps both counters open in the title lettering.
    const wide = bold && l === 'M'
    const glyph = wide ? [99, 119, 127, 107, 99, 99, 99] : font[l]
    const rows = glyph.map((n) => n.toString(2).padStart(wide ? 7 : 5, '0'))
    const cols = [...rows[0]].map((_, i) => i).filter((i) => rows.some((row) => row[i] === '1'))
    rows.forEach((r, i) => {
      for (const m of r.matchAll(/1+/g)) {
        const len = m[0].length + (wide ? 0 : bold)
        d += 'M' + (pos + m.index - cols[0]) + ' ' + i + 'h' + len + 'v1h-' + len + 'z'
      }
    })
    pos += cols.at(-1) - cols[0] + 2 + (wide ? 0 : bold)
  }
  if (center) x -= Math.floor(((pos - 1) * size) / 2)
  svg +=
    '<path transform="translate(' + x + ' ' + y + ') scale(' + size + ')" fill="' + c + '" d="' + d + '"/>'
}
function sprite(x, y, art, palette) {
  const paths = {}
  art
    .trim()
    .split('\n')
    .forEach((line, j) => {
      for (const m of line.trim().matchAll(/(.)\1*/g)) {
        const color = palette[m[1]]
        if (!color) continue
        const w = m[0].length
        paths[color] = (paths[color] || '') + 'M' + m.index + ' ' + j + 'h' + w + 'v1h-' + w + 'z'
      }
    })
  group(x, y)
  for (const [color, d] of Object.entries(paths)) svg += '<path fill="' + color + '" d="' + d + '"/>'
  end()
}
function disc(x, y, r, c) {
  let d = ''
  for (let i = -r; i <= r; i++) {
    const w = Math.round(Math.sqrt(r * r - i * i))
    d += 'M' + (x - w) + ' ' + (y + i) + 'h' + (2 * w + 1) + 'v1H' + (x - w) + 'z'
  }
  svg += '<path fill="' + c + '" d="' + d + '"/>'
}
function star(x, y, c = cream) {
  box(x - 2, y, 5, 1, c)
  box(x, y - 2, 1, 5, c)
}
function panel(x, y, w, h, c, edge = ink) {
  box(x + 2, y, w - 4, h, edge)
  box(x, y + 2, w, h - 4, edge)
  box(x + 2, y + 1, w - 4, h - 2, c)
  box(x + 1, y + 2, w - 2, h - 4, c)
}
function at(x, y, draw, scale = '1') {
  group(x, y)
  svg += '<g transform="scale(' + scale + ')">'
  draw()
  end()
  end()
}
const fps = 12
let frames, still, poster, counter, defs
function clamp(n) {
  return Math.max(0, Math.min(1, n))
}
function move(t, a, b, x, y) {
  return Math.round(x + (y - x) * clamp((t - a) / (b - a)))
}
function track(fn, draw) {
  const name = 'frame' + counter++,
    samples = []
  let last
  for (let f = 0; f < frames; f++) {
    const v = fn(f / fps)
    if (v === last) continue
    samples.push(((f * 100) / frames).toFixed(4) + '%{' + v + '}')
    last = v
  }
  if (samples.length > 1)
    css +=
      '@keyframes ' +
      name +
      '{' +
      samples.join('') +
      '}.' +
      name +
      '{animation:' +
      name +
      ' ' +
      frames / fps +
      's step-end infinite}\n'
  poster += '.' + name + '{' + fn(still) + '}\n'
  motion(name)
  draw()
  end()
}
function shift(fn, draw) {
  track((t) => {
    const [x, y] = fn(t)
    return 'transform:translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'
  }, draw)
}
function show(fn, draw) {
  track((t) => 'opacity:' + (fn(t) ? 1 : 0), draw)
}
function between(a, b, draw) {
  show((t) => t >= a && t < b, draw)
}
function checkMark(x, y, color = mint) {
  sprite(
    x,
    y,
    `
  .......gg
  ......ggg
  .....ggg
  gg..ggg
  gggggg
  .gggg
  ..gg`,
    { g: color },
  )
}

function makeStrip(name, seconds, freezeAt, title, heights, draw) {
  for (const small of [false, true]) {
    svg = defs = poster = ''
    seed = 26
    frames = seconds * fps
    still = freezeAt
    counter = 0
    css = `
@keyframes pulse{50%{opacity:.35}}
.light{animation:pulse 2s steps(4) infinite}
.spark{animation:pulse 2s steps(4) infinite reverse}
@keyframes bob{50%{transform:translateY(-2px)}}
.float{animation:bob 2s steps(2) infinite}
`
    const w = small ? 180 : 344,
      h = heights[Number(small)]
    draw(w, h, small)
    save(name + (small ? '-mobile' : ''), w, h, title)
  }
}

// The ribbons are drawn in pixel columns. Each layer drifts at its own speed.
function polarSky(width, horizon, dusk) {
  const period = frames / fps === 8 ? 8 : frames / (2 * fps)
  css += `
  @keyframes polarWave{0%,100%{transform:translate(-8px,0)}50%{transform:translate(7px,-3px)}}
  @keyframes polarLight{0%,100%{opacity:.55}55%{opacity:1}}
  @keyframes streak{0%,63%{transform:translate(0,0);opacity:0}64%{opacity:1}75%,100%{transform:translate(-62px,31px);opacity:0}}
  .wave{animation:polarWave ${period}s steps(15) infinite}
  .veil{animation:polarWave ${period}s steps(15) infinite -${period / 2}s}
  .rays{animation:polarLight ${period / 2}s steps(9) infinite}
  .meteor{animation:streak ${period}s steps(31) infinite -${period / 2}s;opacity:0}`
  const skyColors = dusk
    ? [
        '#141334',
        '#1b193e',
        '#292454',
        '#3d3369',
        '#57417d',
        '#754e8b',
        '#9b5d94',
        '#b5648e',
        '#d77988',
        '#ef9688',
        '#ffb480',
        '#ffcd90',
      ]
    : [
        '#080d26',
        '#0e1636',
        '#121e48',
        '#182858',
        '#1a356b',
        '#244579',
        '#285a85',
        '#366993',
        '#4b76a4',
        '#787fb9',
        '#a58dcc',
        '#edabd2',
      ]
  for (const [i, c] of skyColors.entries()) {
    const top = Math.floor((horizon * i) / skyColors.length)
    box(0, top, width, horizon - top, c)
    for (let j = 0; j < 18; j++) box(rand(width), top - rand(2), rand(10) + 1, 1, c)
  }
  for (let n = 0; n < (dusk ? 1 : 2); n++) {
    motion(n ? 'wave' : 'veil')
    const bands = n
      ? ['#52eebe12', '#44eddd23', '#34efda45', '#40ffd366', '#66ffc4b0', '#acfbcfdb']
      : ['#755cff11', '#895eff33', '#9862ff4f', '#b774ff66', '#b887ffa0', '#d5afffc4']
    const strokes = bands.map(() => ['', ''])
    for (let x = -12; x < width + 14; x++) {
      const a = x * (230 / width)
      const fold = n
        ? 30 + 12 * Math.sin(a / 36 + 0.4) + 6 * Math.sin(a / 16) - 4 * Math.cos(a / 10)
        : 32 + 15 * Math.cos(a / 34 + 0.7) + 5 * Math.sin(a / 12)
      const y = Math.round((fold * horizon) / 69)
      const size = Math.round(15 + 7 * Math.cos(a / 9) + 9 * (1 + Math.sin(a / 21)) + rand(8))
      const cuts = [
        size,
        Math.round(size * 0.68),
        Math.round(size * 0.43),
        Math.round(size * 0.23),
        Math.round(size * 0.1),
        1,
        0,
      ]
      const phase = rand(5) === 0 ? 1 : 0
      for (let j = 0; j < bands.length; j++) {
        const low = y - cuts[j + 1],
          high = Math.max(0, y - cuts[j])
        if (low > high) strokes[j][phase] += 'M' + x + ' ' + high + 'h1V' + low + 'h-1Z'
      }
    }
    for (let k = 0; k < 2; k++) {
      if (k) motion('rays')
      for (let j = 0; j < strokes.length; j++)
        svg += '<path fill="' + bands[j] + '" d="' + strokes[j][k] + '"/>'
      if (k) end()
    }
    end()
  }
  for (let i = 0; i < width * 0.59; i++) {
    const x = rand(width),
      y = rand(horizon - 9)
    motion(i % 2 ? 'spark' : 'light')
    box(x, y, 1, 1, i % 4 ? '#aae4fa' : cream)
    end()
  }
  for (const [x, y] of [
    [14, 34],
    [49, 18],
    [97, 12],
    [134, 24],
    [174, 13],
    [206, 41],
  ]) {
    motion('light')
    star(Math.round((x * width) / 230), y, '#c6fff9')
    end()
  }
  group(width - 58, 13)
  motion('meteor')
  for (let i = 0; i < 12; i++) box(i * 2, -i, 2, 1, '#dafffc', ' opacity="' + (1 - i / 12).toFixed(2) + '"')
  star(0, 0)
  end()
  end()
}
function pine(x, y, h, shade, light) {
  box(x - 1, y - h, 2, h, shade)
  for (let j = 2; j < h - 2; j++) {
    const spread = Math.floor(j * 0.24 * (0.7 + (0.3 * (j % 6)) / 5)) + rand(2)
    box(x - spread, y - h + j, spread * 2 + 1, 1, shade)
    if (j % 6 === 2 && spread > 0) box(x - spread, y - h + j, spread, 1, light)
  }
}
function summit(x, y, size, lit, shade, ice) {
  group(x, y)
  let offset = 0
  for (let j = 0; j < size; j++) {
    if (j % 3 === 0) offset += rand(3) - 1
    const edge = Math.floor(j * 1.23) + rand(3),
      ridge = Math.floor(j * 0.29) + offset
    box(-edge, j, edge * 2 + 2, 1, shade)
    box(-edge, j, edge + ridge + 1, 1, lit)
    if (j < size * 0.4) {
      const cap = j < size * 0.17 ? edge : Math.max(0, edge - Math.floor((j - size * 0.17) * 3))
      if (cap > 0) box(-cap, j, cap + ridge + 1, 1, ice)
      if (j < size * 0.21) box(ridge, j, Math.max(1, edge - ridge), 1, '#8088c2')
    }
    if (j > 6 && j < size * 0.65) {
      box(-edge + rand(3), j, 1 + rand(4), 1, ice)
      box(ridge + Math.floor(j * 0.55), j, rand(3) + 1, 1, lit)
    }
  }
  end()
}
function observatory(x, y) {
  group(x, y)
  // Snowy ledge, warm service building and the rotating telescope dome.
  for (let i = 0; i < 44; i++) {
    const span = 14 + Math.floor(i * 0.5) + rand(3)
    box(-span, i, span * 2, 1, '#0a1833')
    box(-span, i, 3 + rand(4), 1, i < 6 ? '#8196ce' : '#374878')
  }
  box(-16, -1, 33, 2, '#a1cffe')
  box(-15, -7, 26, 7, ink)
  box(-14, -6, 23, 5, '#344375')
  box(-16, -8, 28, 2, '#8aa2df')
  for (let i = 0; i < 5; i++) box(-13 + i * 4, -5, 2, 3, i === 3 ? orange : gold)
  disc(0, -15, 10, ink)
  disc(0, -15, 9, '#6979ad')
  disc(-2, -16, 7, '#b5d6eb')
  for (let i = 0; i < 8; i++) {
    box(-4 + i, -24 + i, 4, 3, '#273357')
    box(-4 + i, -24 + i, 1, 2, '#8ea2d9')
  }
  for (let i = 0; i < 10; i++) {
    box(-6 - i, -21 - i, 5, 4, ink)
    box(-6 - i, -21 - i, 3, 2, '#92a3ce')
  }
  box(-16, -31, 6, 4, ink)
  for (let i = 0; i < 5; i++) {
    box(-17 + i, -28 - i, 3, 3, ink)
    box(-17 + i, -28 - i, 1, 2, mint)
    box(-12 + i, -24 - i, 1, 2, '#8abaf5')
  }
  box(-11, -15, 22, 14, ink)
  box(-10, -14, 20, 12, '#465b8a')
  box(-10, -14, 13, 12, '#7c90ba')
  box(-11, -15, 22, 2, '#b4daef')
  box(-10, -11, 20, 5, ink)
  for (let j = 0; j < 5; j++) box(-9 + j * 4, -10, 3, 3, j < 3 ? gold : orange)
  box(13, -21, 1, 21, ink)
  box(11, -18, 5, 1, ink)
  motion('spark')
  disc(13, -21, 2, '#ff719a66')
  box(12, -22, 3, 2, pink)
  end()
  end()
}

const dyes = {
  k: '#0d1024', // ink
  h: '#20192b',
  b: '#42263a',
  u: '#6d4353', // curls
  f: '#291c2b',
  e: '#502c33', // beard
  r: '#9f473a',
  o: '#d07445',
  s: '#ec9556',
  l: '#ffc27b', // skin
  w: cream,
  a: orange,
  g: gold,
  j: '#a95035',
  c: '#6c3235', // leather
  t: sea,
  m: mint,
  d: teal,
  i: '#1d344c',
  y: '#48c9b7', // fabric
  n: '#252444',
  p: '#38416b',
  q: '#536394',
}
// The head is shared by all poses. Body coordinates are relative to the floor.
function rangerHead() {
  define('ranger-head', () =>
    sprite(
      -6,
      -43,
      `
    .....kkk.kkkk
    ...kkubbkbuubkk
    ..kubhbhhbhhbhk
    .kbhhhkhhhbhhhbk
    kbhhbhhhbooolsk
    khhkhhhoosssslk
    .khhhrrosfffsfk
    .khhosrooslkslk
    ..khrorooskksslk
    ...khooesssoook
    ....kroeffffffk
    .....krefffllfk
    ......kfefffffk
    .......kkffefk
    .........kkkk`,
      dyes,
    ),
  )
}
// Each entry gives the body origin, head offset, and body pixels.
const ranger = {
  rest: [
    -12,
    -32,
    0,
    1,
    `
    ..........krroo
    ....kkkkk.krroo
    ....kmytykkrrook
    .....kttyyykroorkk
    ....kykddttymymmmk
    ...ktkttymktddtgwtkk
    ....kkttymmktggidyktk
    .....kttymmkjaktgtkdtk
    ....kdttymkjakidgtkdtk
    ....kdttymkakiqdgtkddtk
    ....kdttymkkiipdgtkddtk
    ...kdttymkkciipdgtkiidtk
    ...kdtttmkccgwwgcckiidtk
    .kkkdtttykccggaactkiidtk
    kggakdttykgknnnkgdkiddtk
    kajjjkdttykkpppkgtkjjjk
    kjjcgkdtjggknnpkdtykcjjk
    kcakwwkdjjaaknnkkdtkcck
    kjccggckccjkqknnkkdkkk
    kjjjccjckkkpqknnppkk
    .kcccccknnppqkinnpk
    ..kkkkkknnppqkinnpk
    ..diiiiknnppqkinnpk
    ..gddddknnppqkinnppk
    ..kggggknppqqkinnppk
    ...kkkkknppqqkinnppk
    ....kjjjagpqkkiccjjjk
    ....kccjjqkk..kcccek
    ....kcjjjakk..keccjjkk
    ....kcjjjjaak.keccccjjk
    ....kccccccck.kfeeeeeek
    .....kkkkkkk...kkkkkkk`,
  ],
  idle: [
    -12,
    -33,
    0,
    0,
    `
    ..........krroo
    ....kkkkk.krroo
    ....kmytykkrrook
    .....kttyyykroorkk
    ....kykddttymymmmk
    ...ktkttymktddtgwtkk
    ....kkttymmktggidyktk
    .....kttymmkjaktgtkdtk
    ....kdttymkjakidgtkdtk
    ....kdttymkakiqdgtkddtk
    ....kdttymkkiipdgtkddtk
    ...kdttymkkciipdgtkiidtk
    ...kdtttmkccgwwgcckiidtk
    .kkkdtttykccggaactkiidtk
    kggakdttykgknnnkgdkiddtk
    kajjjkdttykkpppkgtkjjjk
    kjjcgkdtjggknnpkdtykcjjk
    kcakwwkdjjaaknnkkdtkcck
    kjccggckccjkqknnkkdkkk
    kjjjccjckkkpqknnppkk
    .kcccccknnppqknnppk
    ..kkkkkknnppqkinnpk
    ..diiiiknnppqkinnpk
    ..gddddknnppqkinnppk
    ..kggggknppqqkinnppk
    ...kkkkknppqqkinnppk
    .....kknnppqkkinnpkk
    ....kjjjagqk..kccjjjk
    ....kccjjqk...kcccek
    ....kcjjjakk..keccjjkk
    ....kcjjjjaak.keccccjjk
    ....kccccccck.kfeeeeeek
    .....kkkkkkk...kkkkkkk`,
  ],
  // During each planted phase the boot moves back three pixels per tick.
  run0: [
    -16,
    -34,
    2,
    -1,
    `
    ................krroo
    ..........kkkkk.krroo
    ..........kmytykkrrook
    ...........kttyyykroorkk
    ..........kykddttymymmmk
    .........kkkttymktddtgwtkk..kkk
    ........kkmmttymkttggidyktkkjjjk
    ......kkmmyyttymkjaktgtkdtkiccjjk
    .....kdttyttttdkjakidgtkdtidccck
    .....kdtttttddkjakiqdgtkdiddtkk
    .....kdtttydkkjakiipdgtkiddtk
    ......kdttykdjakciipdgtkdttk
    .......kdttykajccgwwgcckdtk
    .....kkkdtjggkjccggaactkdtk
    ....kggakdjjaakgknnnkgdkkk
    ..kkkajjjkccjkdgkpppkgtk
    kkttkjjcggkkktdgknnpkdtyk
    dtiikcakwwkjkgknnnnkkdtk
    gdiikjccggcjkkkpqknnkkdk
    kgddkjjjccjckppqkkinnpkk
    .kgggkcccccknppqkkinnppk
    ..kkkkkkkkknnppqk.kiinnpk
    ....kcjcccknnppqk..kinnppk
    ....kcjjjagppqqk...kinnpk
    ....kcjajjcppqqk....kinnpk
    .....kccjjcppqk.....kinnpkk
    ......kcccnnnk......kiccjjjk
    .......kkkkkk........kcccek
    .....................keccjjkk
    .....................keccccjjk
    .....................kfeeeeeek
    ......................kkkkkkk`,
  ],
  run1: [
    -15,
    -33,
    2,
    0,
    `
    ...............krroo
    .........kkkkk.krroo
    .........kmytykkrrook
    ..........kttyyykroorkk
    .........kykddttymymmmk
    ........ktkttymktddtgwtkk
    .........kkttymmktggidyktk
    .........kdttymkjaktgtkdtkkkk
    ........kdttymkjakidgtkdtkjjjk
    .......kkdttymkakiqdgtkdttccjjk
    ......kdttyymkakiipdgtkttdccck
    ......kdtttmkakciipdgtktdddik
    ......kdtttyykccgwwgccktdiik
    ....kkkkkdtttykkggaactktikk
    ...kggaaakdttjggknnkgdkkk
    ...kajjjjjkddjjaakpkgtk
    ..kkjjcggcckkccjknpkdtyk
    kktkcakwwkjkgkdknnkkdtk
    dtikjccggcjkkkkqknnkkdk
    gdikjjjccjcknppqknnppkk
    kgddkcccccknnppqkinnppk
    .kggkkkkkkcnnppqkinnppk
    ..kkkkccjjcnnppqkkinnppk
    ......kcccpqqppqkkiinnpk
    .......knnpnppqqk.kinnppk
    ........kknnppqqk.kinnpk
    ..........knppqk..kinnpk
    ...........kknk..kccjjjk
    .............k...kcccek
    .................keccjjkk
    .................keccccjjk
    .................kfeeeeeek
    ..................kkkkkkk`,
  ],
  run2: [
    -14,
    -32,
    2,
    1,
    `
    ..............krroo
    ........kkkkk.krroo
    ........kmytykkrrook
    .........kttyyykroorkk
    ........kykddttymymmmk
    .......ktkttymktddtgwtkk
    ........kkttymmktggidyktk
    ........kkttymmkaktgtktk
    .........kdttymkkidgtktk
    .........kdttymkiqdgtkk
    ........kdttymkiipdgtkk
    ........kdttymkiipdgtkkkk
    ........kdttyykkkkkcckjjjk
    ...kkkkkkdttttyyjggktkccjjk
    ..kggaaakdttttttjjaakkccck
    ..kajjjjjkkdddttccjktkiik
    ..kjjcggcckkkkddddkdtykk
    ..kcakwwkjkgknkkkkkdtk
    kkkjccggcjkkkppqkpkkdk
    dtkjjjccjckccnppqkpkkk
    gddkccccckjjagnppqkpk
    kggdkkkkkjajjcqqppqkk
    .kkgggggkccjjcppnppqk
    ...kkkkk.kcccpppnppqqk
    ..........kknnnnnppqkk
    ............kkkknnnkpk
    .............kcckkkppk
    .............kcccenpk
    .............keccjjkk
    .............keccccjjk
    .............kfeeeeeek
    ..............kkkkkkk`,
  ],
  run3: [
    -15,
    -33,
    2,
    0,
    `
    ...............krroo
    .........kkkkk.krroo
    .........kmytykkrrook
    ..........kttyyykroorkk
    .........kykddttymymmmkk
    ........ktkttymktddtgwtkk
    .........kkttymmktggidykk
    .........kkttymmkaktgtkdk
    ..........kkdttymkidgtkik
    ..........kkdttymkqdgtkk
    ..........kdkdttymkdkkkk
    .........kkdkdttymkkyjggk
    .........tkjakdttyyytjjaak
    ....kkkkkkktdkdttttttccjk
    ...kggaaagaktkdtttttdddk
    ...kajjjjjjktdkkddddkkk
    ..kkjjcggccktdgkkkkkdtyk
    kktkcakwwkjkgknnnnkkdtk
    dtikjccggcjkkknpppkkkdkk
    gdikjjjccjckknnnnnppnkkqk
    kgddkccccckddkknnnnnnppqk
    .kgggkkkkkkgg.kkkknnnppqk
    ..kkkkggkk.kkkikjjjagqnk
    ......kk.....kikccjjqkk
    .............kikcjjjakk
    .............kikcjjjjaak
    ............kkikccccccck
    ...........kccjjkkkkkkk
    ...........kcccepk
    ...........keccjjkk
    ...........keccccjjk
    ...........kfeeeeeek
    ............kkkkkkk`,
  ],
  run4: [
    -16,
    -34,
    2,
    -1,
    `
    ................krroo
    ..........kkkkk.krroo
    ..........kmytykkrrook
    ...........kttyyykroorkk
    ..........kykddttymymmmkk
    .........ktkttymmkkdtgwtkk..kkk
    ..........kkttymymmkgidykk.kjggk
    .......kkkkkttymtyymkktkdkkdjjaak
    ......kidttkkkdttttymmkkikdtccjk
    .....kiidtdktdkddtttyymmkdttykk
    ......kidttkddjkkddtttyydttyk
    ......kiddtkdjakckkdttdttyyk
    .......kiddkjajccgwkdddtttk
    .....kkkkkkktdjccggakkdtttk
    ....kggaaagaktdgknnnkgkkdk
    ..kkkajjjjjjktdgkpppkgtkk
    kkttkjjcggccktdgknnpkdtyk
    dtiikcakwwkjkgknnnnkkdtk
    gdiikjccggcjkkkpppqqkkdk
    kgddkjjjccjckknnnpppqqkk
    .kgggkccccckgdknnnppppqk
    ..kkkgkkkkkkkgnkknnnnppqk
    ....kkkkkkkkiknppknnnppqk
    ....keccccjnnpppk.kknppqk
    ....kecjjjcnnppk....knppqk
    .....keecccnnpk.....knppqkk
    ......keeeiiik......knjjjagk
    .......kkkkkk........kccjjk
    .....................kcjjjakk
    .....................kcjjjjaak
    .....................kccccccck
    ......................kkkkkkk`,
  ],
  run5: [
    -15,
    -33,
    2,
    0,
    `
    ...............krroo
    .........kkkkk.krroo
    .........kmytykkrrook
    ..........kttyyykroorkk
    .........kykddttymymmmkk
    ........ktkttymmkddtgwtkk
    .........kkttymymkkgidykk
    .........kkttymtymmkgtkdk.kkk
    ..........kkkdtttyymkkkikkjggk
    ........kkktdkddtttymmkkkyjjaak
    .......kidkddjkkdtttyymyytccjk
    .......kidkdjakckddtdttytttdk
    .......kidkjajccgkkddttttddk
    ....kkkkkkktdjccggakdtttdkk
    ...kggaaagaktdgknnnkkkdkk
    ...kajjjjjjktdgkpppkgtk
    ..kkjjcggccktdgknnpkdtyk
    kktkcakwwkjkgknnnnkkdtk
    dtikjccggcjkkkkpqkkkkdk
    gdikjjjccjckknnppqqk.kk
    kgddkccccckddknnpppqk
    .kgggkkkkkkggiknnpppqk
    ..kkkkggkkckkinknnnppqk
    ......kkeenppnnpknnnppqk
    .......kiininnpppkknppqk
    ........kkiinnppk.knppqk
    ..........kinnpk..knppqk
    ...........kkik..kjjjagk
    .............k...kccjjk
    .................kcjjjakk
    .................kcjjjjaak
    .................kccccccck
    ..................kkkkkkk`,
  ],
  run6: [
    -14,
    -32,
    2,
    1,
    `
    ..............krroo
    ........kkkkk.krroo
    ........kmytykkrrook
    .........kttyyykroorkk
    ........kykddttymymmmkk
    .......ktkttymktddtgwtkk
    ........kkttymmktggidykk
    ........kkttymymkktgtkdk
    .........kkkdttymkdgtkik
    .........ktdkdttymkgtkk
    .........kddkdttymkgtk
    .........kdjakdttymkkkkkk
    ........kkjajckddttyyyjggk
    ...kkkkkkktdjcckdtttttjjaak
    ..kggaaagaktdgkkdtttttccjk
    ..kajjjjjjktdgkpkkddddddk
    ..kjjcggccktdgknnpkkkkkk
    ..kcakwwkjkgknnnnkkdtk
    kkkjccggcjkkkppqkpkkdk
    dtkjjjccjcknnppqknppkk
    gddkccccckdknnppqkppk
    kggdkkkkkdggknnppqkpk
    .kkgggggkgkkknnppqkppk
    ...kkkkk.keeeknnppqkpk
    ..........kkiiknnppqk
    ............kkknnppqk
    .............kjjjagqqk
    .............kccjjpqk
    .............kcjjjakk
    .............kcjjjjaak
    .............kccccccck
    ..............kkkkkkk`,
  ],
  run7: [
    -15,
    -33,
    2,
    0,
    `
    ...............krroo
    .........kkkkk.krroo
    .........kmytykkrrook
    ..........kttyyykroorkk
    .........kykddttymymmmk
    ........ktkttymktddtgwtkk
    .........kkttymmktggidyktk
    .........kkttymmkaktgtktk
    ..........kdttymkkidgtkk
    ..........kdttymkiqdgtk
    ..........kdttymkipdgtkk
    .........kkdttymkipdgtkjk
    .........tkdtttykkwgcckjjk
    ....kkkkkkkdttttyykkctkck
    ...kggaaagakkdtttjggkdkk
    ...kajjjjjjktkddtjjaakk
    ..kkjjcggccktdkkdccjktyk
    kktkcakwwkjkgknnkkdkdtk
    dtikjccggcjkkkpqknkkkdkk
    gdikjjjccjcknnppqknnikkpk
    kgddkccccckknnppqkiiinnpk
    .kgggkkkkkkknnppqkkiinnpk
    ..kkkkggkk.kknnppqkjjpik
    ......kk....knnppqkepkk
    ............knnppqkjjkk
    .............knppqqkcjjk
    ............kknppqqkeeek
    ...........kjjjagqkkkkk
    ...........kccjjqk
    ...........kcjjjakk
    ...........kcjjjjaak
    ...........kccccccck
    ............kkkkkkk`,
  ],
  jump: [
    -17,
    -38,
    1,
    -1,
    `
    ................................kkk
    ...............................kjjjk
    ..............................kiccjjk
    .............................kidccck
    ................krroo........kiddtk
    ..........kkkkk.krroo.......kiddtk
    ..........kmytykkrrook.....kiddtk
    ...........kttyyykroorkk..kkidttk
    ..........kkkddttymymmmkkktiidtk
    ........kkmmttymktddtgwtktddidtk
    ......kkmmyyttymkttggidykdddiik
    .....kdttyttttymkdjaktgtkdiikk
    .....kdttttttddkdjakidgtkikk
    ...kkydtttdddkkdjakiqdgtkk
    ..kjggttddkkkddjakiipdgtk
    ..kjjaadkkttkdjakciipdgtk
    ..kccjdkkkikjajccgwwgcck
    ...kdkkkkkkkkdjccggaactk
    ..kkkkggaaagakdgknnnkgdk
    kktttkajjjjjjkdgkpppkgtk
    ttiiikjjcggcckdgknnpkdtyk
    ddiiikcakwwkjkgknnnnkkdtkk
    ggdiikjccggcjkkkpqknnkkdkpk
    kkgddkjjjccjcknppqkinnnkknpk
    ..kgggkcccccknppqk.kiininnpk
    ...kkkkkkkkknnppqk..kkiinnpk
    .....kkkkkkknnppqk....kinnpk
    ....kcjccckknnppqk....kinnpk
    ....kcjjjagnnppqk....kinnpk
    ....kcjajjcnppqqk....kccjjjk
    .....kccjjcnppqqk....kcccek
    ......kcccpnppqk.....keccjjkk
    .......kkknnnnk......keccccjjk
    ..........kkkk.......kfeeeeeek
    ......................kkkkkkk`,
  ],
}
const pixelsPerTick = 3
const speed = pixelsPerTick * fps
function hero(x, floor, state = () => ({})) {
  rangerHead()
  const pose = (t) => {
    const { lift = 0, running = false, distance = 0 } = state(t)
    if (lift > 0) return 'jump'
    if (!running) return t % 2 < 1 ? 'idle' : 'rest'
    return 'run' + (Math.round(distance / pixelsPerTick) % 8)
  }
  const used = new Set(Array.from({ length: frames }, (_, f) => pose(f / fps)))
  group(x, floor)
  shift(
    (t) => {
      const { x = 0, lift = 0, platform = 0 } = state(t)
      return [x, -lift - platform]
    },
    () => {
      track(
        (t) => 'transform:scaleX(' + (state(t).facing || 1) + ')',
        () => {
          for (const key of used) {
            const [dx, dy, lean, bob, art] = ranger[key]
            show(
              (t) => pose(t) === key,
              () => {
                sprite(dx, dy, art, dyes)
                use('ranger-head', lean, bob)
              },
            )
          }
        },
      )
    },
  )
  end()
}
// At camp he sits on a log with his hands resting on his knees.
function seatedRanger(x, y) {
  rangerHead()
  group(x, y)
  sprite(
    -16,
    -10,
    `
    ...kkkkkkkkkkkkkkkk
    .kkggggggggggggggggkk
    kgajjjjjaaaajjjjjjjagk
    kjccjjcjjccjjjccjccjak
    kcckjcccjjccjjckjjccjk
    kjckcckjccckcckckjccck
    kjccjckcjcckcjkckcjcjk
    kcckkjcckkkccjkcckkcck
    kkkkkkkkkkkkkkkkkkkkkk
    ..kkkkkkkkkkkkkkkkkk`,
    dyes,
  )
  sprite(
    -12,
    -27,
    `
    ..........krroo
    ....kkkkk.krroo
    ....kmytykkrrook
    .....kttyyykroorkk
    ....kykddttymymmmk
    ...ktkttymktddtgwtkk
    ....kkttymmktggidyktk
    .....kttymmkjaktgtkdtkk
    .....kdttymkjakidgtkddtk
    .....kddttymkkiqdgtkdddtkk
    .....kdttttmmkkkkkkkiddjjjk
    .kkkkkddtttttyyjjggkkkjccck
    kggagakdddddttyjjjaakqkkkkk
    kajjjjjkkkkkddtccjjkpppqkkpk
    kjjcggcckkdgkkkkkkpppppqknpk
    kcakwwkjkktgkppppppnnppqkinpk
    kjccggcjkkiiknnnnnnknppqkinpk
    kjjjccjckkkkkkkkkkkknppqkknpk
    .kccccck............knppqkccjjjk
    ..kkkkk.............kjjjagkccck
    ....................kccjjkecjjkk
    ....................kcjjjakeccjjk
    ....................kcjjjaakeeeek
    ....................kcjjjjaakkkk
    ....................kcjjjjaaak
    ....................kcccccccck
    .....................kkkkkkkk`,
    dyes,
  )
  shift(
    (t) => [0, 6 + Number(t % 4 >= 2)],
    () => use('ranger-head'),
  )
  end()
}

const fur = { k: ink, o: orange, r: '#c05438', g: gold, w: cream }
function cat(x, y, stride) {
  group(x, y)
  if (!stride) {
    shift(
      (t) => [0, Math.round(Math.sin(Math.PI * t))],
      () =>
        sprite(
          -14,
          -6,
          `
      .kkk
      kgook.....kk
      krokokkkkkoo
      .kroooooooor
      ..kkrrrrrrrk
      ....kkkkkkk`,
          fur,
        ),
    )
    sprite(
      -7,
      -11,
      `
      ....kkkkkkk
      ..kkoogggook
      .krooogwwwok
      .kroorgwwwok
      kroogogwwwok
      kroorogwwwok
      kroogogwwook
      kroorogwwook
      krogookwwkok
      .kwwwkwwwkwk
      ..kkkkkkkkkk`,
      fur,
    )
  } else {
    shift(
      (t) => [0, Math.floor(6 * t) % 2],
      () =>
        sprite(
          -16,
          -12,
          `
      .kkk
      kgook
      krook..kk
      .krookkoook
      ..krooogook
      ...kkrrrkk
      .....kkk`,
          fur,
        ),
    )
    sprite(
      -8,
      -10,
      `
      ..kkkkkkkkkkk
      .kggorggrooook
      kogoorooroogok
      kooooooooogwwk
      krooooogwwwwwk
      .krggwwwwwrrk
      ..kkkkkkkkkk`,
      fur,
    )
    define('paw', () =>
      sprite(
        -2,
        0,
        `
      kook
      kook
      krrkk
      kwwwk
      .kkk`,
        fur,
      ),
    )
    for (const dx of [-5, 4])
      for (const phase of [0, 2])
        shift(
          (t) => {
            const tick = (Math.round(t * fps) + phase) % 4
            return [dx + [2, -1, -3, 0][tick], tick < 2 ? -5 : -7]
          },
          () => use('paw'),
        )
  }
  group(2, stride ? -16 : -20)
  sprite(
    -6,
    0,
    `
    .kk.......kk
    .kgk.....kgk
    .kogkkkkkgok
    kggoororogggk
    koooororooook
    kooooooooowok
    kooooowwwwwwk
    krowwwwwkwwwk
    .kroowwwwwwk
    ..kroogggok
    ...kkkkkkk`,
    fur,
  )
  box(-2, 6, 2, 1, ink)
  box(4, 6, 2, 1, ink)
  show(
    (t) => t % 4 < 3.6,
    () => {
      box(-2, 5, 2, 2, ink)
      box(4, 5, 2, 2, ink)
    },
  )
  end()
  end()
}
function heart(x, y) {
  sprite(
    x,
    y,
    `
  .kkk..kkk
  kpppkkpppk
  kpwppppprk
  kppppppprk
  .kppppprk
  ..kppprk
  ...kprk
  ....kk`,
    { k: ink, p: '#ff686c', w: cream, r: red },
  )
}

// The distant ridge stays behind two repeating belts of trees.
function landscape(w, floor, scope, dusk = false, scroll = false) {
  const ridge = floor - 22
  box(0, 0, w, floor, ink)
  polarSky(w, ridge, dusk)
  for (let x = -4; x < w + 20; x += 29 + rand(12)) {
    const h = 18 + rand(13)
    summit(x, ridge - h, h, '#556b9f', '#43538b', '#afb6df')
  }
  for (let x = 12; x < w + 20; x += 61 + rand(24)) {
    const h = 23 + rand(16)
    summit(x, ridge - h, h + 6, '#425790', '#273a6d', '#a5d9fa')
  }
  box(0, ridge, w, 26, '#18254a')
  if (scope) observatory(scope, ridge - (scroll ? 28 : 10))
  for (const i of [0, 1]) {
    const id = 'forest' + i,
      period = i ? 96 : 64
    define(id, () => {
      for (let j = 0; j < 4; j++)
        define(id + j, () => pine(0, 0, 10 + j * 5, i ? '#0b1936' : '#1d3160', i ? '#234566' : '#395680'))
      for (let x = 0; x < period; x += 4 + rand(5)) use(id + rand(4), x, rand(5))
    })
    const row = () => {
      for (let x = -period; x <= w + period; x += period) use(id, x, ridge + 7 + i * 9)
    }
    if (scroll) shift((t) => [-Math.floor((t * period) / 8), 0], row)
    else row()
  }
  if (dusk) box(0, 0, w, floor, '#a1305522')
  for (const x of [1, w - 2]) {
    pine(x, floor, 56 + rand(10), '#08142c', '#1d3657')
    pine(x + (x < 5 ? 11 : -11), floor, 33 + rand(10), '#0b1933', '#29466d')
  }
}
function terrain() {
  define('tile', () => {
    box(0, 0, 24, 24, ink)
    for (let j = 0; j < 3; j++) {
      const y = 5 + j * 7
      for (const [x, width] of j % 2
        ? [
            [0, 6],
            [7, 11],
            [19, 5],
          ]
        : [
            [0, 11],
            [12, 11],
          ]) {
        box(x, y, width, 6, j === 0 ? blue : dark)
        box(x + 1, y, width - 2, 1, j === 0 ? mauve : blue)
        box(x + 1, y + 1, 1, 3, blue)
        box(x + width - 4, y + 4, 3, 1, deep)
      }
    }
    sprite(
      0,
      0,
      `
    wwwwwwwwwwwwwwwwwwwwwwww
    mmmwmmmmmmwmmmmmmmwmwmmm
    mttmmmtmmmtmmttmtmmmmmtt
    tttdtttttdtttttttdtttmtt
    dtdkdtmtdkddtdttdkddtttd
    kdk.kdtdk..kdkddk..kdtdk
    .k...ktk....k.kk....ktk.
    .....kdk............kdk.
    ......k..............k..`,
      { k: ink, d: teal, t: sea, m: mint, w: '#cbffcd' },
    )
  })
  define('grass', () =>
    sprite(
      0,
      -10,
      `
    .........g
    ....p...gog
    ...pwp...g..m
    m...p....t.mt
    tm..t..m.tmt...m
    ttm.t..tmtt..mmt
    .dtttm.ttttmttd
    ..dtttmttttttd
    .ttddddttdddddtt
    dddddddddddddddd`,
      { t: sea, d: teal, m: mint, p: pink, w: white, g: gold, o: orange },
    ),
  )
  define('crystal', () =>
    sprite(
      0,
      -15,
      `
    ......k
    .....kwk
    .....kwmk
    ....kwmmk
    ....kwmmk..k
    .k..kwmtk.kmk
    kmk.kmmtkkwmk
    kwmkkmmtkwmtk
    kwmtkmmtkmttk
    .kmtktdtkmtdk
    .kmtttdtttdk
    ..ktttdddtdk
    ..kdddddddk
    .kkkkkkkkkkk
    kkkkkkkkkkkkk`,
      { k: ink, w: white, m: mint, t: sea, d: teal },
    ),
  )
}
function ground(x, y, w) {
  svg += '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="24" overflow="hidden">'
  for (let j = 0; j < w; j += 24) use('tile', j)
  svg += '</svg>'
}
function windowBox(x, y, w, h, color = gold) {
  panel(x, y + 2, w, h, ink)
  panel(x, y, w, h, color)
  panel(x + 2, y + 2, w - 4, h - 4, deep)
  box(x + 5, y + 3, w - 10, 1, blue)
  for (const u of [x + 2, x + w - 4]) box(u, y + 2, 2, 2, cream)
}
function arrow(x, y, c = gold) {
  sprite(
    x,
    y,
    `
    g
    ggg
    ggggg
    gggggg
    ggggg
    ggg
    g`,
    { g: c },
  )
}
function hud(w, title) {
  windowBox(5, 5, w - 10, 19, sea)
  for (let i = 0; i < 3; i++) heart(12 + 11 * i, 11)
  label(title, w / 2, 11, cream, 1, true)
  for (let i = 0; i < 3; i++) arrow(w - 20 - i * 9, 11, [mint, sea, teal][i])
}
function gem(x, y) {
  group(x, y)
  sprite(
    -5,
    -6,
    `
    ...kkkk
    ..kwwggk
    .kwggggak
    .kwgaaogk
    kwgaawgagk
    kwgaagkagk
    kwgaagkagk
    kggaagkagk
    .kggaaggk
    .kaggggok
    ..kaaook
    ...kkkk`,
    { k: ink, w: white, g: gold, a: orange, o: red },
  )
  motion('spark')
  star(3, -4, white)
  end()
  end()
}

// Raised, two-tone cartridge lettering with a dark extrusion.
function logo(text, x, y) {
  const id = 'logo' + y
  define(id, () => label(text, 0, 0, 'currentColor', 3, true, 1))
  group(x, y)
  for (const [c, offsets] of [
    [
      ink,
      [
        [-2, 0],
        [2, 0],
        [0, -2],
        [-2, 4],
        [2, 4],
        [0, 6],
        [-1, -1],
        [1, -1],
        [-1, 5],
        [1, 5],
      ],
    ],
    [
      '#883245',
      [
        [0, 4],
        [0, 3],
      ],
    ],
    [orange, [[0, 2]]],
    [gold, [[0, 0]]],
  ]) {
    group(0, 0, 'color="' + c + '"')
    for (const [dx, dy] of offsets) use(id, dx, dy)
    end()
  }
  svg += '<svg x="-160" width="320" height="9" overflow="hidden" color="' + cream + '">'
  use(id, 160)
  svg += '</svg>'
  end()
}
function arc(t, a, b, height) {
  const f = clamp((t - a) / (b - a))
  return Math.round(4 * height * f * (1 - f))
}
function opening(w, h, small) {
  const floor = h - 20,
    x = small ? 52 : 92,
    cx = w / 2
  landscape(w, floor, w - (small ? 24 : 44), false, true)
  terrain()
  // A 144-pixel course, repeated twice per loop. The cat trails by ten ticks.
  const offset = (t) => (Math.round(t * fps) % (4 * fps)) * pixelsPerTick
  define('course', () => {
    box(56, 0, 32, 20, ink)
    box(56, 10, 32, 10, teal)
    box(56, 11, 32, 1, sea)
    for (let i = 0; i < 9; i++) {
      motion(i % 2 ? 'spark' : 'light')
      box(56 + rand(25), 10 + rand(9), 2 + rand(6), 1, i % 2 ? mint : sea)
      end()
    }
    ground(0, 0, 56)
    ground(88, 0, 56)
    use('grass', 8)
    use('crystal', 119)
    use('grass', 134)
  })
  define('coin', () => gem(0, 0))
  for (let i = -1; i <= Math.ceil(w / 144); i++) {
    group(x + 144 * i, floor)
    shift(
      (t) => [-offset(t), 0],
      () => {
        use('course')
        for (const [j, dy] of [19, 32, 40, 35, 24].entries()) {
          const u = 48 + 12 * j
          // Catch the middle coins with the raised arm and the last one with the boot.
          const reach = [9, 15, 15, 12, 12][j]
          show(
            (t) => i * 144 + u - offset(t) > reach,
            () => use('coin', u, -dy),
          )
          show(
            (t) => {
              const dx = i * 144 + u - offset(t)
              return dx <= reach && dx > reach - 3 * pixelsPerTick
            },
            () => star(u, -dy, cream),
          )
        }
      },
    )
    end()
  }
  // Take off and land on planted strides, a boot length from either bank.
  const leap = (t) => arc(t % 4, 14 / fps, 34 / fps, 20)
  shift(
    (t) => [x - 30, floor - leap(t + 4 - 10 / fps)],
    () => cat(0, 0, true),
  )
  hero(x, floor, (t) => ({ running: true, distance: t * speed, lift: leap(t) }))
  if (small) {
    logo('MUSTAFA', cx, 10)
    logo('EL-GAML', cx, 39)
  } else logo('MUSTAFA EL-GAML', cx, 14)
  const y = small ? 71 : 48
  windowBox(cx - 77, y, 154, 19, mint)
  label('Senior Software Engineer', cx, y + 6, white, 1, true)
  show(
    (t) => t % 2 < 1.5,
    () => {
      windowBox(cx - 46, y + 24, 92, 17)
      arrow(cx - 38, y + 29)
      label('PRESS START', cx + 4, y + 29, gold, 1, true)
    },
  )
}
makeStrip('studio', 8, 5 / fps, 'Mustafa El-Gaml • Senior Software Engineer', [170, 208], opening)

// Close the level behind a pair of shutters while the actors reset.
function restart(w, h) {
  const seconds = frames / fps
  // Start with the shutters open, including on the first paint.
  css += 'g[class^="frame"]{animation-delay:-.5s}\n'
  for (const side of [-1, 1]) {
    shift(
      (t) => [side * move(Math.min(t, seconds - t), 0, 0.42, 0, w / 2 + 5), 0],
      () => {
        box(side < 0 ? -5 : w / 2, 0, w / 2 + 5, h, ink)
        box(w / 2 + (side < 0 ? -2 : 0), 0, 2, h, teal)
        box(w / 2 + (side < 0 ? -1 : 0), 0, 1, h, mint)
      },
    )
  }
}
function burst(x, y, start, color = gold) {
  between(start, start + 0.58, () => {
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      shift(
        (t) => {
          const r = move(t, start, start + 0.5, 6, 18)
          return [x + Math.cos(angle) * r, y + Math.sin(angle) * r]
        },
        () => star(0, 0, i % 2 ? cream : color),
      )
    }
  })
}
function block(x, y, w, h, c) {
  panel(x, y, w, h, ink)
  panel(x + 1, y + 1, w - 2, h - 3, c)
  box(x + 4, y + 2, w - 8, 1, white)
  box(x + 3, y + h - 5, w - 6, 3, ink, ' opacity=".25"')
  for (const u of [x + 3, x + w - 5]) {
    box(u, y + 4, 2, 2, ink)
    box(u, y + h - 7, 2, 2, ink)
  }
}
function plan(w, h, small) {
  const floor = h - 19,
    cx = w / 2,
    spacing = small ? 54 : 90
  landscape(w, floor, null, true)
  terrain()
  ground(0, floor, w)
  use('grass', w - 17, floor)
  if (!small) for (const x of [6, w - 49]) use('crystal', x, floor)
  const hit = 1.25,
    bottom = floor - 61,
    top = bottom - 24
  hud(w, 'LEVEL 1')
  burst(cx, bottom + 2, hit)
  shift(
    (t) => [cx, move(t, hit, 2, top, 32) - arc(t, hit, 2, 4)],
    () => {
      block(-47, 0, 94, 24, gold)
      label('New feature', 0, 8, ink, 1, true)
    },
  )
  const targets = [-spacing, 0, spacing],
    hits = [5, 8.5, 12]
  for (const [i, dx] of targets.entries()) {
    const a = hits[i],
      c = [gold, pink, mint][i]
    burst(cx + dx, bottom + 5, a, c)
    between(1.5, 2.25, () => {
      shift(
        (t) => [cx + move(t, 1.5, 2.25, 0, dx), move(t, 1.5, 2.25, top + 6, top + 12)],
        () => disc(0, 0, 4, c),
      )
    })
    between(2.25, 16, () => {
      shift(
        (t) => [cx + dx, top - arc(t, a, a + 0.42, 4)],
        () => {
          block(-26, 0, 52, 24, c)
          label('Task ' + (i + 1), 0, 8, ink, 1, true)
          show(
            (t) => t >= a,
            () => {
              windowBox(-26, -17, 52, 16, mint)
              checkMark(-21, -13)
              label('Ready', -9, -13, mint)
            },
          )
        },
      )
    })
  }
  // The jumping sprite is 44 pixels tall. Its crown meets the block at the apex.
  const jump = (t, a) => arc(t, a - 5 / fps, a + 5 / fps, floor - bottom - 44)
  // On narrow screens, aim just inside each outside block to leave room for the cat.
  const step = small ? spacing - pixelsPerTick : spacing
  const run = step / speed
  hero(cx, floor, (t) => {
    let x = 0,
      distance = 0,
      running = false,
      facing = 1,
      lift = jump(t, hit)
    for (const [i, a] of hits.entries()) {
      const finish = a - 0.5,
        start = finish - run,
        travel = move(t, start, finish, 0, step)
      x += i ? travel : -travel
      distance += travel
      if (t > start && t < finish) running = true
      if (i === 0 && t >= start && t <= hits[1] - 0.5 - run) facing = -1
      lift += jump(t, a)
    }
    return { x, distance, running, facing, lift }
  })
  cat(small ? 15 : cx - spacing - 32, floor)
  restart(w, h)
}
makeStrip(
  'breakdown',
  16,
  13.25,
  'One new feature splits into three tasks. Mustafa checks that each is ready.',
  [186, 186],
  plan,
)
function assistantSprite(x, y, accent, working) {
  group(x, y)
  panel(-12, -6, 24, 6, blue)
  for (let i = -8; i <= 8; i += 8) {
    disc(i, -3, 2, ink)
    box(i - 1, -4, 2, 2, '#78b1cf')
  }
  panel(-10, -18, 20, 13, accent)
  panel(-7, -16, 14, 10, teal)
  at(0, 0, () => label('AI', 0, -15, cream, 1, true), '-1 1')
  panel(9, -16, 5, 10, ink)
  box(10, -15, 3, 6, accent)
  shift(
    (t) => [0, working(t) ? Math.round(Math.cos(t * 16)) : 0],
    () => {
      box(-2, -22, 4, 4, ink)
      box(-1, -41, 2, 9, ink)
      disc(0, -41, 3, ink)
      disc(0, -41, 2, pink)
      show(
        (t) => working(t) && t % 0.5 < 0.2,
        () => disc(0, -41, 2, gold),
      )
      panel(-15, -33, 30, 10, accent)
      panel(-13, -36, 26, 18, cream)
      box(-10, -35, 19, 2, white)
      panel(-12, -33, 22, 13, ink)
      const blink = (t) => (t + 1) % 4 < 0.15
      for (const dx of [-8, 0]) {
        show(
          (t) => !blink(t),
          () => box(dx, -29, 3, 5, mint),
        )
        show(blink, () => box(dx, -26, 4, 1, mint))
      }
      box(10, -30, 2, 6, accent)
    },
  )
  shift(
    (t) => [working(t) ? -3 : 0, working(t) ? Math.round(2 * Math.cos(t * 23)) : 0],
    () => {
      box(-16, -15, 7, 4, ink)
      panel(-15, -17, 6, 8, accent)
      box(-20, -16, 6, 2, ink)
      box(-20, -11, 6, 2, ink)
      box(-21, -16, 2, 3, ink)
      box(-21, -12, 2, 3, ink)
    },
  )
  end()
}

function bug(x, y) {
  group(x, y)
  motion('float')
  sprite(
    -11,
    -9,
    `
    ....kk..........kk
    ....kpk........kpk
    .....kpk.kkkk.kpk
    ......kkkppppkkk
    ..kk.kppppppppppk.kk
    .kprkppprpppprpppkprk
    .krrkppkkrpprkkppkrrk
    ..kkkrrwwkkkkwwrrkkk
    kk..krwwwwkkwwwwrk..kk
    krkkkrrrkkkkkkrrrkkkrk
    .krkkrrrrrrrrrrrrkkrk
    ..kkkrrkkkrrkkkrrkkk
    ...kkkrrrkkkkrrrkkk
    ..krk.kkrrrrrrkk.krk
    .krk..krkkkkkkrk..krk
    .kk...kk......kk...kk`,
    { k: ink, p: pink, r: red, w: cream },
  )
  end()
  end()
}
function flag(x, y, clear) {
  group(x, y)
  box(-2, -58, 4, 58, ink)
  box(-1, -58, 1, 57, cream)
  disc(0, -58, 3, ink)
  disc(0, -58, 2, gold)
  shift(
    (t) => [0, move(t, clear, clear + 0.5, 10, 0)],
    () => {
      panel(-20, -54, 20, 15, blue)
      show(
        (t) => t < clear,
        () => label('?', -10, -50, cream, 1, true),
      )
      show(
        (t) => t >= clear,
        () => {
          panel(-20, -54, 20, 15, mint)
          checkMark(-15, -50, ink)
        },
      )
    },
  )
  panel(-5, -4, 10, 4, mauve)
  end()
}
function review(w, h, small) {
  const floor = h - 29,
    bot = small ? 17 : 46,
    start = small ? 56 : 116,
    button = small ? 137 : 251
  const size = small ? 18 : 30,
    gap = w / 2 - size,
    right = gap + 3 * size
  const patch = 8,
    push = 13,
    clear = 14.5
  landscape(w, floor, null)
  terrain()
  box(0, floor, w, 29, '#143c63')
  for (let j = 0; j < 38; j++) {
    motion(j % 2 ? 'spark' : 'light')
    box(gap - 4 + rand(3 * size), floor + rand(29), 2 + rand(10), 1, [sea, teal, mint][j % 3])
    end()
  }
  for (const [x, len] of [
    [0, gap],
    [right, w - right],
  ]) {
    ground(x, floor, len)
    box(x, floor + 24, len, 5, ink)
  }
  if (!small) {
    use('grass', 5, floor)
    use('crystal', w - 21, floor)
    cat(82, floor)
  }
  hud(w, 'LEVEL 2')
  const lines = [
    [0, 'AI', 'I drafted code and tests.'],
    [3, 'Mustafa', 'A case is missing!'],
    [5, 'Mustafa', 'Add one more test.'],
    [7, 'AI', 'Adding one more test.'],
    [9, 'Mustafa', 'I will run the tests.'],
    [push, 'Mustafa', 'Running tests...'],
    [clear, 'Mustafa', 'All checks pass!'],
  ]
  windowBox(w / 2 - 84, 33, 168, 34)
  lines.forEach(([time, name, text], i) =>
    between(time, lines[i + 1]?.[0] ?? 18, () => {
      label(name, w / 2, 40, name === 'AI' ? gold : mint, 1, true)
      label(text, w / 2, 53, i === 6 ? mint : white, 1, true)
    }),
  )
  flag(w - (small ? 5 : 42), floor, clear)
  // The two draft tiles leave a hole until the additional test arrives.
  for (const [i, time] of [1, 2, patch].entries()) {
    const x = gap + size * i
    between(time - 0.5, time, () =>
      shift(
        (t) => [
          move(t, time - 0.5, time, bot, x + size / 2),
          floor - move(t, time - 0.5, time, 49, 8) - arc(t, time - 0.5, time, 36),
        ],
        () => star(0, 0, gold),
      ),
    )
    between(time, 18, () => {
      shift(
        (t) => [0, move(t, time, time + 0.25, 8, 0)],
        () => {
          panel(x, floor, size, 14, i === 0 ? gold : mint)
          box(x + 2, floor + 1, size - 4, 1, white)
          if (i) checkMark(x + size / 2 - 4, floor + 3, teal)
          else
            sprite(
              x + size / 2 - 6,
              floor + 4,
              `
        ..k.....k..k
        .k.....k....k
        k.....k......k
        .k...k......k
        ..k.k......k`,
              { k: ink },
            )
        },
      )
    })
  }
  const enemy = right - size / 2
  between(3, patch, () => {
    bug(enemy, floor - 24)
  })
  between(3, 7, () => {
    panel(start - 4, floor - 62, 11, 13, cream)
    label('!', start + 1, floor - 59, red, 1, true, 1)
  })
  burst(enemy, floor - 24, patch)
  const working = (t) => t < 2.25 || (t >= 7 && t < patch + 0.25)
  at(bot, floor, () => assistantSprite(0, 0, orange, working), '-1 1')
  // The player steps on the run switch. The flag only changes after the checks finish.
  const land = push - 2 / fps
  const switchHeight = (t) => move(t, land, push, 6, 0)
  panel(button - 12, floor, 24, 5, blue)
  shift(
    (t) => [button, floor - switchHeight(t)],
    () => {
      panel(-9, 0, 18, 6, orange)
      box(-6, 1, 12, 1, gold)
    },
  )
  burst(button, floor - 54, clear, mint)
  const run = (button - start) / speed
  hero(start, floor, (t) => {
    const distance = move(t, land - run, land, 0, button - start)
    const takeoff = land - 10 / fps
    return {
      running: t > land - run && t < land,
      distance,
      x: distance,
      lift: arc(t, takeoff, land, 14),
      // Follow the top of the switch with planted boots for the last two ticks.
      platform: move(t, takeoff, land, 0, switchHeight(t)),
    }
  })
  between(push, clear, () => {
    for (let i = 0; i < 9; i++) panel(w / 2 - 35 + 8 * i, 72, 7, 6, blue)
    for (let i = 0; i < 9; i++) between(push + i / 6, clear, () => panel(w / 2 - 35 + 8 * i, 72, 7, 6, mint))
  })
  restart(w, h)
}
makeStrip(
  'verify',
  18,
  15.5,
  'AI drafts code and tests. Mustafa spots a missing case, requests one more test and runs the checks himself.',
  [184, 196],
  review,
)
// Pixel emblems for the tool cabinet
const emblems = [
  ['TypeScript', '#3983cb', 'TS'],
  [
    'React',
    '#202a47',
    `
.....cc....cc.....
....c..c..c..c....
....c...cc...c....
....c..c..c..c....
..cccccccccccccc..
.c...c......c...c.
c....c..cc..c....c
c....c..cc..c....c
.c...c......c...c.
..cccccccccccccc..
....c..c..c..c....
....c...cc...c....
....c..c..c..c....
.....cc....cc.....`,
  ],
  [
    'Remix',
    '#242038',
    `
..wwwwwwwwwww.....
..wwwwwwwwwwwww...
...........wwwww..
............wwww..
...........wwwww..
..wwwwwwwwwwwww...
..wwwwwwwwwwww....
............www...
..wwww.......www..
..wwww.......www..
..wwww.......www..
..wwww.......www..
..wwww.......www..
..wwww.......www..`,
  ],
  [
    'Vue',
    '#f6e8c8',
    `
gggbbb......bbbggg
gggbbb......bbbggg
.gggbbb....bbbggg.
.gggbbb....bbbggg.
..gggbbb..bbbggg..
...gggbbbbbbggg...
...gggbbbbbbggg...
....gggbbbbggg....
....gggbbbbggg....
.....gggbbggg.....
......gggggg......
......gggggg......
.......gggg.......
........gg........`,
  ],
  [
    'Nuxt',
    '#132d40',
    `
......gg..........
.....gggg.........
.....gggg...g.....
....gg..gg.ggg....
....gg..gg.ggg....
...gg....ggg.gg...
...gg....ggg.gg...
..gg....ggg...gg..
..gg....gg....gg..
.gg....gg......gg.
.gg....gg......gg.
gg....gg........gg
gggggggggggggggggg
.gggggggggggggggg.`,
  ],
  [
    'Vite',
    '#31295c',
    `
.........yyyyyy...
......yyyyyyyy....
ppp...yyyyyyy..ppp
ppppppyyyyyypppppp
.pppppyyyyyyppppp.
..ppppyyyyyyyypp..
..ppppppyyyyyppp..
...pppppyyyyppp...
....ppppyyyppp....
....ppppyypppp....
.....pppypppp.....
......pypppp......
.......yppp.......
........pp........`,
  ],
  ['PHP', '#8c8cdf', 'php'],
  [
    'Laravel',
    '#2d1d39',
    `
...rr.........rr..
.rr..rr.....rr..rr
r......r...r.....r
rr....rr...rr...rr
r.rrrr.r...r.rrr.r
r..r...r...r..r..r
r..r...r...r..r..r
r..r...rrrrr..r.rr
r..r.rr.....rrrr..
r..rr.....rr..r...
r..r.rrrrr....r...
.rrr...r....rr....
....rr.r..rr......
......rrrr........`,
  ],
  [
    'Python',
    '#282240',
    `
.....ccccccc......
....ccwcccccc.....
....ccccccccc.....
........ccccc.....
..cccccccccccyyy..
.ccccccccccccyyyy.
.ccccccc....yyyyy.
.ccccc....yyyyyyy.
.ccccyyyyyyyyyyyy.
..cccyyyyyyyyyyy..
.....yyyyy........
.....yyyyyyyyy....
.....yyyyyywyy....
......yyyyyyy.....`,
  ],
  [
    'FastAPI',
    '#226666',
    `
......tttttt......
....tttttwwttt....
...tttttwwwtttt...
..tttttwwwtttttt..
..ttttwwwttttttt..
..tttwwwwwwwwwtt..
..ttwwwwwwwwwttt..
..ttttttwwwwtttt..
..tttttwwwwttttt..
..tttttwwwtttttt..
..ttttwwwttttttt..
...tttwwttttttt...
....ttwttttttt....
......tttttt......`,
  ],
  [
    'GraphQL',
    '#321b42',
    `
........mm........
......mmmmmm......
....mm.m..m.mm....
..mm..m....m..mm..
.mmm.m......m.mmm.
..m.m........m.m..
..m.m........m.m..
..mm..........mm..
..mm..........mm..
.mmmmmmmmmmmmmmmm.
..mm..........mm..
....mm......mm....
......mmmmmm......
........mm........`,
  ],
  [
    'Figma',
    '#232133',
    `
....rrrrrooooo....
...rrrrrroooooo...
...rrrrrroooooo...
...rrrrrroooooo...
....pppppccccc....
...ppppppcccccc...
...ppppppcccccc...
...ppppppcccccc...
....ggggg.cccc....
...gggggg.........
...gggggg.........
...gggggg.........
....gggg..........
..................`,
  ],
]

emblems.push(
  ['JavaScript', '#f5d945', 'JS'],
  [
    'HTML5',
    '#253151',
    `
..rrrrrrrrrrrrrr..
..roooooooooooor..
..rowwwwwwwwwwor..
..rowwooooooooor..
...rowwooooooor...
...rowwwwwwwwor...
...rooooooowwor...
...rooooooowwor...
...rowwoooowwor...
...rowwwwwwwwor...
....roowwwwoor....
....rroooooorr....
......rroorr......
........rr........`,
  ],
  [
    'CSS3',
    '#202a47',
    `
..cccccccccccccc..
..cbbbbbbbbbbbbc..
..cbwwwwwwwwwwbc..
..cbbbbbbbbbwwbc..
...cbbbbbbbwwbc...
...cbwwwwwwwwbc...
...cbbbbbbbwwbc...
...cbbbbbbbwwbc...
...cbwwbbbbwwbc...
...cbwwwwwwwwbc...
....cbbwwwwbbc....
....ccbbbbbbcc....
......ccbbcc......
........cc........`,
  ],
  [
    'Redux',
    '#7148ac',
    `
.......wwww.......
.....www..ww......
....ww.....ww.....
....w.......w.....
....ww..ww..w.....
..ww.wwwwww.wwww..
.ww..ww.wwww...ww.
.w....ww..ww....w.
.ww....wwww....ww.
..ww...wwww...ww..
...wwwww..wwwww...
......ww..ww......
.......wwww.......
..................`,
  ],
)
const order = [
  'TypeScript',
  'JavaScript',
  'HTML5',
  'CSS3',
  'React',
  'Remix',
  'Vue',
  'Nuxt',
  'PHP',
  'Laravel',
  'Python',
  'FastAPI',
  'Redux',
  'GraphQL',
  'Vite',
  'Figma',
]
emblems.sort(([a], [b]) => order.indexOf(a) - order.indexOf(b))

function emblem([name, color, art], x, y) {
  group(x, y)
  panel(-11, -9, 22, 18, color)
  if (art.length <= 3) label(art, 0, -4, art === 'TS' ? white : ink, 1, true)
  else
    sprite(-9, -7, art, {
      t: '#059f91',
      w: cream,
      r: '#ff5946',
      o: '#ff9583',
      g: '#26bb8c',
      p: '#aa71ff',
      b: '#2d3851',
      c: '#56d6ff',
      m: '#ff54ac',
      y: '#ffe151',
    })
  end()
}
function cursor(w, h) {
  for (const x of [0, w - 8])
    for (const y of [0, h - 8]) {
      box(x, y + (y ? 6 : 0), 8, 2, gold)
      box(x + (x ? 6 : 0), y, 2, 8, gold)
      box(x + (x ? 6 : 0), y + (y ? 6 : 0), 2, 2, white)
    }
}
function inventory(w, h, small) {
  const cols = small ? 2 : 4,
    dx = small ? 86 : 64,
    dy = small ? 28 : 44
  const startX = small ? 5 : 84,
    startY = small ? 94 : 31
  const floor = small ? 78 : 114,
    cx = small ? 58 : 48
  landscape(w, floor, null)
  box(0, floor, w, h - floor, ink)
  terrain()
  ground(0, floor, w)
  hud(w, 'INVENTORY')
  if (!small) {
    windowBox(5, 32, 74, 18)
    label('Mustafa', 42, 37, cream, 1, true)
    use('crystal', 66, floor)
  }
  cat(cx - 29, floor)
  hero(cx, floor)
  if (!small) box(startX - 2, 28, w - startX + 2, h - 28, ink)
  const itemX = small ? 135 : 42,
    itemY = small ? 56 : 167
  windowBox(itemX - 37, itemY - (small ? 25 : 29), 74, small ? 53 : 65)
  for (let i = 0; i < emblems.length; i++) {
    const entry = emblems[i],
      name = entry[0]
    define('item' + i, () => emblem(entry, 0, 0))
    const x = startX + (i % cols) * dx,
      y = startY + Math.floor(i / cols) * dy
    group(x, y)
    panel(0, 0, dx - 2, dy - 2, blue)
    panel(1, 1, dx - 4, dy - 4, deep)
    const active = (t) => Math.floor(t) === i
    show(active, () => {
      panel(0, 0, dx - 2, dy - 2, teal, gold)
      cursor(dx - 2, dy - 2)
    })
    use('item' + i, small ? 14 : 31, small ? 13 : 15)
    if (small) label(name, 27, 9, cream)
    else label(name, 31, 29, cream, 1, true)
    end()
    show(active, () => {
      at(itemX, itemY - (small ? 3 : 2), () => use('item' + i), 2)
      label(name, itemX, itemY + (small ? 14 : 21), gold, 1, true)
    })
  }
}
makeStrip('cabinet', 16, 4.5, 'Inventory • ' + order.join(', '), [211, 321], inventory)

function campfire(x, y) {
  group(x, y)
  motion('light')
  for (const r of [33, 25, 18, 12]) disc(0, -10, r, '#ff802117')
  end()
  for (const dx of [-11, -5, 3, 9]) panel(dx - 2, -4, 7, 4, mauve)
  for (const side of [1, -1])
    at(
      0,
      0,
      () => {
        for (let j = 0; j < 4; j++) {
          box(-10 + j * 4, -9 + j, 6, 5, ink)
          box(-10 + j * 4, -8 + j, 6, 2, '#954332')
        }
        disc(7, -3, 3, ink)
        disc(7, -3, 2, orange)
        box(6, -4, 2, 2, red)
      },
      side + ' 1',
    )
  const flame = { r: red, o: orange, g: gold, w: white }
  for (const side of [1, -1])
    show(
      (t) => Math.floor(t * 6) % 2 === (side + 1) / 2,
      () =>
        at(
          0,
          0,
          () =>
            sprite(
              -9,
              -26,
              `
    ...........o
    ..........oo
    .........ooo
    .........ogor
    ........oggor
    .......oggor
    ...o..roggor
    ...oo.rogggor..o
    ..rooroggggor.ro
    ..roooggggggooor
    ..roggggwgggggor
    .roggggwwgggggor
    .roggggwwggwgggor
    .rogggwwwgwwwggor
    .roggwwwwwwwwggor
    .roggwwwwwwwwggor
    ..roggwwwwwwggor
    ...rooggggggoor
    .....roooooor`,
              flame,
            ),
          side + ' 1',
        ),
    )
  for (let i = 0; i < 6; i++) {
    const phase = (t) => (t + i / 3) % 2
    shift(
      (t) => [Math.sin(phase(t) * 4 + i) * 5 + i - 3, -18 - phase(t) * 14],
      () => {
        show(
          (t) => phase(t) < 1.7,
          () => box(0, 0, 1, 2, i % 2 ? orange : gold),
        )
      },
    )
  }
  end()
}
function tent(x, y) {
  group(x, y)
  for (let j = 0; j < 31; j++) {
    const side = Math.floor(j * 0.65)
    box(-side - 1, j - 31, side * 2 + 27, 1, ink)
    if (j < 2) continue
    box(-side + 1, j - 31, side * 2 + 23, 1, red)
    box(-side + 1, j - 31, side * 2, 1, orange)
    box(-side + 1, j - 31, 2, 1, gold)
    if (j > 8) box(1 - Math.floor(side / 2), j - 31, side, 1, deep)
    if (j % 5 === 0) box(side + 2, j - 31, 22, 1, '#953940')
  }
  box(-21, -2, 68, 2, ink)
  end()
}
function camp(w, h, small) {
  const floor = h - 20,
    cx = small ? 78 : 156
  landscape(w, floor, w - (small ? 36 : 64))
  terrain()
  ground(0, floor, w)
  if (!small) tent(w - 126, floor)
  for (const x of small ? [2, w - 19] : [12, 60, 185, w - 30]) use('grass', x, floor)
  if (!small) use('crystal', 40, floor)
  for (let i = 0; i < 24; i++) {
    motion(i % 2 ? 'spark' : 'light')
    box(rand(w), floor - 8 - rand(32), 1, 1, gold)
    end()
  }
  seatedRanger(cx - 36, floor)
  campfire(cx, floor)
  at(cx + 24, floor, () => cat(0, 0), '-1 1')
  group(cx + 24, floor - 38)
  motion('float')
  at(-10, -6, () => heart(0, 0), 2)
  end()
  end()
  windowBox(w / 2 - 57, 10, 114, 39)
  label('SAVE POINT', w / 2, 17, mint, 1, true)
  label('Continue?', w / 2 + 5, 33, cream, 1, true)
  motion('spark')
  arrow(w / 2 - 32, 33)
  end()
}
makeStrip(
  'evening',
  8,
  0.5,
  'Save point • Mustafa, a campfire and a cat with a pixel heart under the aurora.',
  [133, 157],
  camp,
)

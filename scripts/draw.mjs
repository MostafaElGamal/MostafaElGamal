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
function start(n = 8) {
  svg = ''
  seed = n
  css = `
  @keyframes type{0%,10%,95%,100%{transform:translateX(0)}35%,70%{transform:translateX(30px)}}
  .typing{animation:type 8s steps(10) infinite}
  @keyframes blink{0%,95%,100%{opacity:0}96%,99%{opacity:1}}
  .blink{opacity:0;animation:blink 4.5s steps(1) infinite}
  @keyframes drift{to{transform:translateX(15px)}}
  @keyframes float{50%{transform:translateY(-2px)}}
  @keyframes wink{0%,93%,100%{opacity:1}95%,98%{opacity:0}}
  @keyframes pulse{50%{opacity:.25}}
  @keyframes tail{50%{transform:translateX(-2px)}}
  @keyframes steam{0%{opacity:0}25%{opacity:.8}100%{transform:translate(2px,-7px);opacity:0}}
  .cloud{animation:drift 18s steps(15) infinite alternate}
  .float{animation:float 3s steps(2) infinite}
  .eye{animation:wink 5.3s steps(1) infinite}
  .tail{animation:tail 2s steps(2) infinite}
  .light{animation:pulse 2.5s steps(4) infinite}
  .spark{animation:pulse 1.8s steps(3) infinite reverse}
  .steam{animation:steam 3s steps(7) infinite}`
}
function save(name, w, h, title, frozen = '.mint,.blink{opacity:0}') {
  const data = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 3}" height="${h * 3}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" role="img">
<title>${title}</title>
<style>${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs><clipPath id="frame"><path d="M5 0H${w - 5}v2h3v3h2V${h - 5}h-2v3h-3v2H5v-2H2v-3H0V5h2V2h3Z"/></clipPath></defs>
<g clip-path="url(#frame)">${svg}</g></svg>\n`
  writeFileSync(new URL('../assets/' + name + '.svg', import.meta.url), data)
  // Some browsers don't pass reduced motion preferences into SVG images.
  const still = data.replace(/<style>[\s\S]*?<\/style>/, '<style>' + frozen + '</style>')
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
    if (l === '%') {
      for (let i = 0; i < 7; i++) {
        d += 'M' + (pos + 6 - i) + ' ' + i + 'h1.4v1h-1.4z'
        if (i < 2 || i > 4) d += 'M' + (pos + (i < 2 ? 0 : 5)) + ' ' + i + 'h2v1h-2z'
      }
      pos += 8
      continue
    }
    const rows = font[l].map((n) => n.toString(2).padStart(5, '0'))
    const cols = [0, 1, 2, 3, 4].filter((i) => rows.some((row) => row[i] === '1'))
    rows.forEach((r, i) => {
      for (const m of r.matchAll(/1+/g)) {
        const len = m[0].length + bold
        d += 'M' + (pos + m.index - cols[0]) + ' ' + i + 'h' + len + 'v1h-' + len + 'z'
      }
    })
    pos += cols.at(-1) - cols[0] + 2 + bold
  }
  if (center) x -= ((pos - 1) * size) / 2
  svg +=
    '<path transform="translate(' + x + ' ' + y + ') scale(' + size + ')" fill="' + c + '" d="' + d + '"/>'
}
function sprite(x, y, art, palette, scale = 1) {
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
  for (const [color, d] of Object.entries(paths))
    svg += '<path transform="scale(' + scale + ')" fill="' + color + '" d="' + d + '"/>'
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
function cat(x, y) {
  group(x, y)
  const p = { b: ink, o: orange, r: '#c05438', g: gold, w: cream }
  motion('tail')
  sprite(
    13,
    15,
    `
  ..bbb...bbb
  .booob.bogb
  boogoobboob
  brrrooooob
  .bbbrrrbb
  ....bbb`,
    p,
  )
  end()
  sprite(
    0,
    0,
    `
  .bb........bb
  .bgb......bgb
  .bogbbbbbbgob
  .bogoogogogob
  bgggoororooorb
  bgoogooooooorb
  boooooooowoorb
  boowwwwwwwworb
  .brwwwbwwworb
  ..brwwwwworbb
  ...bggggoooorb
  ..bwwwogooorrb
  ..bwwwwooooorob
  ..bwwwwgooorrrob
  ..bwwwwgoogooorb
  ..bwwwoogooorrrob
  ..bwwwoogoooorrob
  .bgwwbwogoooorrob
  .bwwbbwwgwwwwwrb
  ..bbbbbbbbbbbbb`,
    p,
  )
  motion('eye')
  box(3, 5, 2, 2, ink)
  box(9, 5, 2, 2, ink)
  end()
  end()
}
function plant(x, y, s = 1) {
  sprite(
    x,
    y,
    `
  .........b
  ........bmb.....bb
  ..bbb...bmb....bmb
  ..bmmmb.bgtb..bggb
  ...bggmbbggb.bmgb
  ....btgmbbgbbmgtb
  ......btgbgbggtb..
  .bbbbb.bgggggb.bbbb
  bmmmmgbbbgggbbgggmb
  .bttggggbggggttbb
  ....bbbbbtgtbbb
  ........btgb
  ....bbbbbbbbbbb
  ....bwwwwwwwwob
  ....bgoooooorrb
  .....bogggorrb
  .....boooorrbb
  .....brooorrb
  ......brrrbb
  ......bbbbb`,
    { b: ink, g: sea, t: teal, m: mint, w: cream, o: orange, r: red },
    s,
  )
}
function coder(x, y) {
  group(x, y)
  sprite(
    0,
    0,
    `
  ..........bbbbbbbbbb
  .......bbbhhhhhhhhhhbbb
  .....bbhhhhaaaaaaaaaahhb
  ....bhhhaaaaaaaaaaaaaaahb
  ....bhaaaaaaaaaaaaaaaaaahb
  ...bhaaaaaaaaaaaaaaaaaaaab
  ...baaaaaahaaaaaaaaaaaaaab
  ...baaahhhhaaaaaaaaaaaaaaab
  ....bgoooooohhaaaaaaaaaaaab
  ....bggggoooohhaaaaaaaaaaab
  ....bggggooooohhaaaaaaaaaab
  ...boggbbboooohhaaaaaaaaaab
  ...bggoooooooohhaaaaaaaaaab
  ...bggoobbooooohhooooaaaabb
  ..boggoobbooooohoggrohaaab
  .bogggooooooooohogorohhaab
  .booooooohhoooohhoorohhab
  ..brrroohahhhhhhhoorrrbbb
  ...baaaahaaaaaaahhrrrrb
  ...boowwwoaaaaaahhrrrob
  ...baaaaaaaaaaahhrrrrob
  ....baaaaaaaaahhrrrroob
  ....baaaaaaaahhrrrbbbttbbb
  .....baaaaahhrrbbbttmmmmmtb
  ......bbbbbbbbttmmmmmggggmtb
  ...........btmmggggggggggggtb
  ..........bmgggggggggggggggtb
  .........bmgggggggtttttttttb
  ........bmggggggttggggggtttb
  .......bmggggggtggggggggggtb
  ......bmggggggtggggggggggggtb
  ......bmgggggtgggggggggggggtb
  .....bmgggggttgggggggggggggtb
  ....bmggggggtggggggggggggggtb
  ...bmggggggttggggggggggggggtb`,
    {
      b: ink,
      h: '#503143',
      a: '#21182d',
      o: '#cb6c49',
      g: '#ffa461',
      r: '#8c3d3a',
      w: cream,
      t: teal,
      m: mint,
    },
    2,
  )
  motion('blink')
  box(16, 26, 4, 4, '#cb6c49')
  box(16, 28, 4, 2, ink)
  end()
  // Hoodie and sleeves
  box(13, 51, 36, 27, sea)
  box(15, 53, 16, 16, sea)
  box(20, 54, 19, 2, teal)
  box(25, 56, 14, 2, teal)
  box(32, 52, 6, 2, mint)
  box(6, 67, 47, 12, ink)
  box(8, 67, 41, 10, sea)
  box(12, 76, 38, 3, teal)
  box(23, 60, 2, 13, teal)
  box(21, 62, 2, 7, teal)
  box(12, 69, 10, 2, teal)
  box(15, 50, 29, 2, teal)
  box(21, 50, 14, 2, mint)
  box(10, 55, 2, 14, mint)
  group(-15, 64)
  motion('float')
  box(0, 6, 22, 7, ink)
  box(4, 4, 11, 3, ink)
  box(6, 6, 11, 4, orange)
  box(2, 9, 12, 2, '#d46443')
  box(7, 6, 7, 2, gold)
  box(15, 3, 13, 10, ink)
  box(17, 5, 11, 6, sea)
  box(17, 5, 10, 2, mint)
  end()
  end()
  box(-5, 72, 27, 9, ink)
  box(-1, 70, 14, 3, ink)
  box(1, 72, 13, 3, orange)
  box(-3, 74, 17, 4, orange)
  box(-1, 76, 2, 2, '#c46741')
  box(5, 76, 2, 2, '#c46741')
  box(12, 69, 27, 11, ink)
  box(14, 71, 23, 7, sea)
  box(14, 71, 19, 2, mint)
  box(16, 73, 2, 5, teal)
  box(27, 65, 2, 6, teal)
  box(29, 69, 3, 2, teal)
  // Desk chair
  box(34, 58, 28, 50, ink)
  box(37, 55, 22, 3, ink)
  box(37, 58, 21, 44, dark)
  box(37, 58, 19, 2, mauve)
  box(34, 62, 3, 36, blue)
  box(58, 62, 2, 34, blue)
  box(39, 65, 2, 24, blue)
  box(37, 93, 21, 2, blue)
  end()
}
function desk() {
  // Dark window frame with a few hanging lights at the edges.
  box(0, 0, 230, 3, ink)
  box(0, 101, 230, 4, deep)
  box(0, 101, 230, 1, '#76aece')
  for (const x of [2, 225]) {
    box(x, 0, 3, 101, ink)
    box(x + 1, 0, 1, 101, blue)
  }
  for (const [x, y] of [
    [10, 19],
    [22, 13],
    [35, 7],
    [193, 8],
    [204, 13],
    [216, 23],
  ]) {
    box(x, 0, 1, y, ink)
    box(x - 1, y - 1, 3, 3, ink)
    motion('light')
    disc(x, y + 3, 6, '#ffae5124')
    disc(x, y + 3, 4, '#ffae513d')
    end()
    disc(x, y + 3, 2, gold)
    box(x - 1, y + 2, 2, 3, cream)
  }
  box(0, 105, 230, 45, dark)
  for (let i = 0; i < 5; i++) box(0, 106 + i * 4, 230, 1, blue)
  // Monitor
  group(37, 71)
  box(28, 37, 7, 15, ink)
  box(20, 50, 23, 3, ink)
  box(2, 0, 61, 43, ink)
  box(0, 2, 65, 39, ink)
  box(2, 1, 61, 1, mauve)
  box(3, 4, 59, 34, '#191c39')
  box(3, 4, 59, 5, blue)
  box(3, 9, 9, 29, dark)
  ;[pink, gold, mint].forEach((c, i) => box(5 + i * 3, 6, 2, 2, c))
  for (let j = 0; j < 8; j++) {
    box(5, 12 + j * 3, 4, 1, mauve)
    const x = 15 + [0, 3, 6, 3, 0, 3, 3, 0][j],
      y = 12 + j * 3
    box(x, y, 8, 1, [pink, mint, gold][j % 3])
    box(x + 10, y, rand(9) + 4, 1, cream)
    if (j < 6) box(x + 24, y, rand(9) + 2, 1, [mint, pink][j % 2])
  }
  svg += '<svg x="15" y="32" width="43" height="4" overflow="hidden">'
  box(0, 0, 43, 4, '#191c39')
  box(0, 1, 9, 1, pink)
  box(12, 1, 7, 1, gold)
  box(21, 1, 11, 1, mint)
  box(34, 1, 3, 1, cream)
  motion('typing')
  box(8, 0, 35, 4, '#191c39')
  motion('light')
  box(8, 0, 2, 3, mint)
  end()
  end()
  svg += '</svg>'
  motion('spark')
  box(58, 40, 2, 1, mint)
  end()
  box(31, 43, 2, 7, blue)
  box(22, 50, 18, 1, mauve)
  end()
  box(81, 121, 49, 3, ink)
  box(83, 120, 37, 1, mauve)
  for (let i = 0; i < 11; i++) box(85 + i * 3, 119, 2, 1, cream)
  box(0, 124, 230, 26, ink)
  box(0, 124, 230, 2, '#feae63')
  box(0, 126, 230, 5, '#aa4c40')
  box(0, 131, 230, 2, '#68334c')
  box(0, 137, 230, 13, deep)
  for (let i = 0; i < 25; i++) box(rand(230), 126 + rand(4), rand(10) + 2, 1, '#863945')
  // Tea, cat and plant
  box(22, 112, 7, 9, ink)
  box(24, 114, 3, 5, cream)
  box(26, 110, 13, 14, ink)
  box(27, 111, 11, 11, cream)
  box(28, 112, 9, 2, red)
  box(35, 115, 3, 7, '#df9261')
  motion('steam')
  box(31, 105, 2, 4, cream)
  box(33, 102, 2, 4, cream)
  end()
  cat(2, 104)
  plant(193, 84, 2)
  coder(118, 44)
}
// The ribbons are drawn in pixel columns. Each layer drifts at its own speed.
function polarSky(width, horizon) {
  css += `
  @keyframes polarWave{0%,100%{transform:translate(-8px,0)}50%{transform:translate(7px,-3px)}}
  @keyframes polarLight{0%,100%{opacity:.55}55%{opacity:1}}
  @keyframes streak{0%,63%{transform:translate(0,0);opacity:0}64%{opacity:1}75%,100%{transform:translate(-62px,31px);opacity:0}}
  .wave{animation:polarWave 12s steps(15) infinite}
  .veil{animation:polarWave 16s steps(15) infinite -8s}
  .rays{animation:polarLight 6s steps(9) infinite}
  .meteor{animation:streak 8s linear infinite -4s;opacity:0}`
  const skyColors = [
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
  for (let n = 0; n < 2; n++) {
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
    star(x, y, '#c6fff9')
    end()
  }
  group(163, 13)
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
function highlands(width, y) {
  box(0, y, width, 52, '#18254a')
  for (let x = -8; x < width + 20; x += 22 + rand(13)) {
    const h = rand(13) + 16
    summit(x, y - h, h, '#556b9f', '#43538b', '#afb6df')
  }
  for (const [x, h] of [
    [16, 30],
    [51, 24],
    [78, 34],
    [165, 25],
    [207, 37],
    [255, 29],
    [317, 28],
    [366, 34],
  ]) {
    if (x < width + 12) summit(x, y - h, h + 8, '#425790', '#273a6d', '#a5d9fa')
  }
  for (let i = 0; i < 2; i++) {
    for (let x = -3; x < width + 4; x += 3 + rand(4)) {
      const top = y + 6 + i * 8
      pine(
        x,
        top,
        8 + rand(10) + Math.round(4 * Math.cos(x / 18)),
        i ? '#122341' : '#1d3461',
        i ? '#274467' : '#365588',
      )
    }
  }
}
function observatory(x, y) {
  group(x, y)
  // Snowy ledge, warm service building and the rotating telescope dome.
  for (let i = 0; i < 35; i++) {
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
function mountainWindow() {
  polarSky(230, 67)
  highlands(230, 80)
  observatory(103, 66)
  pine(6, 108, 62, '#08162f', '#20385a')
  pine(22, 105, 43, '#0a1931', '#2a4264')
  pine(214, 109, 49, '#0b1731', '#25486b')
  pine(225, 106, 68, '#08162f', '#21365a')
  // A few fireflies between the pines.
  for (let i = 0; i < 26; i++) {
    motion(i % 2 ? 'light' : 'spark')
    const x = rand(230),
      y = 79 + rand(21)
    disc(x, y, 2, '#ffd66b22')
    box(x, y, 1, 1, gold)
    end()
  }
}

function identity(w) {
  for (let j = 0; j < 5; j++)
    box(0, j * 25, w, 25, ['#090f27', '#0a122c', '#0e1533', '#101939', '#142143'][j])
  for (let i = 0; i < 74; i++) {
    const x = rand(w),
      yy = rand(120)
    motion(i % 3 ? 'light' : 'spark')
    box(x, yy, 1, 1, i % 5 ? blue : mauve)
    end()
  }
  group(Math.floor((w - 164) / 2), 0)
  sprite(
    15,
    12,
    `
  ..m...m...m..
  .m....m....m.
  m....m......m
  .m...m.....m.
  ..m.m.....m..
  ....m........`,
    { m: mint },
    1.25,
  )
  label('SINCE 2019', 40, 13, '#b1c9fc', 1.12)
  for (const [str, yy] of [
    ['Mustafa', 29],
    ['El-Gaml', 56],
  ]) {
    label(str, 17, yy + 3, '#495ea0', 3, false, 0.6)
    label(str, 15, yy, cream, 3, false, 0.6)
  }
  label('Senior Software', 16, 88, mint, 1.55, false, 0.1)
  label('Engineer', 16, 104, mint, 1.55, false, 0.1)
  end()
  star(w - 16, 14, gold)
  motion('spark')
  star(w - 9, 25, pink)
  end()
}
function hero(small) {
  start()
  const w = small ? 230 : 400,
    h = small ? 270 : 150
  box(0, 0, w, h, deep)
  identity(small ? w : 164)
  if (!small) {
    box(0, 124, 170, 26, ink)
    box(0, 124, 170, 2, blue)
    for (let i = 0; i < 4; i++) box(0, 129 + i * 6, 170, 2, deep)
    box(165, 0, 5, 124, ink)
    box(163, 0, 2, 124, blue)
  }
  // Keep the outdoor layers inside the window.
  svg +=
    '<svg x="' +
    (small ? 0 : 170) +
    '" y="' +
    (small ? 120 : 0) +
    '" width="230" height="150" overflow="hidden">'
  mountainWindow()
  desk()
  svg += '</svg>'
  if (!small) {
    box(0, 124, 170, 2, '#e88a55')
    box(0, 126, 170, 5, '#8a3e42')
    box(0, 131, 170, 2, '#553047')
    for (let i = 0; i < 3; i++) {
      const x = 116 + i * 2
      box(x, 119 - 4 * i, 30, 5, ink)
      box(x + 1, 120 - 4 * i, 28, 3, [mauve, sea, red][i])
      box(x + 3, 120 - 4 * i, 22, 2, '#fcc685')
    }
    plant(146, 106)
  }
  save(small ? 'studio-mobile' : 'studio', w, h, 'Mustafa El-Gaml • Senior Software Engineer • Since 2019')
}
hero(false)
hero(true)
function shelf(x, y, w) {
  box(x, y, w, 9, ink)
  box(x, y, w, 2, '#ffbe71')
  box(x, y + 2, w, 4, '#a75649')
  for (let i = 0; i < w / 12; i++) box(x + rand(w - 8), y + 2 + rand(3), 8, 1, '#803a43')
}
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
// Keep all six languages on the shelf alongside frameworks and tools.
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
function emblem([name, color, art], x, y, small) {
  group(x, y)
  if (small) svg += '<g transform="scale(.62)">'

  box(-23, 0, 46, 38, ink)
  box(-25, 3, 50, 32, ink)
  box(-21, 2, 42, 34, color)
  box(-23, 4, 46, 30, color)
  box(-20, 2, 40, 1, white, ' opacity=".4"')
  box(-20, 35, 40, 1, ink, ' opacity=".4"')
  if (art === 'JS') label(art, 4, 13, ink, 2.5, true, 0.25)
  else if (art === 'TS') label(art, 3, 13, white, 2.5, true, 0.25)
  else if (art === 'php') label(art, 0, 10, deep, 2, true, 0.3)
  else
    sprite(
      -18,
      5,
      art,
      {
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
      },
      2,
    )
  if (small) {
    end()
    label(name, 20, 9, cream)
    end()
    return
  }
  box(-32, 38, 64, 14, ink)
  box(-31, 39, 62, 12, deep)
  label(name, 0, 41, cream, 1, true)
  end()
}
function lamp(x, y) {
  group(x, y)
  box(-1, 0, 2, 17, ink)
  box(-4, 15, 8, 4, ink)
  box(-6, 19, 12, 3, red)
  motion('light')
  disc(0, 26, 16, gold + '24')
  disc(0, 26, 12, gold + '36')
  end()
  disc(0, 26, 6, gold)
  disc(0, 25, 4, cream)
  box(-9, 22, 18, 3, orange)
  box(-11, 24, 22, 2, red)
  end()
}
function cabinet(small) {
  start(302)
  const w = small ? 208 : 400,
    gap = small ? 99 : 78,
    h = small ? 268 : 254
  box(0, 0, w, h, deep)
  for (let i = 0; i < h; i += 10) box(0, i, w, 8, dark)
  for (let i = 0; i < 250; i++) box(rand(w), rand(130), 2, 1, blue)
  if (!small) {
    box(319, 0, 81, h, '#1f1937')
    box(320, 0, 3, h, '#874047')
    box(323, 0, 1, h, orange)
    lamp(355, 0)
    // A tiny command-line display on the bottom shelf
    box(329, 140, 61, 34, ink)
    box(331, 142, 57, 30, blue)
    box(333, 144, 53, 26, deep)
    sprite(
      338,
      149,
      `
    x....
    .x...
    ..x..
    ...x.
    ..x..
    .x...
    x....`,
      { x: mint },
      2,
    )
    motion('light')
    box(350, 161, 10, 2, mint)
    end()
    box(337, 174, 45, 9, ink)
    box(337, 175, 47, 2, mauve)
    box(376, 178, 3, 2, orange)
    plant(340, 203, 2)
    cat(338, 41)
    plant(370, 34, 1.4)
    for (let i = 0; i < 8; i++) {
      const x = 328 + i * 8,
        h = rand(21) + 23,
        c = [red, orange, teal, mauve, sea][rand(5)]
      box(x, 122 - h, 8, h, ink)
      box(x + 1, 123 - h, 7, h, c)
      box(x + 2, 126 - h, 5, 2, gold)
      box(x + 2, 116, 5, 2, gold)
      box(x + 1, 123 - h, 1, h, cream + '55')
    }
  }
  const columns = small ? 2 : 4
  for (let row = 0; row < emblems.length / columns; row++) {
    for (let i = 0; i < columns; i++) {
      const x = gap * i + (small ? 25 : gap / 2 + 6),
        y = small ? 5 + row * 33 : 9 + row * 61
      emblem(emblems[row * columns + i], x, y, small)
      motion((row + i) % 2 ? 'spark' : 'light')
      star(x + (small ? -15 : i % 2 ? 24 : -24), y + 5, (i + row) % 2 ? mint : gold)
      end()
    }
    shelf(0, small ? 29 + row * 33 : 61 + row * 61, w)
  }
  for (let x of [0, w - 4]) {
    box(x, 0, 4, h, '#813947')
    box(x, 0, 1, h, orange)
  }
  box(0, 0, w, 3, '#ad5849')
  box(0, 0, w, 1, gold)
  save(small ? 'cabinet-mobile' : 'cabinet', w, h, order.join(', '))
}
cabinet(false)
cabinet(true)

function evening(small) {
  start(76)
  const w = small ? 224 : 400
  box(0, 0, w, 100, deep)
  polarSky(w, 55)
  highlands(w, 70)
  observatory(Math.round(w * 0.61), 68)
  for (let x of [5, 15, w - 9, w - 23]) pine(x, 93, 41 + rand(21), '#09152f', '#2e4772')
  for (let i = 0; i < 40; i++) {
    motion(i % 2 ? 'spark' : 'light')
    box(rand(w), 72 + rand(14), 1, 1, gold)
    end()
  }
  box(0, 86, w, 14, ink)
  shelf(0, 86, w)
  cat(32, 66)
  plant(w - 26, 60, 1.3)
  motion('float')
  group(45, 34)
  box(0, 0, 39, 23, ink)
  box(-2, 2, 43, 19, ink)
  box(1, 1, 37, 21, cream)
  box(-1, 3, 41, 17, cream)
  for (let i = 0; i < 6; i++) {
    box(5, 23 + i, 9 - i, 1, ink)
    box(6, 21 + i, 7 - i, 1, cream)
  }
  sprite(
    12,
    5,
    `
  ..rrr...rrr..
  .rrrrr.rrrrr.
  rrwrrrrrrrrrr
  rwrrrrrrrrrrr
  rrrrrrrrrrrrr
  .rrrrrrrrrrr.
  ..rrrrrrrrr..
  ...rrrrrrr...
  ....rrrrr....
  .....rrr.....
  ......r......`,
    { r: '#f0524f', w: cream },
    1.2,
  )
  end()
  end()
  save(small ? 'evening-mobile' : 'evening', w, 100, 'A cat sends a heart beneath the northern lights.')
}
evening(false)
evening(true)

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
let frames, still, poster, counter
function clamp(n) {
  return Math.max(0, Math.min(1, n))
}
function move(t, a, b, x, y) {
  return Math.round(x + (y - x) * clamp((t - a) / (b - a)))
}
function track(fn, draw) {
  const name = 's' + counter++,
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
function shadow(x, y, size = 28) {
  box(x - size / 2, y - 2, size, 3, '#68323988')
  box(x - size / 2 + 3, y + 1, size - 6, 1, '#73393b66')
}
function assistantSprite(x, y, accent, working) {
  group(x, y)
  shadow(0, 0, 29)
  panel(-12, -6, 24, 6, blue)
  for (let i = -8; i <= 8; i += 8) {
    disc(i, -3, 2, ink)
    box(i - 1, -4, 2, 2, sky)
  }
  panel(-10, -18, 20, 13, accent)
  panel(-7, -16, 14, 10, spruce)
  at(0, 0, () => label('AI', 0, -15, cream, 1, true), '-1 1')
  panel(9, -16, 5, 10, ink)
  box(10, -15, 3, 6, accent)
  shift(
    (t) => [0, working(t) ? Math.round(Math.cos(t * 16)) : 0],
    () => {
      box(-2, -22, 4, 4, ink)
      box(-1, -41, 2, 9, ink)
      disc(0, -41, 3, ink)
      disc(0, -41, 2, coral)
      show(
        (t) => working(t) && t % 0.4 < 0.2,
        () => disc(0, -41, 2, gold),
      )
      panel(-15, -33, 30, 10, accent)
      panel(-13, -36, 26, 18, cream)
      box(-10, -35, 19, 2, white)
      panel(-12, -33, 22, 13, ink)
      const blink = (t) => (t + 1) % 2.9 < 0.15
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

const sky = '#78b1cf',
  coral = '#ff7353',
  spruce = '#204043'
// Two views of the desk from the original opening scene.
function makeStrip(name, seconds, freezeAt, title, draw) {
  for (const small of [false, true]) {
    start(26)
    frames = seconds * fps
    still = freezeAt
    poster = ''
    counter = 0
    const width = small ? 230 : 400,
      height = small ? 180 : 143
    draw(width, height, small)
    const frozen = poster + '.blink{opacity:0}'
    css = frozen + css
    save(name + (small ? '-mobile' : ''), width, height, title, frozen)
  }
}

function room(width, height, small, night) {
  const table = height - 24
  box(0, 0, width, height, deep)
  polarSky(width, table - 44)
  highlands(width, table - 31)
  if (night) box(0, 0, width, table, '#16165350')
  for (let x of [8, width - 12]) pine(x, table - 14, 56, '#0b1731', '#284675')
  for (const x of [6, width - 11]) {
    box(x, 0, 5, table, ink)
    box(x + 1, 0, 1, table, mauve)
  }
  for (let y = 0; y < 12; y += 5) {
    box(0, y, width, 3, deep)
    box(0, y + 3, width, 1, blue)
  }
  box(0, table - 15, width, 15, dark)
  box(0, table - 15, width, 2, ink)
  box(0, table - 13, width, 1, mauve)
  box(0, table, width, 24, deep)
  shelf(0, table, width)
  for (let i = 0; i < 3; i++) box(0, table + 10 + i * 5, width, 2, ink)
  if (!small) {
    plant(width - 43, table - 40, 2)
    box(width - 117, table - 3, 57, 3, ink)
    for (let j = 0; j < 15; j++) box(width - 115 + j * 3, table - 4, 2, 1, cream)
    coder(width - 94, table - 81)
  } else {
    at(width - 50, table - 48, () => coder(0, 0), 0.6)
  }
  return table
}
function screen(x, y, width, height, title) {
  group(x, y)
  panel(width / 2 - 7, height - 2, 14, 11, blue)
  panel(width / 2 - 26, height + 7, 52, 3, ink)
  box(width / 2 - 23, height + 7, 46, 1, mauve)
  panel(0, 0, width, height, blue)
  box(3, 2, width - 6, 1, mauve)
  box(4, 4, width - 8, height - 9, ink)
  box(4, 4, width - 8, 15, dark)
  for (let i = 0; i < 3; i++) disc(10 + 6 * i, 11, 2, [pink, gold, mint][i])
  label(title, width / 2, 8, cream, 1, true)
  motion('spark')
  box(width - 12, height - 3, 6, 1, mint)
  end()
  end()
}
function task(name, x, y, c) {
  group(x, y)
  panel(-25, 0, 50, 25, c)
  box(-22, 2, 44, 1, cream)
  label(name, 0, 6, ink, 1.05, true, 0.18)
  box(-17, 17, 34, 1, ink, ' opacity=".5"')
  box(-17, 20, 23, 1, ink, ' opacity=".5"')
  end()
}
function pointer() {
  sprite(
    0,
    0,
    `
  k
  kwk
  kwwk
  kwwwk
  kwwwwk
  kwwwwwk
  kwwwwwwk
  kwwwkkkkk
  kwkwk
  kk.kwk
  k..kwk
  ....k`,
    { k: ink, w: white },
    1.2,
  )
}
function planning(width, height, small) {
  const table = room(width, height, small, false)
  const W = small ? 210 : 212,
    cx = small ? 115 : 175,
    y = small ? 6 : 7
  screen(cx - W / 2, y, W, 101, 'My plan')
  group(cx, y)
  panel(-42, 25, 84, 19, teal)
  label('New feature', 0, 31, white, 1.12, true)
  const steps = [
    [-62, 'Task 1', gold],
    [0, 'Task 2', pink],
    [62, 'Task 3', mint],
  ]
  between(1.15, 8.85, () => {
    box(-1, 44, 2, 10, mauve)
    box(-63, 51, 126, 2, mauve)
  })
  for (const [i, [x, name, c]] of steps.entries()) {
    const a = 1.35 + 0.87 * i
    between(a, 8.85, () => {
      box(x - 1, 52, 2, 10, c)
      shift(
        (t) => [x, move(t, a, a + 0.3, 51, 61)],
        () => task(name, 0, 0, c),
      )
    })
    between(4.65 + i * 0.95, 8.85, () => {
      disc(x + 22, 57, 8, ink)
      disc(x + 22, 57, 7, c)
      checkMark(x + 18, 54, ink)
    })
  }
  // The pointer opens the feature, then marks each task ready to pick up.
  shift(
    (t) => [
      move(t, 0, 1, 74, 21) +
        move(t, 3.7, 4.55, 0, -62) +
        move(t, 5, 5.45, 0, 62) +
        move(t, 6, 6.4, 0, 62) +
        move(t, 7, 8, 0, 6),
      move(t, 0, 1, 82, 37) + move(t, 3.7, 4.55, 0, 28) + move(t, 7, 8, 0, 15),
    ],
    pointer,
  )
  end()
  if (!small) {
    lamp(28, 0)
    for (let i = 0; i < 3; i++) {
      const x = 10 + i * 3,
        top = table - 6 * (i + 1)
      panel(x, top, 42, 6, [red, sea, mauve][i])
      box(x + 2, top + 2, 36, 2, cream)
    }
    cat(24, table - 38)
  } else {
    cat(10, table - 20)
    plant(143, table - 30, 1.5)
  }
}
makeStrip(
  'breakdown',
  9,
  7.4,
  'I split a new feature into three smaller tasks and check that each is ready.',
  planning,
)
function codeRow(x, y, len, c) {
  box(x, y, len, 2, c)
  box(x + len + 3, y, 12, 2, cream)
}
function review(width, height, small) {
  const table = room(width, height, small, true)
  const W = small ? 204 : 192,
    cx = small ? 115 : 182,
    y = small ? 5 : 8
  screen(cx - W / 2, y, W, small ? 94 : 98, 'Task 1')
  group(cx, y)
  for (const [a, b, title, c] of [
    [0, 3.5, 'AI draft', mint],
    [3.5, 7, 'My review', cream],
    [7, 10, 'AI revision', gold],
    [10, 14, 'I verify', mint],
  ]) {
    between(a, b, () => label(title, 0, 25, c, 1.33, true, 0.1))
  }
  box(-79, 40, 158, 1, blue)
  label('Code', -52, 46, cream, 1, true)
  label('Tests', 26, 46, cream, 1, true)
  box(0, 45, 1, 37, blue)
  for (let i = 0; i < 6; i++) {
    between(0.28 + i * 0.24, 14, () =>
      codeRow(
        -69 + [0, 6, 12, 6, 6, 0][i],
        58 + 4 * i,
        [18, 25, 12, 17, 26, 14][i],
        [pink, gold, mint][i % 3],
      ),
    )
  }
  for (let i = 0; i < 3; i++) {
    between([1.85, 2.5, 8.6][i], 14, () => {
      checkMark(13, 57 + 9 * i, mint)
      box(26, 60 + 9 * i, [36, 28, 41][i], 2, cream)
    })
  }
  between(4.5, 8.6, () => {
    label('!', 17, 75, pink, 1, true, 1)
    label('Missing', 26, 75, pink)
  })
  between(3.5, 7, () => shift((t) => [move(t, 3.6, 4.7, -34, 67), move(t, 3.6, 4.7, 61, 78)], pointer))
  between(10, 12.4, () => {
    panel(-80, 45, 160, 40, dark)
    label('Running tests', 0, 53, cream, 1.12, true)
    box(-65, 68, 130, 6, ink)
    for (let i = 0; i < 16; i++) between(10 + i * 0.13, 12.4, () => box(-63 + 8 * i, 69, 6, 4, mint))
  })
  between(12.4, 14, () => {
    panel(-80, 45, 160, 40, teal)
    at(-13, 48, () => checkMark(0, 0, mint), 2.5)
    label('All checks pass', 0, 71, white, 1.12, true)
  })
  end()
  const working = (t) => t < 3.5 || (t > 7 && t < 10)
  const botX = small ? 33 : 45
  shift(
    (t) => [
      botX + move(t, 0.3, 1, -7, 0) + move(t, 3, 4, 0, -6) + move(t, 7, 7.6, 0, 6) + move(t, 12, 13, 0, -7),
      table,
    ],
    () => {
      at(0, 0, () => assistantSprite(0, 0, orange, working), small ? '-1 1' : '-1.5 1.5')
    },
  )
  if (!small) {
    lamp(25, 0)
    cat(277, table - 20)
  } else cat(139, table - 20)
}
makeStrip(
  'verify',
  14,
  5.5,
  'AI drafts the code and tests. I spot a missing case, ask for another test, then run the checks myself.',
  review,
)

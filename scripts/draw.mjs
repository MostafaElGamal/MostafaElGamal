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
function save(name, w, h, title) {
  const data = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 3}" height="${h * 3}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" role="img">
<title>${title}</title>
<style>${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs><clipPath id="frame"><path d="M5 0H${w - 5}v2h3v3h2V${h - 5}h-2v3h-3v2H5v-2H2v-3H0V5h2V2h3Z"/></clipPath></defs>
<g clip-path="url(#frame)">${svg}</g></svg>\n`
  writeFileSync(new URL('../assets/' + name + '.svg', import.meta.url), data)
  // Some browsers don't pass reduced motion preferences into SVG images.
  const still = data.replace(/<style>[\s\S]*?<\/style>/, '<style>.mint,.blink{opacity:0}</style>')
  writeFileSync(new URL('../assets/' + name + '-still.svg', import.meta.url), still)
}
// Seven-row pixel lettering. Each row is a five-bit mask.
const font = {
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
function skyline(w, base, night) {
  const sky = night
    ? ['#191936', '#22214c', '#302963', '#463879', '#604280', '#894b84', '#b35a83', '#dc737d', '#fa9973']
    : ['#443678', '#5d448f', '#86549e', '#af609b', '#d66b93', '#eb7982', '#fa9077', '#ffa86c', '#ffd286']
  for (let k = 0; k < 9; k++) {
    const y = Math.floor((base * k) / 9)
    box(0, y, w, base - y, sky[k])
    for (let i = 0; i < 13; i++) box(rand(w), y - 1, rand(15) + 1, 1, sky[k])
  }
  for (let i = 0; i < 48; i++) {
    motion(i % 2 ? 'spark' : 'light')
    box(rand(w), rand(base * 0.38), 1, 1, i % 3 ? '#d69ccc' : cream)
    end()
  }
  const sx = night ? Math.floor(w * 0.7) : 69,
    sy = night ? 17 : Math.floor(base * 0.58)
  if (night) {
    for (let i = -9; i <= 9; i++) {
      const outer = Math.round(Math.sqrt(81 - i * i))
      const inner = Math.max(-outer, Math.round(Math.sqrt(Math.max(0, 64 - (i + 3) ** 2))) - 4)
      if (outer >= inner) box(sx + inner, sy + i, outer - inner + 1, 1, cream)
    }
  } else {
    disc(sx, sy, 22, '#ffb278')
    disc(sx, sy, 19, '#ffe48b')
    disc(sx, sy, 17, '#fff3b0')
  }
  motion('cloud')
  for (let i = 0; i < 14; i++) {
    const x = rand(w) - 22,
      y = rand(Math.floor(base * 0.54)) + Math.floor(base * 0.18),
      l = rand(24) + 12
    const c = night ? '#854778' : y > base * 0.48 ? '#ffb477' : '#e37c9a'
    group(x, y, 'opacity=".78"')
    box(0, 0, l, 1, c)
    box(5, -2, l - 12, 2, c)
    box(8, -3, 6, 1, c)
    box(l - 3, 2, 8, 1, c)
    end()
  }
  end()
  const layers = night ? ['#744275', '#463562', '#29244c'] : ['#c76a7d', '#8c5076', '#503664']
  layers.forEach((c, layer) => {
    for (let x = -2; x < w;) {
      const bw = 5 + rand(12),
        h = rand(14) + 4 + (layer === 0 ? 5 : 0),
        y = base - h + layer * 3
      box(x, y, bw, h, c)
      box(x + 2, y - 2, Math.max(2, bw - 6), 2, c)
      if (rand(3) === 1) box(x + 4, y - 6, 1, 5, c)
      if (layer > 0)
        for (let a = x + 2; a < x + bw - 1; a += 3)
          for (let j = y + 2; j < base - 1; j += 4)
            if (rand(3) === 0) box(a, j, 1 + rand(2), 2, rand(3) ? orange : gold)
      x += bw + 1
    }
    if (layer === 0) {
      const tx = night ? Math.floor(w * 0.8) : 127,
        ty = base - (night ? 39 : 55)
      group(tx, ty)
      box(-2, 9, 5, 53, layers[1])
      box(-1, 10, 1, 50, c)
      box(0, -7, 1, 9, layers[1])
      box(-3, 1, 7, 3, layers[1])
      box(-5, 4, 11, 4, layers[1])
      box(-4, 9, 9, 1, layers[1])
      box(-4, 5, 8, 1, gold)
      for (let j = 12; j < 39; j += 4) box(-2, j, 5, 1, c)
      end()
      group(night ? Math.floor(w * 0.25) : 25, base - 20)
      disc(0, -2, 9, layers[1])
      box(-10, -1, 21, 18, layers[1])
      box(0, -14, 1, 6, layers[1])
      for (let x of [-14, 13]) {
        box(x, -16, 3, 30, layers[1])
        box(x - 1, -12, 5, 2, layers[1])
        box(x + 1, -21, 1, 7, layers[1])
        box(x, -14, 2, 1, gold)
      }
      end()
    }
  })
  box(0, base - 2, w, 3, dark)
  box(0, base + 1, w, 40, night ? '#312f64' : '#a86084')
  for (let i = 0; i < w; i++) {
    const x = rand(w),
      y = base + rand(28) + 1
    if (i % 5 === 0) motion('light')
    box(x, y, 1 + rand(9), 1, Math.abs(sx - x) < 12 ? gold : [mauve, blue, night ? '#ba6482' : pink][rand(3)])
    if (i % 5 === 0) end()
  }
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
  // Window sill and blinds
  box(0, 101, 230, 4, deep)
  box(0, 101, 230, 1, orange)
  for (const x of [4, 206]) {
    box(x, 0, 5, 101, dark)
    box(x, 0, 1, 101, '#9f5772')
  }
  for (let i = 0; i < 3; i++) {
    box(0, i * 5, 230, 3, deep)
    box(0, i * 5 + 3, 230, 1, blue)
  }
  box(218, 0, 1, 29, ink)
  box(217, 29, 3, 4, gold)
  motion('cloud')
  for (let [x, y] of [
    [48, 29],
    [57, 23],
    [63, 31],
  ]) {
    box(x, y, 2, 1, dark)
    box(x + 2, y + 1, 2, 1, dark)
    box(x + 4, y, 2, 1, dark)
  }
  end()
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
function identity(w, y) {
  group(0, y)
  for (let i = 0; i < 60; i++) {
    const x = rand(w),
      yy = rand(122)
    box(x, yy, 1, 1, blue)
  }
  group(15, 14)
  box(0, 0, 14, 3, '#ec484b')
  box(0, 3, 14, 3, cream)
  box(0, 6, 14, 3, '#080917')
  box(6, 3, 2, 3, gold)
  label('EGYPT', 20, 1, cream)
  label('/', 56, 1, mauve)
  label('SINCE 2019', 69, 1, '#bfb7e7')
  end()
  for (const [str, yy] of [
    ['Mustafa', 32],
    ['El-Gaml', 61],
  ]) {
    label(str, 17, yy + 3, '#9c4f57', 3, false, 0.6)
    label(str, 15, yy, cream, 3, false, 0.6)
  }
  label('Software Engineer', 16, 96, mint, 1.5)
  star(w - 16, 14, gold)
  motion('spark')
  star(w - 9, 25, pink)
  end()
  end()
}
function hero(small) {
  start()
  const w = small ? 230 : 400,
    h = small ? 270 : 150
  box(0, 0, w, h, deep)
  if (small) {
    group(19, 0, '')
    identity(182, 0)
    end()
  } else {
    identity(164, 0)
    box(0, 124, 170, 26, ink)
    box(0, 124, 170, 2, blue)
    for (let i = 0; i < 4; i++) box(0, 129 + i * 6, 170, 2, deep)
    box(165, 0, 5, 124, ink)
    box(163, 0, 2, 124, blue)
  }
  // Limit water reflections to the window.
  svg +=
    '<svg x="' +
    (small ? 0 : 170) +
    '" y="' +
    (small ? 120 : 0) +
    '" width="230" height="150" overflow="hidden">'
  skyline(230, 87, false)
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
  save(small ? 'studio-mobile' : 'studio', w, h, 'Mustafa El-Gaml • Software Engineer • Egypt • Since 2019')
}
hero(false)
hero(true)
function awning(w) {
  box(0, 0, w, 20, ink)
  for (let i = 0; i < w; i += 16) {
    const light = i % 32 === 0
    box(i, 0, 16, 15, light ? cream : '#ee6252')
    box(i + 2, 15, 12, 2, light ? '#edaa6b' : red)
    box(i, 11, 16, 4, light ? '#edaa6b' : red)
    box(i + 2, 3, 2, 6, light ? white : '#ff9771')
    box(i, 0, 16, 2, light ? '#edaa6b' : red)
  }
}
function shelf(x, y, w) {
  box(x, y, w, 9, ink)
  box(x, y, w, 2, '#ffbe71')
  box(x, y + 2, w, 4, '#a75649')
  for (let i = 0; i < w / 12; i++) box(x + rand(w - 8), y + 2 + rand(3), 8, 1, '#803a43')
}
function shirt(x, y, coral) {
  sprite(
    x,
    y,
    `
  ...bbbb...bbbb
  ..boooobbbhooob
  .bhoooossssoooob
  bhooosooooooosooob
  bhoosoooooooosooob
  bssbhoooooooosbssb
  .bbbooooooooosbbb
  ...boooowwooosb
  ...booowwwwoosb
  ...boooowwooosb
  ...booooooooosb
  ...booooooooosb
  ...bssssssssssb
  ...bbbbbbbbbbbb`,
    {
      b: ink,
      o: coral ? '#f36254' : '#36c6ad',
      s: coral ? red : teal,
      h: coral ? '#ffb677' : mint,
      w: cream,
    },
    2,
  )
}
function shop(small) {
  start()
  const w = small ? 224 : 400,
    h = small ? 170 : 112
  css += `
    @keyframes choose{0%,12%,82%,100%{transform:translateY(0)}25%,69%{transform:translateY(19px)}}
    @keyframes coral{0%,25%,82%,100%{opacity:1}26%,81%{opacity:0}}
    @keyframes mint{0%,25%,82%,100%{opacity:0}26%,81%{opacity:1}}
    @keyframes swap{0%,25%,82%,100%{transform:translateY(0)}26%,81%{transform:translateY(-3px)}}
    .cursor{animation:choose 8s steps(19) infinite}
    .coral{animation:coral 8s steps(1) infinite}
    .mint{opacity:0;animation:mint 8s steps(1) infinite}
    .swap{animation:swap 8s steps(3) infinite}`
  box(0, 0, w, h, deep)
  for (let x = 0; x < w; x += 17) box(x, 0, 15, h, dark)
  awning(w)
  group(small ? 10 : 16, 25)
  box(0, 0, 90, 68, ink)
  box(2, 2, 86, 64, '#da8556')
  box(4, 4, 82, 60, '#ffe6af')
  label('Color', 10, 10, deep, 1.5)
  for (const [i, name] of ['Coral', 'Mint'].entries()) {
    group(10, 26 + 19 * i)
    box(0, 0, 13, 13, ink)
    box(2, 2, 9, 9, white)
    motion(i ? 'mint' : 'coral')
    box(2, 2, 9, 9, i ? '#38c7ab' : '#f36354')
    sprite(
      3,
      4,
      `
    .....xx
    ....xx
    xx.xx
    .xxx
    ..x`,
      { x: ink },
    )
    end()
    label(name, 18, 2, deep, 1.25)
    end()
  }
  motion('cursor')
  sprite(
    64,
    27,
    `
  b
  bwb
  bwwb
  bwwwb
  bwwwwb
  bwwwwwb
  bwwwwwwb
  bwwwwwwwb
  bwwwwwbbbb
  bwwbwwb
  bwbbwwb
  bb..bwwb
  ....bwwb
  .....bb`,
    { b: ink, w: white },
    1.25,
  )
  end()
  end()
  group(small ? 111 : 123, 25)
  box(0, 0, 102, 68, ink)
  box(2, 2, 98, 64, '#242044')
  box(2, 2, 98, 12, blue)
  for (let i = 0; i < 3; i++) box(7 + i * 7, 7, 3, 3, [pink, gold, mint][i])
  label('v-model', 42, 4, cream, 1.25)
  label('color', 10, 24, '#c5b2f9', 1.5)
  box(54, 26, 2, 2, cream)
  box(54, 31, 2, 2, cream)
  for (const [i, name] of ['Coral', 'Mint'].entries()) {
    motion(i ? 'mint' : 'coral')
    label(name, 23, 43, i ? mint : pink, 1.5)
    for (const x of [16, 25 + 9 * name.length]) box(x, 43, 3, 4, gold)
    end()
  }
  end()
  group(small ? 0 : 242, small ? 94 : 20)
  const span = small ? 224 : 158
  box(0, 0, span, 76, ink)
  box(3, 2, span - 6, 72, '#49365e')
  for (let i = 0; i < 9; i++) box(5 + (i * span) / 9, 2, 3, 70, blue)
  box(0, 10, span, 3, ink)
  box(0, 10, span, 1, '#c69786')
  for (let i = 0; i < 3; i++) {
    const x = Math.round((span * (i + 0.5)) / 3) - 18
    group(x, 4)
    sprite(
      10,
      0,
      `
    ...bbb
    ..b...b
    ......b
    .....b
    ....b
    ....b
    ...bbb
    ..b...b
    .b.....b
    bbbbbbbbb`,
      { b: gold },
      2,
    )
    motion('swap')
    motion('coral')
    shirt(0, 16, true)
    end()
    motion('mint')
    shirt(0, 16, false)
    end()
    if (i === 1) box(12, 30, 12, 7, cream)
    if (i === 2) {
      box(10, 30, 14, 2, cream)
      box(10, 34, 14, 2, cream)
    }
    end()
    end()
  }
  if (small) {
    cat(3, 43)
    plant(201, 43)
  }
  end()
  shelf(0, h - 14, w)
  box(0, h - 5, w, 5, deep)
  save(
    small ? 'filters-mobile' : 'filters',
    w,
    h,
    'A Vue storefront switches the color filter between coral and mint.',
  )
}
shop(false)
shop(true)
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
function emblem([name, color, art], x, y, small) {
  group(x, y)
  if (small) svg += '<g transform="scale(.62)">'

  box(-23, 0, 46, 38, ink)
  box(-25, 3, 50, 32, ink)
  box(-21, 2, 42, 34, color)
  box(-23, 4, 46, 30, color)
  box(-20, 2, 40, 1, white, ' opacity=".4"')
  box(-20, 35, 40, 1, ink, ' opacity=".4"')
  if (art === 'TS') label(art, 3, 13, white, 2.5, true, 0.25)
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
    h = small ? 202 : 197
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
  save(
    small ? 'cabinet-mobile' : 'cabinet',
    w,
    h,
    'TypeScript, React, Remix, Vue, Nuxt, Vite, PHP, Laravel, Python, FastAPI, GraphQL and Figma',
  )
}
cabinet(false)
cabinet(true)

function boat(x, y) {
  group(x, y)
  motion('float')
  box(0, 0, 45, 2, ink)
  box(2, 2, 39, 2, deep)
  box(6, 4, 32, 2, ink)
  box(3, 1, 38, 1, orange)
  box(18, -28, 1, 28, deep)
  for (let i = 0; i < 22; i++) {
    box(16 - i * 0.5, i - 24, 1 + Math.floor(i / 2), 1, '#ffb692')
    box(20, i - 28, 1 + i, 1, cream)
    box(20 + i, i - 28, 2, 1, gold)
  }
  box(15, -29, 6, 1, ink)
  box(15, -28, 4, 1, red)
  end()
  motion('spark')
  for (let i = 0; i < 4; i++) box(11 + rand(10), 7 + i * 2, rand(12) + 3, 1, gold)
  end()
  end()
}
function palm(x, y, scale, flip = false) {
  group(x, y)
  svg += '<g transform="scale(' + (flip ? -scale : scale) + ' ' + scale + ')">'
  for (let j = 0; j < 36; j++) {
    const a = Math.floor((j * j) / 180)
    box(a, j, 4, 1, ink)
    if (j % 4 === 0) box(a, j, 3, 1, blue)
  }
  sprite(
    -18,
    -11,
    `
  .......bbbbb.......................
  .........bbbbbb..........bbbbbb....
  ...........bbbbbb......bbbbbbb.....
  .............bbbbb...bbbbbb........
  ..............bbbbb.bbbbb..........
  .....bbbbbbb...bbbb.bbbb..bbbbbb...
  ...bbbbbbbbbbb..bbbbbb..bbbbbbbbb..
  ..bbbbbb..bbbbbbbbbbbbbbbb....bbbb.
  .bbbb.......bbbbbbbbbbbb........bbb
  .bb............bbbbbbb...........bb
  b.......bbbbbbbbbbbbbbbbbbb.......b
  ......bbbbbbbbbbbbbbbbbbbbbbb......
  .....bbbbbbb..bbbbbbb....bbbbb.....
  ....bbbb....bbbb..bbbb.....bbbb....
  ...bbb.....bbbb....bbbb......bb....
  ...bb.....bbbb......bbb.......bb...
  ..bb......bbb........bbb.......b...
  ..b......bbb.........bbb...........
  .........bb...........bb...........
  ........bb.............b...........
  ........b..........................`,
    { b: ink },
  )
  end()
  end()
}
function evening(small) {
  start(76)
  const w = small ? 224 : 400
  box(0, 0, w, 100, deep)
  skyline(w, 61, true)
  star(41, 18)
  star(w - 45, 16)
  motion('spark')
  star(57, 10)
  star(w - 55, 25)
  end()
  boat(small ? 81 : 189, 74)
  palm(w - 27, 30, 1.9, true)
  palm(13, 22, 2.2)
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
  save(small ? 'evening-mobile' : 'evening', w, 100, 'A cat watches a felucca pass under the crescent moon.')
}
evening(false)
evening(true)

function parcel(x, y, after) {
  group(x, y)
  box(0, 0, 18, 17, ink)
  box(1, 1, 16, 15, after ? sea : '#dc814b')
  box(1, 1, 16, 3, after ? mint : '#ffbc6f')
  box(1, 14, 16, 2, after ? teal : '#ad5040')
  box(7, 1, 4, 7, cream)
  box(3, 10, 5, 3, cream)
  box(4, 11, 2, 1, mauve)
  box(14, 4, 3, 10, ink + '20')
  end()
}
function delivery(small) {
  start(88)
  const w = small ? 224 : 400,
    h = small ? 142 : 92
  box(0, 0, w, h, deep)
  for (let j = 0; j < h; j += 8)
    for (let i = j % 16 ? -11 : 0; i < w; i += 22) box(i, j, 21, 7, rand(5) ? dark : blue)
  if (small) {
    box(0, 0, w, 55, ink)
    box(0, 0, w, 52, deep)
    label('60%', 11, 13, '#8d504e', 4, false, 0.5)
    label('60%', 10, 10, gold, 4, false, 0.5)
    label('smaller', 105, 10, cream, 2)
    label('SDK', 105, 29, mint, 2)
    cat(183, 32)
  } else {
    box(0, 0, 160, 92, ink)
    box(0, 0, 156, 92, deep)
    label('60%', 79, 14, '#8d504e', 5, true, 0.5)
    label('60%', 77, 11, gold, 5, true, 0.5)
    label('smaller SDK', 77, 60, mint, 2, true)
    star(14, 50, cream)
    motion('spark')
    star(142, 18, gold)
    end()
  }
  group(small ? 5 : 173, small ? 55 : 3)
  for (const i of [0, 1]) {
    group(0, 4 + i * 40)
    label(i ? 'After' : 'Before', 7, 1, cream, 1.25)
    for (let n = 0; n < 10; n++) {
      if (i === 0 || n < 4) parcel(7 + 20 * n, 12, i)
      else {
        box(8 + 20 * n, 13, 16, 15, deep)
        box(9 + 20 * n, 14, 14, 13, dark)
      }
    }
    box(4, 29, 208, 7, ink)
    box(4, 29, 208, 1, mauve)
    for (let j = 0; j < 20; j++) {
      box(10 + j * 10, 31, 4, 3, blue)
      motion(j % 2 ? 'spark' : 'light')
      box(11 + j * 10, 31, 2, 2, cream)
      end()
    }
    end()
  }
  css += `
  @keyframes truck{0%,12%,100%{transform:translateX(0)}57%,70%{transform:translateX(-74px)}}
  .truck{animation:truck 12s steps(74) infinite}`
  motion('truck')
  sprite(
    177,
    39,
    `
  ......bbbbbbbbbbbb..
  .....bwwwwwwwwwwwwb.
  .bbbbbowwwwwwwwwwwb.
  .bgggbowwwwwwwwwwwb.
  bggggbowwwwwwwwwwwb.
  bccggbowwwrrrwwwwwb.
  bccggbowwwwwwwwwwwb.
  bggggboooooooooooob.
  byggggggggggggggggb.
  bbbbdbbbbbbbbbdbbbb.
  ...bdb.......bdb....
  ....b.........b.....`,
    { b: ink, d: mauve, g: orange, c: mint, w: cream, o: gold, y: white, r: red },
    1.35,
  )
  end()
  end()
  save(
    small ? 'bundle-mobile' : 'bundle',
    w,
    h,
    'Storefront SDK bundle size reduced by 60 percent. Ten parcels before, four after.',
  )
}
delivery(false)
delivery(true)

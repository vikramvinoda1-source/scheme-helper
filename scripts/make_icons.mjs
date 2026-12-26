/*
 * Makes the PNG icons from our own drawing, public/icon.svg. Run it after changing the drawing:
 *   npm run icons
 */
import { readFileSync } from 'node:fs'
import sharp from 'sharp'

const svg = readFileSync('public/icon.svg', 'utf8')
/** Phones cut their own shape (circle, square...) out of a "full" icon, so it has no round corners and a smaller drawing. */
const full = (scale) => svg
  .replace(' rx="112"', '')
  .replace(/(<rect[^>]*>)([\s\S]*)(<\/svg>)/, `$1<g transform="translate(256 256) scale(${scale}) translate(-256 -256)">$2</g>$3`)

const icons = [
  ['favicon-48.png', 48, svg], // for browsers that cannot show an SVG icon
  ['icon-192.png', 192, svg],
  ['icon-512.png', 512, svg],
  ['icon-maskable-512.png', 512, full(0.8)], // Android: only the middle circle is always visible
  ['apple-touch-icon.png', 180, full(0.92)], // iPhone and iPad
]
for (const [name, size, drawing] of icons) {
  await sharp(Buffer.from(drawing), { density: 300 }).resize(size, size).png({ compressionLevel: 9, palette: true }).toFile(`public/${name}`)
  console.log(`public/${name} (${size} x ${size})`)
}

/*
 * Makes the PNG icons, the Android icon and the opening picture of the Windows app from our own drawing,
 * public/icon.svg. Run it after changing the drawing:
 *   npm run icons
 */
import { readFileSync, writeFileSync } from 'node:fs'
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

// The Android app draws its icon from lines, so it is sharp in every size. Phones show only the middle of it.
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]+)"`))?.[1]
const paths = [...svg.matchAll(/<path[^>]*>/g)].map(([tag]) => {
  const line = attribute(tag, 'stroke')
  const look = line
    ? `android:strokeColor="${line}" android:strokeWidth="${attribute(tag, 'stroke-width')}" android:strokeLineCap="round"`
    : `android:fillColor="${attribute(tag, 'fill').replace(/^#fff$/, '#FFFFFF')}"`
  return `        <path ${look}\n            android:pathData="${attribute(tag, 'd')}" />`
})
writeFileSync('android/app/src/main/res/drawable/icon_drawing.xml', `<?xml version="1.0" encoding="utf-8"?>
<!-- Made from public/icon.svg by "npm run icons". Do not change it here. -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="512"
    android:viewportHeight="512">
    <group android:pivotX="256" android:pivotY="256" android:scaleX="0.7" android:scaleY="0.7">
${paths.join('\n')}
    </group>
</vector>
`)
console.log('android/app/src/main/res/drawable/icon_drawing.xml')

// The Windows .exe shows this picture while it unpacks itself. It has no sentence, so it needs no translation.
const [width, height] = [420, 300]
const picture = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="#0F4C4A"/>
  <text x="50%" y="212" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="32" font-weight="600" fill="#fff">Scheme Helper</text>
  ${[180, 210, 240].map((x) => `<circle cx="${x}" cy="252" r="6" fill="#F2A541"/>`).join('')}
</svg>`
const icon = await sharp(Buffer.from(svg), { density: 300 }).resize(120, 120).png().toBuffer()
const whole = await sharp(Buffer.from(picture)).composite([{ input: icon, left: 150, top: 40 }]).png().toBuffer()
const pixels = await sharp(whole).removeAlpha().flip().raw().toBuffer() // a BMP file starts with the lowest line
for (let i = 0; i < pixels.length; i += 3) [pixels[i], pixels[i + 2]] = [pixels[i + 2], pixels[i]] // a BMP file stores blue, green, red
const head = Buffer.alloc(54)
head.write('BM')
head.writeUInt32LE(54 + pixels.length, 2) // size of the file
head.writeUInt32LE(54, 10) // where the picture starts
head.writeUInt32LE(40, 14)
head.writeInt32LE(width, 18)
head.writeInt32LE(height, 22)
head.writeUInt16LE(1, 26)
head.writeUInt16LE(24, 28) // 24 bits for each dot
writeFileSync('desktop/splash.bmp', Buffer.concat([head, pixels])) // 420 is a multiple of 4, so the lines need no filling
console.log(`desktop/splash.bmp (${width} x ${height})`)

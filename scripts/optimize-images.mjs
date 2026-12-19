import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve('public/images')
const sources = [
  { file: 'planetarium.jpg', name: 'planetarium', widths: [960, 1600, 2560] },
  { file: 'planetarium-show.jpg', name: 'planetarium-show', widths: [640, 1280] },
  { file: 'fox.jpg', name: 'fox', widths: [640, 1280] },
  { file: 'map.png', name: 'map', widths: [960, 1427] },
]
await mkdir(root, { recursive: true })
for (const image of sources) {
  const input = path.join(root, image.file)
  const metadata = await sharp(input).metadata()
  for (const width of image.widths) {
    const targetWidth = Math.min(width, metadata.width ?? width)
    const base = sharp(input).resize({ width: targetWidth, withoutEnlargement: true })
    const suffix = `${image.name}-${targetWidth}`
    await Promise.all([
      base.clone().avif({ quality: 48, effort: 5 }).toFile(path.join(root, `${suffix}.avif`)),
      base.clone().webp({ quality: 76, effort: 5 }).toFile(path.join(root, `${suffix}.webp`)),
      base.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(root, `${suffix}.jpg`)),
    ])
  }
}

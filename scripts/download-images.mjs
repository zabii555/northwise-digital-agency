import { mkdir, readFile, writeFile } from 'node:fs/promises'
const text = await readFile('src/data.js', 'utf8')
const block = text.match(/photos = \{([\s\S]*?)\}/)[1]
await mkdir('public/images', { recursive: true })
for (const [, name, id] of block.matchAll(/(\w+): '([\w-]+)'/g)) {
  const res = await fetch(`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`)
  if (!res.ok) { console.log('Failed:', name, res.status); continue }
  await writeFile(`public/images/${name}.jpg`, Buffer.from(await res.arrayBuffer()))
  console.log('Saved', name)
}

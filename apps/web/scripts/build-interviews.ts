// Turns the interview bank written in docs/entrevistas into the JSON the app loads
// (src/data/interviews). Run after editing the Markdown: npm run interviews:build.
// src/data/interviews/bank.test.ts fails while the JSON and the Markdown differ.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

// The shape of buildBankFiles in src/domain/interviewBank.ts, declared here: importing its types
// would type-check the app under Node.
type Bank = { buildBankFiles: (areas: Record<string, string>, readme: string) => Record<string, unknown> }

const web = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const docs = resolve(web, '../../docs/entrevistas')
const out = resolve(web, 'src/data/interviews')

// Loaded through Vite, without the app's plugins, like scripts/export-data.ts.
const server = await createServer({
  root: web,
  configFile: false,
  logLevel: 'error',
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})
try {
  const { buildBankFiles } = (await server.ssrLoadModule('/src/domain/interviewBank.ts')) as Bank
  const names = (await readdir(docs)).filter((name) => name.endsWith('.md') && name !== 'README.md')
  const texts = await Promise.all(names.map((name) => readFile(join(docs, name), 'utf8')))
  const areas = Object.fromEntries(names.map((name, at) => [name.replace(/\.md$/, ''), texts[at] ?? '']))
  const files = buildBankFiles(areas, await readFile(join(docs, 'README.md'), 'utf8'))

  await mkdir(out, { recursive: true })
  const old = (await readdir(out)).filter((file) => file.endsWith('.json'))
  await Promise.all(old.map((name) => rm(join(out, name))))
  await Promise.all(
    Object.entries(files).map(([name, content]) =>
      writeFile(join(out, `${name}.json`), `${JSON.stringify(content)}\n`),
    ),
  )
  process.stdout.write(`Wrote ${Object.keys(files).length} files to src/data/interviews\n`)
} finally {
  await server.close()
}

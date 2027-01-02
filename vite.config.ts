import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** Main addresses that get their own copy of index.html, so a shared link answers 200 on any static host. */
const kabinetPages = [
  '', '/xidmetler', '/xidmetler/mesgulluq', '/xidmetler/mesgulluq/arayis', '/xidmetler/mesgulluq/m-114900', '/xidmetler/mesgulluq/m-078110', '/bildirisler', '/tarixce', '/senedler', '/govai', '/govai/tarixce',
  '/odenisler', '/odenisler/sablonlar', '/odenisler/tarixce', '/odenisler/kartlar', '/odenisler/kommunal',
  // One per provider: ids of `utilities` in src/data/cabinetPayments.ts
  ...['azeriqaz', 'azerisiq', 'azersu', 'istilik', 'menzil'].map((id) => `/odenisler/kommunal/${id}`),
]
const routes = [
  '/v1', '/v2', '/v3', '/v4', '/v5', '/v6',
  ...kabinetPages.map((page) => `/kabinet${page}`),
  ...kabinetPages.map((page) => `/kabinet/v2${page}`),
]

/**
 * The app picks its page from the address, but a static host only has index.html.
 * After the build this writes index.html again as each route's `<route>/index.html`, and as `404.html`,
 * which Render serves for any other address (inner Sənədlərim and Məşğulluq pages), so every link opens the app.
 */
function spaPages(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'spa-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    closeBundle() {
      const outDir = resolve(config.root, config.build.outDir)
      const html = readFileSync(join(outDir, 'index.html'), 'utf8')
      writeFileSync(join(outDir, '404.html'), html)
      for (const route of routes) {
        const dir = join(outDir, route)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), spaPages()],
  server: { port: 5180, strictPort: true },
})

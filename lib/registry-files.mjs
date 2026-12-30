/**
 * Collects the files a registry item ships.
 *
 * An item holds the component's own files plus everything they import: other
 * components, shared helpers, style-tokens and the icons in use. Files land in
 * kebab-case paths, so imports are rewritten to match. Without this a copied
 * component would not compile.
 *
 * Used by scripts/generate-registry.mjs (public/r) and lib/registry.ts (API).
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'

const OWN_FILES = [
  { suffix: '.tsx', type: 'component' },
  { suffix: '.types.ts', type: 'types' },
  { suffix: '.preview.tsx', type: 'preview' },
  { suffix: '.docs.md', type: 'docs' },
]

const IMPORT = /((?:import|export)\s[^'";]*?from\s*)'((?:\.{1,2}|@\/components)\/[^']+)'/g

async function readIfExists(file) {
  try {
    return await fs.readFile(file, 'utf-8')
  } catch {
    return null
  }
}

/** Path in this repo → path in the consumer's project. */
function outputPath(rel, slugs) {
  if (rel === 'style-tokens.ts') return 'components/shared/style-tokens.ts'
  const [, folder, name] = rel.split('/')
  const slug = slugs[folder]
  return slug && name.startsWith(folder)
    ? `components/${slug}/${slug}${name.slice(folder.length)}`
    : rel
}

async function resolveImport(root, fromRel, spec) {
  const base = spec.startsWith('@/')
    ? spec.slice(2)
    : path.posix.join(path.posix.dirname(fromRel), spec)
  for (const candidate of [`${base}.tsx`, `${base}.ts`, `${base}/index.ts`, `${base}/${path.posix.basename(base)}.tsx`]) {
    if ((await readIfExists(path.join(root, candidate))) !== null) return candidate
  }
  throw new Error(`${fromRel}: cannot resolve '${spec}'`)
}

function relativeImport(fromOut, toOut) {
  const fromDir = path.posix.dirname(fromOut)
  const rel = path.posix.relative(fromDir, toOut.replace(/\.tsx?$/, ''))
  return rel.startsWith('.') ? rel : `./${rel}`
}

let iconFiles
async function getIconFiles(root) {
  if (!iconFiles) {
    const barrel = await fs.readFile(path.join(root, 'components/icons/index.ts'), 'utf-8')
    iconFiles = new Map(
      [...barrel.matchAll(/export \{ (\w+) \} from '\.\/([\w-]+)'/g)].map(([, name, file]) => [name, file]),
    )
  }
  return iconFiles
}

/** `import { IconA } from '../icons'` → one import per icon, so only the icons in use are copied. */
async function splitIconImports(root, content) {
  const icons = await getIconFiles(root)
  return content.replace(/import \{([^}]*)\} from '\.\.\/icons';?/g, (_, names) =>
    names
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean)
      .map((name) => {
        const file = icons.get(name.split(/\s+as\s+/)[0])
        if (!file) throw new Error(`Unknown icon ${name}`)
        return `import { ${name} } from '../icons/${file}';`
      })
      .join('\n'),
  )
}

/**
 * @param {string} root repository root
 * @param {{ slug: string, folder: string }} entry catalog entry
 * @param {Array<{ slug: string, folder: string }>} entries the whole catalog
 * @returns {Promise<Array<{ path: string, type: 'component' | 'types' | 'preview' | 'docs' | 'spec', content: string }>>}
 */
export async function collectFiles(root, entry, entries) {
  const slugs = Object.fromEntries(entries.map((e) => [e.folder, e.slug]))
  const files = []
  const queue = []
  const seen = new Set()
  const enqueue = (rel, type) => {
    if (seen.has(rel)) return
    seen.add(rel)
    queue.push({ rel, type })
  }

  for (const { suffix, type } of OWN_FILES) enqueue(`components/${entry.folder}/${entry.folder}${suffix}`, type)

  // The "icons" entry installs the whole generated icon set.
  if (entry.slug === 'icons') {
    for (const name of (await fs.readdir(path.join(root, 'components/icons'))).sort()) {
      if (/^icon-.*\.tsx$/.test(name)) enqueue(`components/icons/${name}`, 'component')
      else if (name === 'index.ts' || name === 'types.ts') enqueue(`components/icons/${name}`, 'types')
    }
  }

  for (let item = queue.shift(); item; item = queue.shift()) {
    const { rel, type } = item
    let content = await readIfExists(path.join(root, rel))
    if (content === null) continue
    const out = outputPath(rel, slugs)
    if (/\.tsx?$/.test(rel)) {
      content = await splitIconImports(root, content)
      const targets = new Map()
      for (const [, , spec] of content.matchAll(IMPORT)) {
        const target = await resolveImport(root, rel, spec)
        targets.set(spec, relativeImport(out, outputPath(target, slugs)))
        enqueue(target, target.endsWith('.types.ts') ? 'types' : 'component')
      }
      content = content.replace(IMPORT, (_, head, spec) => `${head}'${targets.get(spec)}'`)
    }
    files.push({ path: out, type, content })
  }

  const spec = await readIfExists(path.join(root, 'components', entry.folder, 'component-spec.json'))
  if (spec !== null) {
    files.push({ path: `components/${entry.slug}/${entry.slug}.spec.json`, type: 'spec', content: spec })
  }
  return files
}

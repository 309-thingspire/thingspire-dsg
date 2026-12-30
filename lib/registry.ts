import { promises as fs } from 'node:fs'
import path from 'node:path'
import { findEntryBySlug, getAllEntries } from './components'
import { collectFiles } from './registry-files.mjs'

export type FileType = 'component' | 'types' | 'preview' | 'docs' | 'spec'

export interface RegistryFile {
  path: string
  type: FileType
  content: string
}

export interface RegistryItem {
  name: string
  slug: string
  category: string
  label: string
  description: string
  files: RegistryFile[]
  dependencies: string[]
  registryDependencies: string[]
}

const REPO_ROOT = process.cwd()

async function readIfExists(absPath: string): Promise<string | null> {
  try {
    return await fs.readFile(absPath, 'utf-8')
  } catch {
    return null
  }
}

export async function getRegistryItem(
  slug: string,
): Promise<RegistryItem | null> {
  const entry = findEntryBySlug(slug)
  if (!entry) return null
  const files: RegistryFile[] = await collectFiles(REPO_ROOT, entry, getAllEntries())
  return {
    name: entry.label,
    slug: entry.slug,
    category: entry.category,
    label: entry.label,
    description: entry.description,
    files,
    dependencies: ['react'],
    registryDependencies: [],
  }
}

export interface ComponentSpecProp {
  name: string
  type: string
  default?: string | number | boolean | null
  description?: string
  required?: boolean
}

export interface ComponentSpec {
  description?: string
  props?: ComponentSpecProp[]
}

export async function getComponentSpec(
  slug: string,
): Promise<ComponentSpec | null> {
  const entry = findEntryBySlug(slug)
  if (!entry) return null
  const specPath = path.join(
    REPO_ROOT,
    'components',
    entry.folder,
    'component-spec.json',
  )
  const raw = await readIfExists(specPath)
  if (!raw) return null
  try {
    return JSON.parse(raw) as ComponentSpec
  } catch {
    return null
  }
}

export async function readComponentSource(slug: string): Promise<string | null> {
  const entry = findEntryBySlug(slug)
  if (!entry) return null
  const file = path.join(
    REPO_ROOT,
    'components',
    entry.folder,
    `${entry.folder}.tsx`,
  )
  return await readIfExists(file)
}

export async function readComponentDocs(slug: string): Promise<string | null> {
  const entry = findEntryBySlug(slug)
  if (!entry) return null
  const file = path.join(
    REPO_ROOT,
    'components',
    entry.folder,
    `${entry.folder}.docs.md`,
  )
  return await readIfExists(file)
}

export async function listRegistryItems(): Promise<
  Array<Pick<RegistryItem, 'slug' | 'name' | 'label' | 'category' | 'description'>>
> {
  return getAllEntries().map((entry) => ({
    slug: entry.slug,
    name: entry.label,
    label: entry.label,
    category: entry.category,
    description: entry.description,
  }))
}

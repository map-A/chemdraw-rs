import { t } from '../i18n';
export interface DocMeta {
  id: string;
  title: string;
  category: string;
  order: number;
  readTime: string;
  summary: string;
  rawMarkdown: string;
}

// Dynamically load all markdown files from top-level @docs/user/*.md using Vite's glob import
const markdownModules = import.meta.glob('@docs/user/*.md', {
  query: '?raw',
  eager: true,
}) as Record<string, { default: string } | string>;

function parseFrontmatter(raw: string): { meta: Partial<DocMeta>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw };
  }

  const frontmatterText = match[1];
  const body = match[2];
  const meta: Record<string, any> = {};

  for (const line of frontmatterText.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim();
      let val = line.slice(colonIdx + 1).trim();
      if (!isNaN(Number(val))) {
        meta[key] = Number(val);
      } else {
        meta[key] = val;
      }
    }
  }

  return { meta, body };
}

const loadedDocs: DocMeta[] = [];

for (const [filePath, content] of Object.entries(markdownModules)) {
  const rawString = typeof content === 'string' ? content : content.default;
  const { meta, body } = parseFrontmatter(rawString);

  // Fallback id from filename if not in frontmatter
  const filename = filePath.split('/').pop()?.replace(/\.md$/, '') || '';
  const id = meta.id || filename.replace(/^\d+-/, '');

  loadedDocs.push({
    id,
    title: meta.title || filename,
    category: meta.category || t('doc.general_guide', 'General Guide'),
    order: meta.order ?? 99,
    readTime: meta.readTime || t('doc.read_time_default', '3 min'),
    summary: meta.summary || '',
    rawMarkdown: body.trim(),
  });
}

// Sort docs by defined order
loadedDocs.sort((a, b) => a.order - b.order);

export function getAllDocs(): DocMeta[] {
  return loadedDocs;
}

export function getDocById(id: string): DocMeta | undefined {
  return loadedDocs.find(d => d.id === id);
}

export function getDocCategories(): string[] {
  const categories = new Set<string>();
  for (const doc of loadedDocs) {
    categories.add(doc.category);
  }
  return Array.from(categories);
}

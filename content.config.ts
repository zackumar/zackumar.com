// Shared by vite.config.ts and react-router.config.ts.
import { readdirSync, readFileSync } from 'node:fs';

export const PROJECTS_DIR = 'app/content/projects';

/** True if an MDX file's frontmatter has `draft: true`. */
export function isDraft(source: string) {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  return /^draft:\s*true\s*$/m.test(frontmatter);
}

/** Slugs of published write-ups. Drafts never get a URL. */
export function publishedProjectSlugs() {
  return readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .filter((file) => !isDraft(readFileSync(`${PROJECTS_DIR}/${file}`, 'utf8')))
    .map((file) => file.replace(/\.mdx$/, ''));
}

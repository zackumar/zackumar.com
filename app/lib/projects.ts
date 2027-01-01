import type { MDXContent } from 'mdx/types';

/** Frontmatter at the top of each app/content/projects/*.mdx file. */
export interface ProjectFrontmatter {
  title: string;
  /** One or two sentences, shown on /projects and in link previews. */
  summary: string;
  /** When the project was built: YYYY-MM-DD, YYYY-MM, or just YYYY. */
  date: string;
  updated?: string;
  /** e.g. "Solo project" or "Designer/Developer" */
  role?: string;
  tags?: string[];
  /** Photo for the link preview. Run `npm run previews` after changing it. */
  cover?: string;
  links?: { live?: string; code?: string };
  /** Drafts show up in `npm run dev` but are left out of the built site. */
  draft?: boolean;
}

export interface Project extends ProjectFrontmatter {
  slug: string;
  href: string;
  Content: MDXContent;
}

const modules = import.meta.glob<{
  default: MDXContent;
  frontmatter: ProjectFrontmatter;
}>('../content/projects/*.mdx', { eager: true });

const writeUps: Project[] = Object.entries(modules).map(([path, mod]) => {
  const slug = path.split('/').pop()!.replace(/\.mdx$/, '');
  return {
    ...mod.frontmatter,
    // YAML reads a bare year like `2022` as a number.
    date: String(mod.frontmatter.date),
    slug,
    href: `/projects/${slug}`,
    Content: mod.default,
  };
});

export const projects: Project[] = writeUps
  .filter((project) => import.meta.env.DEV || !project.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getProject(slug: string | undefined) {
  return writeUps.find(
    (project) =>
      project.slug === slug && (import.meta.env.DEV || !project.draft)
  );
}

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatProjectDate(date: string) {
  return /^\d{4}$/.test(date) ? date : monthYear.format(new Date(date));
}

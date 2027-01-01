import mdx from '@mdx-js/rollup';
import { reactRouter } from '@react-router/dev/vite';
import rehypeShiki from '@shikijs/rehype';
import tailwindcss from '@tailwindcss/vite';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { type Plugin, defineConfig } from 'vite';
import { isDraft } from './content.config.ts';

// In production builds, replace draft write-ups with an empty stub so their
// text never ends up in the shipped JavaScript.
function stripDrafts(): Plugin {
  return {
    name: 'strip-draft-write-ups',
    enforce: 'pre',
    apply: 'build',
    load(id) {
      const path = id.split('?')[0];
      if (!path.endsWith('.mdx') || !isDraft(readFileSync(path, 'utf8'))) return;
      return '---\ntitle: ""\nsummary: ""\ndate: "1970-01-01"\ndraft: true\n---\n';
    },
  };
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    stripDrafts(),
    // Project write-ups in app/content/projects. Must run before reactRouter().
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm],
        // Code blocks are highlighted at build time; no highlighting JS ships.
        rehypePlugins: [
          [rehypeShiki, { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' } }],
        ],
      }),
    },
    reactRouter(),
  ],
  resolve: {
    // `~/*` points at app/ (mirrors tsconfig.json paths). A plain alias rather
    // than tsconfigPaths so it also works in .mdx files.
    alias: { '~': fileURLToPath(new URL('./app', import.meta.url)) },
  },
});

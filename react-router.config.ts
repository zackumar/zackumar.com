import type { Config } from '@react-router/dev/config';
import { publishedProjectSlugs } from './content.config.ts';

export default {
  // The site has no runtime data, so every page is rendered to static HTML at
  // build time and served straight from Cloudflare Pages.
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(),
      ...publishedProjectSlugs().map((slug) => `/projects/${slug}`),
    ];
  },
} satisfies Config;

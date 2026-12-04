import type { Config } from '@react-router/dev/config';

export default {
  // The site has no runtime data, so every page is rendered to static HTML at
  // build time and served straight from Cloudflare Pages.
  ssr: false,
  prerender: true,
} satisfies Config;

import { PROJECTS_PATH, RESUME_PATH } from '~/constants/navigation';
import { projects } from '~/lib/projects';
import { SITE_URL } from '~/utils/pageMeta';

export function loader() {
  const paths = [
    '/',
    `${PROJECTS_PATH}/`,
    ...projects.map((project) => `${project.href}/`),
    `${RESUME_PATH}/`,
  ];
  const urls = paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
}

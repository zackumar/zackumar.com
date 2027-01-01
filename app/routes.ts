import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/_index.tsx'),
  route('projects', 'routes/projects._index.tsx'),
  route('projects/:slug', 'routes/projects.$slug.tsx'),
  route('resume', 'routes/resume.tsx'),
  route('sitemap.xml', 'routes/sitemap[.]xml.ts'),
  route('*', 'routes/$.tsx'),
] satisfies RouteConfig;

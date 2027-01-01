import type { MetaDescriptor } from 'react-router';

const SITE_URL = 'https://www.zackumar.com';

export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): MetaDescriptor[] {
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Zack Umar' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: `${SITE_URL}${path}` },
    {
      property: 'og:image',
      content: `${SITE_URL}/assets/images/preview.jpg`,
    },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    {
      property: 'og:image:alt',
      content:
        "Hi, I'm Zack Umar. Software engineer and all around tech nerd. Next to it, a photo of Zack in a retro window.",
    },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
}

import type { MetaDescriptor } from 'react-router';

export const SITE_URL = 'https://www.zackumar.com';

export interface PreviewImage {
  src: string;
  alt: string;
}

const DEFAULT_PREVIEW: PreviewImage = {
  src: '/assets/images/preview.jpg',
  alt: "Hi, I'm Zack Umar. Software engineer and all around tech nerd. Next to it, a photo of Zack in a retro window.",
};

export function pageMeta({
  title,
  description,
  path,
  preview = DEFAULT_PREVIEW,
}: {
  title: string;
  description: string;
  path: string;
  /** A 1200x630 image. */
  preview?: PreviewImage;
}): MetaDescriptor[] {
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Zack Umar' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: `${SITE_URL}${path}` },
    { property: 'og:image', content: `${SITE_URL}${preview.src}` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: preview.alt },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
}

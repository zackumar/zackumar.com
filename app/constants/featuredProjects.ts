import type { ComponentProps } from 'react';
import type ProjectCard from '~/components/projects/ProjectCard';

type Card = ComponentProps<typeof ProjectCard>;

export const featuredProjects: Card[] = [
  {
    title: 'Mini lab',
    description:
      'I swapped a loud, power-hungry server for four tiny ones in a rack I 3D printed.',
    href: '/projects/minilab',
    image: {
      src: '/assets/images/minilab/patch-panels.webp',
      alt: 'The mini rack, with patch panels above the nodes',
    },
    className: 'bg-emerald-800 text-white',
  },
  {
    title: 'zackumar.com',
    description:
      'I came to update some dependencies and left with draggable windows.',
    href: '/projects/zackumar-com',
    image: {
      src: '/assets/images/zackumar-com.webp',
      alt: 'The home page of this site',
    },
    className: 'bg-linear-to-br from-cyan-200 via-yellow-100 to-white text-black',
  },
];

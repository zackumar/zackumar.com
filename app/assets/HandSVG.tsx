import type { SVGProps } from 'react';

type HandSVGProps = SVGProps<SVGSVGElement> & { grabbing?: boolean };

// Pixel-art open and grabbing hands, like the classic Mac cursors.
export default function HandSVG({ grabbing = false, ...props }: HandSVGProps) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
    >
      <path
        fill="#fff"
        d={
          grabbing
            ? 'M4 4h2v1h-2zM7 4h2v1h-2zM10 4h2v1h-2zM3 5h11v1h-11zM3 6h12v1h-12zM4 7h11v1h-11zM3 8h12v1h-12zM2 9h13v1h-13zM2 10h13v1h-13zM2 11h12v1h-12zM3 12h11v1h-11zM4 13h9v1h-9zM5 14h8v1h-8zM5 15h8v1h-8z'
            : 'M7 0h2v1h-2zM3 1h2v1h-2zM6 1h6v1h-6zM2 2h11v1h-11zM2 3h11v1h-11zM14 3h1v1h-1zM3 4h13v1h-13zM3 5h13v1h-13zM1 6h15v1h-15zM0 7h16v1h-16zM0 8h15v1h-15zM1 9h14v1h-14zM2 10h13v1h-13zM2 11h12v1h-12zM3 12h11v1h-11zM4 13h9v1h-9zM5 14h8v1h-8zM5 15h8v1h-8z'
        }
      />
      <path
        fill="#000"
        d={
          grabbing
            ? 'M4 4h2v1h-2zM7 4h2v1h-2zM10 4h2v1h-2zM3 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM12 5h2v1h-2zM3 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM4 7h1v1h-1zM14 7h1v1h-1zM3 8h2v1h-2zM14 8h1v1h-1zM2 9h1v1h-1zM14 9h1v1h-1zM2 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM3 12h1v1h-1zM13 12h1v1h-1zM4 13h1v1h-1zM12 13h1v1h-1zM5 14h1v1h-1zM12 14h1v1h-1zM5 15h8v1h-8z'
            : 'M7 0h2v1h-2zM3 1h2v1h-2zM6 1h1v1h-1zM9 1h3v1h-3zM2 2h1v1h-1zM5 2h2v1h-2zM9 2h1v1h-1zM12 2h1v1h-1zM2 3h1v1h-1zM5 3h2v1h-2zM9 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM3 4h1v1h-1zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h2v1h-2zM15 4h1v1h-1zM3 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM1 6h2v1h-2zM4 6h1v1h-1zM12 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM3 7h2v1h-2zM15 7h1v1h-1zM0 8h1v1h-1zM4 8h1v1h-1zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM2 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM3 12h1v1h-1zM13 12h1v1h-1zM4 13h1v1h-1zM12 13h1v1h-1zM5 14h1v1h-1zM12 14h1v1h-1zM5 15h8v1h-8z'
        }
      />
    </svg>
  );
}

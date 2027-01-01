import { WebFrame } from '~/components/WebFrame';

interface PhotoWindowProps {
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export default function PhotoWindow({ title, ...image }: PhotoWindowProps) {
  return (
    <div className="not-prose mx-auto my-10 w-full max-w-sm">
      <WebFrame title={title} className="w-full" canMaximize>
        <img
          {...image}
          alt={image.alt}
          loading="lazy"
          className="h-auto w-full group-data-maximized/frame:h-full group-data-maximized/frame:bg-zinc-900 group-data-maximized/frame:object-contain"
        />
      </WebFrame>
    </div>
  );
}

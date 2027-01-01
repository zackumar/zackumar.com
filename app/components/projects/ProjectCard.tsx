import { Link } from 'react-router';

interface ProjectCardProps {
  title: string;
  description: string;
  href: string;
  image: { src: string; alt: string };
  /** Background and text color. */
  className: string;
}

export default function ProjectCard({
  title,
  description,
  href,
  image,
  className,
}: ProjectCardProps) {
  return (
    <Link
      to={href}
      className={`flex h-[450px] flex-col overflow-hidden transition duration-200 ease-in-out hover:-translate-y-1 retro-card ${className}`}
    >
      <div className="p-4">
        <h3 className="text-2xl">{title}</h3>
        <p>{description}</p>
      </div>
      <img
        {...image}
        alt={image.alt}
        loading="lazy"
        className="ml-5 min-h-0 flex-1 rounded-tl-md object-cover object-top-left shadow-md md:ml-10"
      />
    </Link>
  );
}

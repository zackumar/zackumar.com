import type { ComponentProps } from 'react';
import { Link, type MetaFunction, useParams } from 'react-router';
import ExternalSVG from '~/assets/ExternalSVG';
import GithubSVG from '~/assets/GithubSVG';
import Footer from '~/components/Footer';
import Header from '~/components/Header';
import { formatProjectDate, getProject } from '~/lib/projects';
import NotFound, { meta as notFoundMeta } from '~/routes/$';
import { pageMeta } from '~/utils/pageMeta';

export const meta: MetaFunction = (args) => {
  const project = getProject(args.params.slug);
  if (!project) return notFoundMeta(args);
  return pageMeta({
    title: `${project.title} | Zack Umar`,
    description: project.summary,
    path: `${project.href}/`,
    preview: project.cover
      ? {
          src: `/assets/images/previews/${project.slug}.jpg`,
          alt: `${project.title}. A write-up by Zack Umar.`,
        }
      : undefined,
  });
};

function ContentLink({ href = '', children, ...props }: ComponentProps<'a'>) {
  const external = /^https?:/.test(href)
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};
  return (
    <a {...props} href={href} {...external}>
      {children}
    </a>
  );
}

export default function ProjectWriteUp() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  return (
    <main className="container mx-auto flex min-h-screen max-w-5xl flex-col p-5 pb-16 text-black dark:text-white">
      <Header />
      <article className="mx-auto w-full max-w-3xl py-10">
        <header className="space-y-4 pb-8">
          <Link
            to="/projects"
            className="text-sm text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-100"
          >
            ← All projects
          </Link>
          <h1 className="text-rainbow w-fit pb-1 text-5xl font-medium">
            {project.title}
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-200">
            {project.summary}
          </p>
          <p className="text-gray-500 dark:text-gray-400">
            {project.draft && (
              <span className="mr-2 rounded bg-amber-200 px-1.5 py-0.5 text-xs font-semibold text-amber-900">
                DRAFT
              </span>
            )}
            {formatProjectDate(project.date)}
            {project.updated && (
              <> · Updated {formatProjectDate(project.updated)}</>
            )}
            {project.role && <> · {project.role}</>}
          </p>
          {project.links && (
            <div className="flex flex-wrap gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-pink-300 px-4 py-2 text-black retro-button dark:[--retro-shadow:#fff]"
                >
                  Visit it
                  <ExternalSVG className="h-4 w-4 fill-current" />
                </a>
              )}
              {project.links.code && (
                <a
                  href={project.links.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white px-4 py-2 text-black retro-button dark:[--retro-shadow:#fff]"
                >
                  <GithubSVG className="h-4 w-4 fill-current" />
                  Code
                </a>
              )}
            </div>
          )}
        </header>

        <div className="prose prose-zinc max-w-none dark:prose-invert prose-headings:font-medium prose-a:text-sky-700 dark:prose-a:text-sky-400 prose-pre:border prose-pre:border-gray-200 dark:prose-pre:border-zinc-700 prose-code:before:content-none prose-code:after:content-none">
          <project.Content components={{ a: ContentLink }} />
        </div>
      </article>
      <Footer className="mx-auto max-w-2xl space-y-4" />
    </main>
  );
}

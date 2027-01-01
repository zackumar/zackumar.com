import { Link, type MetaFunction } from 'react-router';
import Footer from '~/components/Footer';
import Header from '~/components/Header';
import { formatProjectDate, projects } from '~/lib/projects';
import { pageMeta } from '~/utils/pageMeta';

export const meta: MetaFunction = () =>
  pageMeta({
    title: 'Projects | Zack Umar',
    description: 'Write-ups of things Zack Umar has built.',
    path: '/projects/',
  });

export default function Projects() {
  return (
    <main className="container mx-auto flex min-h-screen max-w-5xl flex-col p-5 pb-16 text-black dark:text-white">
      <Header />
      <section className="mx-auto w-full max-w-3xl space-y-10 py-10">
        <header className="space-y-2">
          <h1 className="text-4xl font-medium">Projects</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Things I&apos;ve built, and what I learned building them.
          </p>
        </header>

        <ul className="space-y-6">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                to={project.href}
                className="group block bg-zinc-50 p-6 transition duration-200 ease-in-out hover:-translate-y-1 dark:bg-zinc-800 retro-card"
              >
                <div className="flex flex-col justify-between gap-x-4 sm:flex-row sm:items-baseline">
                  <h2 className="text-rainbow w-fit text-2xl font-bold">
                    {project.title}
                  </h2>
                  <p className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
                    {project.draft && (
                      <span className="mr-2 rounded bg-amber-200 px-1.5 py-0.5 text-xs font-semibold text-amber-900">
                        DRAFT
                      </span>
                    )}
                    {formatProjectDate(project.date)}
                  </p>
                </div>
                <p className="mt-2 text-gray-700 dark:text-gray-200">
                  {project.summary}
                </p>
                {project.tags && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-gray-400 px-2.5 py-0.5 text-sm text-gray-600 dark:border-zinc-500 dark:text-gray-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer className="mx-auto max-w-2xl space-y-4" />
    </main>
  );
}

import { Link, useLocation } from 'react-router';
import Footer from '~/components/Footer';
import Header from '~/components/Header';
import { WebFrame } from '~/components/WebFrame';
import { HOME_PATH } from '~/constants/navigation';

import type { MetaFunction } from 'react-router';

export const meta: MetaFunction = () => [
  { title: 'Page not found | Zack Umar' },
  { name: 'robots', content: 'noindex' },
];

// Catches every address that isn't a page. Cloudflare serves it from 404.html.
export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className="container mx-auto flex min-h-screen max-w-5xl flex-col p-5 pb-16">
      <Header />
      <div className="flex grow items-center justify-center py-10">
        <WebFrame title="404.html" className="w-full max-w-md">
          <div className="space-y-5 p-8">
            <h1 className="text-3xl font-medium">Page not found</h1>
            <p>
              There&apos;s nothing at{' '}
              <span className="break-all font-mono text-sm">{pathname}</span>.
              It may have moved, or the link might have a typo.
            </p>
            <Link
              className="block w-fit rounded-full bg-black px-5 py-2 text-white shadow-sm transition duration-100 ease-in-out hover:-translate-y-0.5 hover:scale-105"
              to={HOME_PATH}
            >
              Go home
            </Link>
          </div>
        </WebFrame>
      </div>
      <Footer className="mx-auto max-w-2xl space-y-4" />
    </main>
  );
}

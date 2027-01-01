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
        <WebFrame title="404.html" className="h-96 w-full max-w-2xl" canMaximize>
          {/* Styled like a browser's defaults, as if the page had no CSS. */}
          <div className="p-2 font-[Times,'Times_New_Roman',serif] text-base leading-tight">
            <h1 className="my-[0.67em] text-[2em] font-bold">Not Found</h1>
            <p className="my-[1em]">
              The requested URL <span className="break-all">{pathname}</span>{' '}
              was not found on this server.
            </p>
            <p className="my-[1em]">
              <Link
                className="text-[#0000ee] underline visited:text-[#551a8b] active:text-[#ff0000]"
                to={HOME_PATH}
              >
                Go home
              </Link>
            </p>
            <hr className="my-[0.5em] border-gray-400" />
            <address className="italic">zackumar.com</address>
          </div>
        </WebFrame>
      </div>
      <Footer className="mx-auto max-w-2xl space-y-4" />
    </main>
  );
}

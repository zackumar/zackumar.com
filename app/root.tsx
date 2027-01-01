import {
  type LinksFunction,
  type MetaFunction,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';

import stylesheet from '~/tailwind.css?url';
import { pageMeta } from '~/utils/pageMeta';

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: stylesheet },
  { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
];

export const meta: MetaFunction = () =>
  pageMeta({
    title: 'Zack Umar',
    description:
      "Hi, I'm Zackarya (Zack) Umar, software engineer and all around tech nerd.",
    path: '/',
  });

// Runs before first paint to avoid a theme flash. Keep in sync with Header.tsx.
const themeScript = `
  try {
    document.documentElement.classList.toggle('dark', localStorage.getItem('theme') !== 'light');
  } catch {}
`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script may remove `dark` from <html> before React hydrates.
    <html lang="en" className="dark h-full motion-safe:scroll-smooth" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml -- static string, no user input */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body className="h-full overflow-x-clip bg-white font-sans dark:bg-zinc-900">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

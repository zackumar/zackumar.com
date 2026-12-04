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

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: stylesheet },
];

export const meta: MetaFunction = () => {
  return [
    { title: 'Zack Umar' },
    {
      name: 'description',
      content:
        "Hi, I'm Zackarya (Zack) Umar, software engineer and all around tech nerd.",
    },
  ];
};

// Runs before first paint so the page never flashes the wrong theme. Keep in
// sync with the toggle in components/Header.tsx.
const themeScript = `
  try {
    const theme = localStorage.getItem('theme');
    const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch {}
`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script adds `dark` to <html> before React hydrates.
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml -- static string, no user input */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body className="h-full bg-white font-sans dark:bg-zinc-900">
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

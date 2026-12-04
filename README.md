# zackumar.com

My personal site. Built with [React Router](https://reactrouter.com) (framework mode) and [Tailwind CSS](https://tailwindcss.com), pre-rendered to static HTML and hosted on Cloudflare Pages.

## Development

Requires Node 22.22 or newer (see `.node-version`).

```sh
npm install
npm run dev
```

Other scripts:

- `npm run build`: pre-render every page into `build/client`
- `npm start`: serve the production build locally with Wrangler
- `npm run typecheck`: generate route types and run TypeScript
- `npm run lint`: run ESLint

## Project layout

- `app/routes.ts`: the list of pages
- `app/routes/`: one file per page
- `app/constants/`: site content, like work history (`work.ts`), resume sections (`resume.ts`) and links
- `app/tailwind.css`: Tailwind setup and the `text-rainbow` gradient utility
- `public/`: static files served as-is, including `files/resume.pdf` and `_redirects`

## Deploying

Cloudflare Pages builds the site from GitHub with `npm run build` and serves `build/client`. There's no server code; every page is static HTML.

To deploy from your machine instead:

```sh
npm run build
npm run deploy
```

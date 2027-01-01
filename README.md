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
- `app/content/projects/`: project write-ups, one MDX file each
- `scripts/previews.ts`: draws the write-ups' link preview pictures. Run `npm run previews` after changing a title or `cover`, then commit the result
- `functions/api/homelab.ts`: Cloudflare function that stores and serves the homelab numbers
- `homelab/`: script and systemd timer that send those numbers from the homelab
- `public/`: static files served as-is, including `files/resume.pdf`

## Deploying

Cloudflare Pages builds the site from GitHub with `npm run build` and serves `build/client`. Every page is static HTML; the only server code is `functions/`.

The homelab window needs a KV namespace bound as `HOMELAB` and a secret named `HOMELAB_TOKEN` in the Pages project settings. Without them it shows as offline.

To deploy from your machine instead:

```sh
npm run build
npm run deploy
```

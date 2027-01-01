// Draws the link preview picture for every write-up that has a `cover`.
// Needs a Mac with Chrome. Set CHROME_PATH if it's installed somewhere unusual.
import { execFileSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import { PROJECTS_DIR } from '../content.config.ts';

const CHROME =
  process.env.CHROME_PATH ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUTPUT_DIR = 'public/assets/images/previews';

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);

function card(title: string, cover: string) {
  const photo = pathToFileURL(resolve(`public${cover}`)).href;
  const fileName = basename(cover).replace(/\.\w+$/, '.jpg');
  const size = title.length > 40 ? 56 : 74;
  return `<!doctype html><meta charset="utf-8"><style>
* { box-sizing: border-box; margin: 0 }
body { width: 1200px; height: 630px; background: #18181b; font-family: system-ui, sans-serif; position: relative; overflow: hidden }
.window { position: absolute; top: 64px; height: 492px; border: 2px solid #000; border-radius: 12px; box-shadow: 10px 10px 0 #fda5d5; overflow: hidden }
.intro { left: 56px; width: 690px; padding: 56px; background: linear-gradient(to bottom right, #a2f4fd, #fef9c2, #fff) }
h1 { font-size: ${size}px; line-height: 1.08; font-weight: 600; letter-spacing: -2px; overflow-wrap: anywhere; text-wrap: balance }
p { font-size: 34px; color: #364153; margin-top: 24px }
.site { position: absolute; left: 56px; bottom: 52px; background: #fda5d5; border: 2px solid #000; border-radius: 10px; box-shadow: 6px 6px 0 #000; padding: 14px 26px; font-size: 30px; font-weight: 500 }
.photo { left: 796px; width: 340px; background: #fff; display: flex; flex-direction: column }
.bar { height: 44px; background: #e5e7eb; border-bottom: 2px solid #000; display: flex; align-items: center; gap: 6px; padding: 0 8px; font-size: 20px }
.bar span { flex: 1; overflow: hidden; white-space: nowrap }
svg { width: 28px; height: 28px; border: 2px solid #000; flex: none }
img { flex: 1; min-height: 0; width: 100%; object-fit: cover }
</style>
<div class="window intro"><h1>${escapeHtml(title)}</h1><p>A write-up by Zack Umar</p><div class="site">zackumar.com</div></div>
<div class="window photo"><div class="bar"><span>▒ ${escapeHtml(fileName)} ${'▒'.repeat(16)}</span>
<svg viewBox="0 0 16 16" fill="none" stroke="#000" stroke-width="2"><path d="M3 3h10v10H3zM3 5h10"/></svg>
<svg viewBox="0 0 16 16" stroke="#e7000b" stroke-width="2.4"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg></div>
<img src="${photo}"></div>`;
}

const tempDir = mkdtempSync(join(tmpdir(), 'previews-'));
mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  for (const file of readdirSync(PROJECTS_DIR)) {
    if (!file.endsWith('.mdx')) continue;
    const source = readFileSync(join(PROJECTS_DIR, file), 'utf8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const { title, cover } = parse(frontmatter) as {
      title: string;
      cover?: string;
    };
    if (!cover) continue;

    const slug = file.replace(/\.mdx$/, '');
    const page = join(tempDir, `${slug}.html`);
    const screenshot = join(tempDir, `${slug}.png`);
    const output = join(OUTPUT_DIR, `${slug}.jpg`);
    // Fails here, with the path, if the cover photo doesn't exist.
    readFileSync(`public${cover}`);
    writeFileSync(page, card(title, cover));
    execFileSync(
      CHROME,
      [
        '--headless=new',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--window-size=1200,630',
        `--user-data-dir=${join(tempDir, 'chrome')}`,
        `--screenshot=${screenshot}`,
        pathToFileURL(page).href,
      ],
      { stdio: 'ignore', timeout: 30_000 }
    );
    execFileSync(
      'sips',
      ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', screenshot, '--out', output],
      { stdio: 'ignore' }
    );
    console.log(output);
  }
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}

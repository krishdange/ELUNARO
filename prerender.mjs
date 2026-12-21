import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Use Vite for the server bundle as well so form settings match the browser build.
await build({ build: { ssr: 'src/render.jsx', outDir: 'node_modules/.vite-elunaro', emptyOutDir: true } });
const { renderPages } = await import('./node_modules/.vite-elunaro/render.js');
const shell = await readFile('dist/index.html', 'utf8');
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
for (const page of renderPages()) {
  const title = escape(page.title + ' | ELUNARO');
  const html = shell
    .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
    .replace(/((?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]*/g, (_, prefix) => prefix + escape(page.summary))
    .replace(/((?:property="og:title"|name="twitter:title") content=")[^"]*/g, (_, prefix) => prefix + title)
    .replace(/<meta property="og:image:alt"[^>]*>/, '')
    .replace(/<link rel="preload" as="image"[^>]*>/, page.path === '/' ? '$&' : '')
    .replaceAll('/images/hero-team.jpg', '/images/' + (page.image || 'hero-team') + '.jpg')
    .replace('property="og:type" content="website"', 'property="og:type" content="' + (page.guide ? 'article' : 'website') + '"')
    .replace(/<noscript>[\s\S]*?<\/noscript>/, '')
    .replace('<div id="root"></div>', () => '<div id="root" data-path="' + page.path + '">' + page.html + '</div>');
  await mkdir('dist' + page.path, { recursive: true });
  await writeFile('dist' + page.path + 'index.html', html);
}

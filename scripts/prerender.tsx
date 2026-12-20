import fs from 'fs';
import { register } from 'module';
import path from 'path';
import { renderToString } from 'react-dom/server';

const distDir = path.resolve(process.cwd(), 'dist');
register('./asset-loader.mjs', import.meta.url);

const { default: App } = await import('../src/App');

const distIndexPath = path.join(distDir, 'index.html');
if (!fs.existsSync(distIndexPath)) {
  throw new Error('dist/index.html not found. Run vite build before prerendering.');
}

const template = fs.readFileSync(distIndexPath, 'utf-8');
const renderedAppHtml = renderToString(<App />);

const output = template.replace('<div id="root"></div>', `<div id="root">${renderedAppHtml}</div>`);
if (output === template) {
  throw new Error('Could not locate <div id="root"></div> mount point in dist/index.html.');
}

fs.writeFileSync(distIndexPath, output, 'utf-8');
console.log(`Pre-rendered static HTML into dist/index.html (${renderedAppHtml.length} chars).`);

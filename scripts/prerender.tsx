import fs from 'fs';
import { registerHooks } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderToString } from 'react-dom/server';

const distDir = path.resolve(process.cwd(), 'dist');
const distAssetsDir = path.join(distDir, 'assets');
const distAssetFiles = fs.existsSync(distAssetsDir) ? fs.readdirSync(distAssetsDir) : [];

const MIME: Record<string, string> = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
};

registerHooks({
  load(url, context, nextLoad) {
    if (url.startsWith('file://')) {
      const filePath = fileURLToPath(url);
      const ext = path.extname(filePath).toLowerCase();
      if (ext in MIME) {
        const base = path.basename(filePath, ext);
        const hashed = distAssetFiles.find(
          (f) => f.startsWith(`${base}-`) && f.endsWith(ext)
        );
        let assetExport: string;
        if (hashed) {
          assetExport = `/assets/${hashed}`;
        } else {
          const buf = fs.readFileSync(filePath);
          assetExport = `data:${MIME[ext]};base64,${buf.toString('base64')}`;
        }
        return {
          format: 'module',
          shortCircuit: true,
          source: `export default ${JSON.stringify(assetExport)};`,
        };
      }
    }
    return nextLoad(url, context);
  },
});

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

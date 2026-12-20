import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MIME = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
};

export async function load(url, context, nextLoad) {
  if (!url.startsWith('file://')) {
    return nextLoad(url, context);
  }

  const filePath = fileURLToPath(url);
  const ext = path.extname(filePath).toLowerCase();
  if (!(ext in MIME)) {
    return nextLoad(url, context);
  }

  const base = path.basename(filePath, ext);
  const distAssetsDir = path.resolve(process.cwd(), 'dist', 'assets');
  const distAssetFiles = fs.existsSync(distAssetsDir)
    ? fs.readdirSync(distAssetsDir)
    : [];
  const hashed = distAssetFiles.find(
    (file) => file.startsWith(`${base}-`) && file.endsWith(ext),
  );
  const assetExport = hashed
    ? `/assets/${hashed}`
    : `data:${MIME[ext]};base64,${fs.readFileSync(filePath).toString('base64')}`;

  return {
    format: 'module',
    shortCircuit: true,
    source: `export default ${JSON.stringify(assetExport)};`,
  };
}

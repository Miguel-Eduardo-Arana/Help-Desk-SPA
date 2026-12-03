
import fs from 'node:fs';
import path from 'node:path';

const distPath = path.resolve('dist');
const publicPath = path.resolve('public');

if (!fs.existsSync(path.join(distPath, 'index.html'))) {
  throw new Error('Vite build output is missing dist/index.html.');
}

fs.cpSync(distPath, publicPath, { recursive: true, force: true });

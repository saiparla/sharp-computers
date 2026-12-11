import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { createContactMiddleware } from './contactApi.js';

dotenv.config();

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const distDir = resolve(__dirname, '../dist');
const contactMiddleware = createContactMiddleware();
const port = Number(process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

function serveStatic(req, res) {
  let path = req.url?.split('?')[0] || '/';
  if (path === '/') path = '/index.html';

  const filePath = resolve(distDir, `.${path}`);

  if (!filePath.startsWith(distDir)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  let target = filePath;
  if (!existsSync(target) || extname(target) === '') {
    target = resolve(distDir, 'index.html');
  }

  if (!existsSync(target)) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }

  const ext = extname(target);
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  res.end(readFileSync(target));
}

createServer((req, res) => {
  contactMiddleware(req, res, () => serveStatic(req, res));
}).listen(port, () => {
  console.log(`Sharp Computers server listening on http://localhost:${port}`);
});
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
};

// Serves public/images/* directly from disk in dev mode so newly added photos
// appear immediately on refresh without restarting Vite or triggering Windows
// fs.watch EBUSY file locks.
function livePublicImagesPlugin() {
  return {
    name: 'live-public-images',
    configureServer(server) {
      const publicImagesRoot = path.resolve(process.cwd(), 'public', 'images');
      server.middlewares.use('/images', (req, res, next) => {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
          return next();
        }
        const cleanUrl = decodeURIComponent(req.url.split('?')[0]);
        const targetPath = path.resolve(
          publicImagesRoot,
          cleanUrl.replace(/^\/+/, '')
        );
        if (!targetPath.startsWith(publicImagesRoot)) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }
        try {
          if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
            const ext = path.extname(targetPath).toLowerCase();
            res.setHeader(
              'Content-Type',
              MIME_TYPES[ext] || 'application/octet-stream'
            );
            res.setHeader('Cache-Control', 'no-cache');
            if (req.method === 'HEAD') {
              res.setHeader('Content-Length', fs.statSync(targetPath).size);
              res.end();
              return;
            }
            fs.createReadStream(targetPath).pipe(res);
            return;
          }
        } catch {
          // Fall through to 404
        }
        res.statusCode = 404;
        res.end('Not found');
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), livePublicImagesPlugin()],
  server: {
    watch: {
      ignored: ['**/public/images/**'],
      awaitWriteFinish: {
        stabilityThreshold: 200,
        pollInterval: 100,
      },
    },
  },
});

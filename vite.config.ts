import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const MIME_TYPES: Record<string, string> = {
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.ply': 'application/octet-stream',
  '.splat': 'application/octet-stream',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

function privateAssetsPlugin(enabled: boolean): Plugin {
  const privateRoot = path.resolve(import.meta.dirname, 'private-assets');

  return {
    name: 'biharverse-private-assets',
    configureServer(server) {
      if (!enabled) return;
      server.middlewares.use('/private-assets', (req, res, next) => {
        const reqUrl = (req.url ?? '/').split('?')[0];
        const decoded = decodeURIComponent(reqUrl).replace(/^\/+/, '');
        const resolved = path.resolve(privateRoot, decoded);

        if (!resolved.startsWith(privateRoot + path.sep) || !fs.existsSync(resolved)) {
          res.statusCode = 404;
          res.end('Private asset not found');
          return;
        }
        const stat = fs.statSync(resolved);
        if (!stat.isFile()) {
          next();
          return;
        }
        const ext = path.extname(resolved).toLowerCase();
        res.setHeader('Content-Type', MIME_TYPES[ext] ?? 'application/octet-stream');
        res.setHeader('Content-Length', String(stat.size));
        res.setHeader('Cache-Control', 'no-store');
        fs.createReadStream(resolved).pipe(res);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const privateAssetsEnabled =
    command === 'serve' && process.env.BIHARVERSE_PRIVATE_ASSETS === 'true';

  return {
    plugins: [react(), tailwindcss(), privateAssetsPlugin(privateAssetsEnabled)],
    define: {
      'import.meta.env.VITE_PRIVATE_ASSETS_ENABLED': JSON.stringify(privateAssetsEnabled),
    },
    server: privateAssetsEnabled ? { host: '127.0.0.1' } : undefined,
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('asset-manifest.json')) {
              return 'asset-manifest';
            }
            if (id.includes('node_modules')) {
              if (
                id.includes('react-router') ||
                id.includes('react-dom') ||
                id.includes('/react/')
              ) {
                return 'react-vendor';
              }
              if (id.includes('gsap') || id.includes('lenis')) {
                return 'animation-vendor';
              }
              if (id.includes('i18next')) {
                return 'i18n-vendor';
              }
              if (id.includes('maplibre-gl') || id.includes('@turf')) {
                return 'map-vendor';
              }
              if (id.includes('three')) {
                return 'three-vendor';
              }
              if (id.includes('playcanvas')) {
                return 'splat-vendor';
              }
            }
            return undefined;
          },
        },
      },
    },
  };
});

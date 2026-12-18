import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function availableImagesPlugin() {
  const virtualModuleId = 'virtual:available-images';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;
  const imageNames = ['logo', 'ev', 'solar', 'battery'];

  return {
    name: 'available-images',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
      return undefined;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const availability = {};
        for (const name of imageNames) {
          const filePath = path.resolve(process.cwd(), 'public', 'images', `${name}.webp`);
          availability[name] = fs.existsSync(filePath);
        }
        return `export default ${JSON.stringify(availability)};`;
      }
      return undefined;
    },
    configureServer(server) {
      const imagesDir = path.resolve(process.cwd(), 'public', 'images');
      server.watcher.add(imagesDir);
      const reloadVirtual = (filePath) => {
        if (filePath.startsWith(imagesDir) && filePath.endsWith('.webp')) {
          const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
        }
      };
      server.watcher.on('add', reloadVirtual);
      server.watcher.on('unlink', reloadVirtual);
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), availableImagesPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks: (id) => {
                if (id.includes('node_modules/motion')) {
                  return 'motion';
                }
                if (id.includes('node_modules/lucide-react')) {
                  return 'icons';
                }
                if (id.includes('node_modules/react')) {
                  return 'vendor';
                }
                return undefined;
              },
            },
          },
        }),
  },
  ssr: {
    noExternal: ['motion', 'lucide-react'],
  },
}));

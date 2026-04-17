import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    host: 'localhost',
  },
  plugins: [
    {
      name: 'handlebars-raw',
      resolveId(id) {
        if (id.endsWith('.hbs?raw')) {
          return id;
        }
      },
      async load(id) {
        if (id.endsWith('.hbs?raw')) {
          const filePath = id.replace('?raw', '');
          const absolutePath = resolve(process.cwd(), filePath);
          try {
            const content = fs.readFileSync(absolutePath, 'utf-8');
            return `export default ${JSON.stringify(content)};`;
          } catch (e) {
            console.error(`Failed to load template ${absolutePath}:`, e);
            throw e;
          }
        }
      }
    }
  ]
});
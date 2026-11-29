import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';

/**
 * Inlines CSS, JS, and favicon into a single self-contained HTML file
 * and writes a copy to ../portfolio.html so it works offline via file://.
 */
function singleFilePlugin() {
  return {
    name: 'single-file-html',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset') return;

      let html = String(htmlAsset.source);
      const cssParts = [];
      const jsParts = [];

      for (const [fileName, item] of Object.entries(bundle)) {
        if (item.type === 'asset' && fileName.endsWith('.css')) {
          cssParts.push(String(item.source));
          delete bundle[fileName];
        } else if (item.type === 'chunk' && fileName.endsWith('.js')) {
          jsParts.push(item.code);
          delete bundle[fileName];
        }
      }

      // Inline favicon.svg if present
      const faviconPath = path.resolve(__dirname, 'public/favicon.svg');
      if (fs.existsSync(faviconPath)) {
        const faviconB64 = fs.readFileSync(faviconPath).toString('base64');
        html = html.replace(
          'href="/favicon.svg"',
          () => `href="data:image/svg+xml;base64,${faviconB64}"`
        );
      }

      // Strip external asset tags emitted by Vite (keep external links like Google Fonts)
      html = html.replace(/<link[^>]*href="(?:\.?\/)?assets\/[^"]*"[^>]*>\s*/gi, '');
      html = html.replace(/<script[^>]*src="(?:\.?\/)?assets\/[^"]*"[^>]*><\/script>\s*/gi, '');

      if (cssParts.length > 0) {
        const inlineCss = cssParts.join('\n');
        html = html.replace('</head>', () => `<style>\n${inlineCss}\n</style>\n</head>`);
      }

      if (jsParts.length > 0) {
        const safeJs = jsParts.join('\n').replace(/<\/script/gi, '<\\/script');
        html = html.replace('</body>', () => `<script>\n${safeJs}\n</script>\n</body>`);
      }

      htmlAsset.source = html;
    },
    closeBundle() {
      const distHtml = path.resolve(__dirname, 'dist/index.html');
      const rootHtml = path.resolve(__dirname, '../portfolio.html');
      if (fs.existsSync(distHtml)) {
        fs.copyFileSync(distHtml, rootHtml);
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), singleFilePlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    copyPublicDir: false,
    cssCodeSplit: false,
    assetsInlineLimit: 1024 * 1024,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});

import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'local-file-compatible-script',
      apply: 'build',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(
            '<script src="./app.js" defer></script>',
            '<script type="module" src="./app.js"></script>',
          );
        },
      },
    },
  ],
});

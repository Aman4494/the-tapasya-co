import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Several files in this project (App.js, pages/*.js, contexts/*.js,
  // hooks/*.js) use the .js extension but contain JSX. By default Vite's
  // esbuild step only parses JSX in .jsx/.tsx files, AND setting esbuild.include
  // replaces that default matching entirely — so this regex must explicitly
  // cover BOTH .jsx files (main.jsx, components/**) and .js files that
  // contain JSX (App.js, pages/**, contexts/**), or the ones left out will
  // fail to parse.
  esbuild: {
    loader: 'jsx',
    include: /src[\\/].*\.jsx?$/,
    exclude: [],
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
  },
});

import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      // 再帰関数の代わりに1行で全HTMLを取得
      input: fs.globSync('**/*.html', { cwd: 'src' }).map((file) => resolve('src', file)),
    },
  },
});

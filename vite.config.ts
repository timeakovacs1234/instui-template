import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' makes every asset link relative, so the build works under any GitHub Pages path
// (https://<user>.github.io/<any-repo-name>/). Pages are reached with hash routes (#/...), so no
// server rewrite is needed.
export default defineConfig({
  base: './',
  plugins: [react()],
})

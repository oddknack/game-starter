import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  server: { host: 'localhost', fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/*.task.json'] } },
})

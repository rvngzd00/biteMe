import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const local = {
  host: '127.0.0.1',
  strictPort: true,
  headers: { 'X-Robots-Tag': 'noindex, nofollow, noarchive' },
}
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5197,
    ...local,
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/BITE_ME_Development_Pack/**', '**/reports/**'] },
  },
  preview: local,
})

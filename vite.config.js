import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { vitePluginContactSsr } from './plugins/vite-plugin-contact-ssr.js'

export default defineConfig({
  plugins: [react(), vitePluginContactSsr()],
})

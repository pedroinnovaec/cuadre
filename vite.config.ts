/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => ({
  base: './',
  build: mode === 'artifact' ? { outDir: 'dist-artifact', rollupOptions: { output: { manualChunks(id: string) { if (id.includes('node_modules/react-dom')) return 'react-dom'; if (id.includes('node_modules/react-router') || id.includes('node_modules/@remix-run') || id.includes('node_modules/cookie') || id.includes('node_modules/set-cookie')) return 'router'; if (id.includes('node_modules')) return 'vendor'; if (id.includes('/src/visual/')) return 'visual'; } } } } : undefined,
  plugins: [
    react(),
    mode !== 'artifact' && VitePWA({
      registerType: 'autoUpdate',
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2,webmanifest}'] },
      includeAssets: ['icono.svg', 'logo-horizontal.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Cuadre',
        short_name: 'Cuadre',
        description: 'Mate financiera para emprendedores. Tus números, claros.',
        lang: 'es',
        theme_color: '#003B87',
        background_color: '#F5F8FD',
        display: 'standalone',
        id: 'cuadre',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icono.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
    }),
  ],
  test: { include: ['src/**/*.test.ts'] },
}))

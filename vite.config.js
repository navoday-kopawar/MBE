import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/MBE/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['assets/mbe-symbol.jpeg', 'assets/mbe-logo.jpeg', 'assets/apple-touch-icon.png', 'assets/favicon-32x32.png', 'assets/favicon-16x16.png', 'favicon.ico', 'robots.txt'],
      manifest: {
        name: 'MBE Employee Management System',
        short_name: 'MBE EMS',
        description: 'MAA BAMLESHWARI ENTERPRISES - Workforce Attendance, Location Allocation & Daily Register PWA',
        theme_color: '#002671',
        background_color: '#F4F7FC',
        display: 'standalone',
        orientation: 'any',
        scope: '/MBE/',
        start_url: '/MBE/',
        icons: [
          {
            src: 'assets/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: 'assets/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,svg}'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'mbe-images-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
              },
            },
          },
        ],
      }
    })
  ],
  server: {
    port: 5173,
    host: true
  }
})


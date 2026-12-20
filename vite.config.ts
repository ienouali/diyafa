import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {VitePWA} from 'vite-plugin-pwa';

// GitHub Pages serves the site under /repository-name/.
const base = `${process.env.BASE_PATH ?? ''}/`;

export default defineConfig({
    base,
    server: {port: 4101},
    preview: {port: 4101},
    plugins: [
        react(),
        tailwindcss(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icon.svg', 'apple-touch-icon.png'],
            manifest: {
                name: 'Diyafa, menu du restaurant (démo)',
                short_name: 'Diyafa',
                description: 'Le menu, la commande à table et le suivi en direct.',
                lang: 'fr',
                start_url: `${base}menu`,
                display: 'standalone',
                background_color: '#f1f4ef',
                theme_color: '#374b3e',
                icons: [
                    {src: 'icon-192.png', sizes: '192x192', type: 'image/png'},
                    {src: 'icon-512.png', sizes: '512x512', type: 'image/png'},
                    {src: 'icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
                ],
            },
            workbox: {globPatterns: ['**/*.{js,css,html,svg,png,woff2}']},
        }),
    ],
});

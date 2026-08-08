import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // Plugin baru Tailwind v4

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'], // Arahkan ke .jsx
            refresh: true,
        }),
        react(),
        tailwindcss(), // Aktifkan Tailwind di Vite
    ],
});
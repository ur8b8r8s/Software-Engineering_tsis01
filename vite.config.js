import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    base: './',
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                education: resolve(__dirname, 'education.html'),
                skills: resolve(__dirname, 'skills.html'),
                projects: resolve(__dirname, 'projects.html'),
                achievements: resolve(__dirname, 'achievements.html'),
                creative: resolve(__dirname, 'creative.html'),
                plans: resolve(__dirname, 'plans.html')
            }
        }
    }
});
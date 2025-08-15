import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isDev = command === 'serve';
  
  return {
    plugins: [react()],
    server: {
      proxy: isDev ? {
        '/login': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/register': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/generate_questions': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/test': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/profile': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/api/update_rating': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/api/update_profile': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/api/submit_feedback': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/api/test_auth': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/refresh': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/api/update_user_stats': { target: 'http://127.0.0.1:5000', changeOrigin: true, secure: false },
        '/api/generate_questions': {target: 'http://localhost:5000',changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/generate_questions/, '/generate_questions')
        },
        '/api': { target: 'http://localhost:5000' , changeOrigin: true, secure: false }
      } : {}
    },
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    css: {
      postcss: './postcss.config.cjs',
    },
    build: {
      outDir: 'dist',
      sourcemap: true
    }
  }
})

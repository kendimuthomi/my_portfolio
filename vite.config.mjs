import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    server: { strictPort:true, proxy: { '^/api(?:/|\\?|$)': 'http://127.0.0.1:' + (env.PORT || 3001) } },
    build: { rollupOptions: { output: { manualChunks: { react: ['react', 'react-dom', 'react-router-dom'] } } } }
  };
});

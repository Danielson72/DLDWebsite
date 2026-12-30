import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  // Netlify sets CONTEXT to "production" for the live site and to something
  // else ("deploy-preview", "branch-deploy") everywhere else.
  const { CONTEXT } = loadEnv(mode, '.', 'CONTEXT');
  const isPreview = Boolean(CONTEXT) && CONTEXT !== 'production';

  return {
    root: '.',
    plugins: [react()],
    define: {
      __SHOW_SAMPLE_STUDIES__: JSON.stringify(command === 'serve' || isPreview),
    },
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
  };
});

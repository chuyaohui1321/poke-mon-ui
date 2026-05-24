import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  const isLibraryMode = mode === 'library';

  const config = {
    plugins: [
      react(),
      tsconfigPaths(),
      isLibraryMode && dts({
        insertTypesEntry: true,
        outDir: 'dist',
        include: ['src/components/**', 'src/hooks/**', 'src/lib/**', 'src/types/**']
      })
    ].filter(Boolean),
    server: {
      port: 5174,
      open: true
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      }
    }
  };

  if (isLibraryMode) {
    return {
      ...config,
      build: {
        lib: {
          entry: resolve(__dirname, 'src/components/index.ts'),
          name: 'PokeMonUI',
          formats: ['es', 'umd'],
          fileName: (format) => `poke-mon-ui.${format}.js`
        },
        rollupOptions: {
          external: ['react', 'react-dom', 'date-fns'],
          output: {
            globals: {
              react: 'React',
              'react-dom': 'ReactDOM',
              'date-fns': 'dateFns'
            }
          }
        }
      }
    };
  }

  return config;
});

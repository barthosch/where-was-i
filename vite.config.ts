/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable import/no-extraneous-dependencies */
/// <reference types="vitest" />
/// <reference types="vite/client" />

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { createHtmlPlugin } from 'vite-plugin-html';


// https://vitejs.dev/config/
// @ts-ignore
export default defineConfig(({ command, mode }) => {
  console.log('vite config: ', { command, mode });

  const config = {
    define: {
      global: 'window',
      'import.meta.env.VITE_BUILD_DATE': (new Date().toLocaleDateString()),
    },
    plugins: [
      svgr(),
      react(),
      createHtmlPlugin({
        inject: {
          data: {
            injectDevTools:
              mode !== 'development'
                ? ''
                : `<script src="http://localhost:8097"></script>`,
          },
        },
      }),
    ],
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/setupTests.ts'],
    },
    server: {
      https: false,
      // port: 9000,
    },
    esBuild:
      mode === 'production'
        ? {
          drop: ['console', 'debugger'],
        }
        : {},
    build: {
      cssCodeSplit: true,
      sourcemap: mode === 'development',
      brotliSize: false,
    },
  };

  return config;
});

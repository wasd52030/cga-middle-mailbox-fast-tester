import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import monkey from 'vite-plugin-monkey';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    svelte(),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        version: '0.1.14.514',
        icon: 'https://www.cga.gov.tw/GipOpen/wSite/images/favicon.png',
        namespace: 'sobel.haiyaa.dev',
        match: [
          'https://www.cga.gov.tw/GipOpen/wSite/ct?xItem=16752&ctNode=2104&mp=9993',
          'https://www.cga.gov.tw/GipOpen/wSite/ct?xItem=17054&ctNode=9441&mp=9993A '
        ],
      },
    }),
  ],
  build:{
    minify: false,
  }
});

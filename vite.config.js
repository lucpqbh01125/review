import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { NodePackageImporter } from 'sass-embedded'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig((config) => {
  const env = loadEnv(config.mode, process.cwd(), '')
  const isServe = config.command === 'serve'

  return {
    base: env.VITE_BASE_URL || '/',
    esbuild: isServe ? {} : { drop: ['console'] },
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          importers: [new NodePackageImporter()],
          additionalData: `@use "@/assets/scss/base/_variables.scss" as *; @use "@/assets/scss/base/_mixin.scss" as *;`
        }
      }
    },
    build: {
      reportCompressedSize: false
    }
  }
})

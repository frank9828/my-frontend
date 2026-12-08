import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// Docker / 本地默认挂在 /；GitHub Pages 需要 /仓库名/
// 可用 BASE_PATH 显式覆盖，例如 BASE_PATH=/ 或 BASE_PATH=/my-frontend/
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'my-frontend'
const base =
  process.env.BASE_PATH ||
  (process.env.GITHUB_PAGES === 'true' ? `/${repoName}/` : '/')

// https://vite.dev/config/
export default defineConfig({
  base,
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [vue()],
})

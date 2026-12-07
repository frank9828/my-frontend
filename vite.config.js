import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// 获取仓库名（例如你的仓库叫 my-frontend）
// 在 GitHub Actions 中，会自动注入 GITHUB_REPOSITORY (格式: username/repo-name)
const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : '';

// https://vite.dev/config/
export default defineConfig({
  // 如果在 GitHub Actions 环境中，base 为 /仓库名/；否则为 /
  base: process.env.GITHUB_ACTIONS ? `/${repoName}/` : '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [vue()],
})

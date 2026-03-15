## Personal Site · Nuxt 3 Portfolio

一个基于 **Nuxt 3 + Vue 3 + TypeScript + Tailwind CSS + Pinia** 搭建的个人网站，用于展示个人品牌、项目作品、简历与博客内容，并预留后续扩展空间（博客详情、API、数据库、AI Demo 等）。

### 技术栈

- **Framework**: Nuxt 3
- **Language**: TypeScript
- **UI**: Vue 3 Composition API + `<script setup>`
- **Styling**: Tailwind CSS
- **State Management**: Pinia
- **Icons**: 预留 Lucide（如需可引入 `lucide-vue-next`）

### 目录结构概览

- `app.vue`：应用入口
- `nuxt.config.ts`：Nuxt 配置（SSR、Tailwind、Pinia、SEO 等）
- `assets/css/main.css`：Tailwind 入口与全局样式
- `layouts/default.vue`：默认布局，包含头部与底部
- `components/`：布局组件、公用组件、首页模块、项目卡片、博客卡片等
- `pages/`：基于文件路由的页面：
  - `/` 首页
  - `/about` 关于我
  - `/projects` 项目
  - `/resume` 简历
  - `/blog` 博客列表
  - `/contact` 联系方式与联系表单 UI
- `data/`：本地 mock 数据（个人信息、项目列表、博客文章）
- `types/`：TypeScript 类型定义
- `stores/site.ts`：Pinia Store，集中管理 profile、projects、blogPosts
- `composables/useSiteMeta.ts`：封装 SEO / Meta 设置
- `server/api/health.get.ts`：简单健康检查接口 `/api/health`
- `public/`：静态资源（`favicon`、头像占位图、`resume.pdf`）

---

## 本地运行

### 1. 安装依赖

在 `personal-site` 目录下执行：

```bash
npm install
```

### 2. 启动开发环境

```bash
npm run dev
```

默认会在类似 `http://localhost:3000` 启动开发服务器。

### 3. 构建与预览

构建生产版本：

```bash
npm run build
```

本地预览构建结果：

```bash
npm run preview
```

---

## 页面说明

- **首页 `/`**：Hero 区、核心能力、精选项目、个人简介预览。
- **关于我 `/about`**：自我介绍、教育背景、技术栈、能力标签、个人优势、未来方向。
- **项目页 `/projects`**：项目列表、静态标签示例、项目卡片（名称 / 简介 / 技术栈 / 职责 / 亮点 / 外部链接）。
- **简历页 `/resume`**：个人摘要、教育经历、工作/实习经历、技能清单、项目亮点，提供 `/resume.pdf` 下载按钮。
- **博客页 `/blog`**：静态文章列表（标题 / 日期 / 摘要 / 标签），使用 mock 数据。
- **联系页 `/contact`**：联系方式展示（Email / GitHub / LinkedIn）+ 联系表单 UI（含基础前端校验，仅示例，不发送）。

---

## 阿里云 ECS 部署指引（简版）

目标环境：

- Ubuntu 22.04
- Node.js LTS
- Nginx
- 可选：PM2（用于托管 Node 进程）

### 1. 安装 Node.js

在 ECS 上（SSH 登录后）执行：

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v
npm -v
```

### 2. 上传项目代码

通过 `git clone` 或 `scp` 将本项目上传到服务器，例如：

```bash
git clone <your-repo-url>.git personal-site
cd personal-site
```

或者本地打包压缩后上传并解压。

### 3. 安装依赖并构建

```bash
cd personal-site
npm install
npm run build
```

### 4. 启动生产服务

使用 Nuxt 自带 preview（仅测试）：

```bash
npm run preview
```

正式环境推荐使用 `node .output/server/index.mjs` 或 PM2 托管，例如：

```bash
npx pm2 start .output/server/index.mjs --name personal-site --interpreter node
```

确保监听在某一端口（例如 `3000`）。

### 5. 安装 Nginx 并配置反向代理

安装：

```bash
sudo apt-get update
sudo apt-get install -y nginx
```

在 `/etc/nginx/sites-available/personal-site.conf` 中添加配置（示例）：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用站点并重载 Nginx：

```bash
sudo ln -s /etc/nginx/sites-available/personal-site.conf /etc/nginx/sites-enabled/personal-site.conf
sudo nginx -t
sudo systemctl reload nginx
```

### 6. 域名解析与 HTTPS

1. 在域名服务商控制台中，将域名 A 记录指向 ECS 公网 IP。
2. 可以使用 Let’s Encrypt（如 `certbot`）为 Nginx 配置 HTTPS。

---

## 后续可扩展方向

- 接入真实博客系统（例如基于 Markdown 文件或数据库的文章存储）。
- 为联系表单接入后端 API，实现邮件发送或存入数据库。
- 新增 `/lab` 页面，用于展示实验性 Demo 和小工具。
- 接入简单的用户行为统计或业务指标看板。
- 使用暗黑模式、过滤器、分页等提升整体使用体验。


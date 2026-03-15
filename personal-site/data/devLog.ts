import type { DevLogEntry } from '~/types/devLog'

export const devLogs: DevLogEntry[] = [
  {
    id: '2026-03-15-vibe-setup',
    date: '2026-03-15',
    title: 'Vibe Coding · 个人站点初始搭建与首页优化',
    summary:
      '从本地环境打通到可运行的 Nuxt 3 个人站点雏形，完成首页整体设计、开发日志页面以及一套可复用的内容/日志模板，为后续长期迭代打下基础。',
    tags: ['环境搭建', '首页设计', '开发日志', '内容模板'],
    blocks: [
      {
        id: 'env-npm-powershell',
        timeLabel: '环境准备',
        title: '本地运行链路打通',
        description:
          '在 Windows 环境下安装 Node.js / npm，修复 PowerShell 执行策略导致的 npm.ps1 无法执行问题，确保可以在 Cursor 终端中顺畅完成依赖安装与 npm run dev 启动。',
        files: []
      },
      {
        id: 'nuxt-scaffold',
        timeLabel: '工程搭建',
        title: '按规范落地 Nuxt 3 项目骨架',
        description:
          '依据预先编写的 build spec 手工搭建 Nuxt 3 + TypeScript + Tailwind + Pinia 工程，完成基础路由结构、布局组件和 mock 数据接入，使项目具备 npm install / npm run dev / npm run build 的完整流程。',
        files: []
      },
      {
        id: 'fix-vue-tsc-errors',
        timeLabel: '调试',
        title: '类型检查与配置问题排查',
        description:
          '在开发过程中处理 useSiteMeta 缺失、全局类型未找到以及 vue-tsc 报错等问题，通过补全 composable、调整 Nuxt TypeScript 配置，保证开发服务器稳定且输出对调试友好。',
        files: []
      },
      {
        id: 'home-hero-and-sections',
        timeLabel: '首页体验',
        title: '首页整体设计与交互统一',
        description:
          '围绕 Hero、核心能力、精选项目与个人简介模块多次迭代布局与配色，从深色 Hero 过渡到与整体风格自洽的浅色卡片，同时统一卡片的圆角、阴影与 hover 交互，保证首页在不同分辨率下都保持清晰、舒适的节奏。',
        files: []
      },
      {
        id: 'devlog-page',
        timeLabel: '页面扩展',
        title: '“开发日志”时间线与块状单元',
        description:
          '新增 /log 页面与 DevLogEntry / DevLogBlock / DevLogFile 数据模型，用时间线 + 块状单元的形式记录演进过程，并在每个块中预留文件下载入口，为后续接入后台文件上传与版本归档提供统一载体。',
        files: []
      },
      {
        id: 'content-collection-plan',
        timeLabel: '内容规划',
        title: '内容与日志的可复用模板',
        description:
          '从全站数据结构抽象出一份用于收集真实内容的 Markdown 问卷与开发日志结构，后续可以在其他模型中用问答方式填充个人信息、项目与博客数据，并通过统一模板沉淀每次迭代的要点。',
        files: [
          {
            name: 'site-content-questionnaire.md',
            description: '用于收集站点真实内容的问卷模板，可在任意模型中逐条提问并记录答案。',
            url: '/logs/site-content-questionnaire.md'
          },
          {
            name: 'devlog-entry-template.md',
            description: '单条开发日志的结构化记录模板，用于长期沉淀迭代要点与附件链接。',
            url: '/logs/devlog-entry-template.md'
          }
        ]
      }
    ]
  }
]


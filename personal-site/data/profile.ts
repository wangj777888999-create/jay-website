import type { Profile } from '~/types/profile'

export const profile: Profile = {
  name: 'Your Name',
  title: '前端 · Python · 数据分析复合型开发者',
  intro:
    '具备前端开发、Python 与数据分析能力，关注产品体验、业务分析与技术落地，喜欢用技术解决真实问题。',
  location: '中国 · 在线协作',
  email: 'your-email@example.com',
  github: 'https://github.com/your-github',
  linkedin: 'https://www.linkedin.com/in/your-linkedin',
  skills: [
    'Vue 3 / Nuxt 3',
    'TypeScript',
    'Tailwind CSS',
    'Node.js 基础',
    'Python 数据处理',
    'Pandas / Jupyter',
    'MySQL / PostgreSQL 基础',
    '产品与业务分析'
  ],
  education: [
    {
      school: '某某大学',
      degree: '计算机相关专业 · 本科',
      period: '2018 - 2022'
    }
  ],
  experience: [
    {
      company: '某互联网公司 / 实习',
      title: '前端开发实习生',
      period: '2023.06 - 2023.12',
      description:
        '参与内部管理后台的前端开发与优化，协助实现若干数据看板与业务模块，积累了 Vue 3 与组件化实践经验。'
    }
  ],
  strengths: [
    '能够在前端、Python 与数据分析之间打通，搭建端到端的 Demo',
    '对产品体验和业务逻辑敏感，愿意深入理解需求而不是仅仅完成需求',
    '持续关注前端工程化与最佳实践，注重代码可读性和可维护性',
    '乐于学习新技术，并将其应用到实际项目中'
  ]
}


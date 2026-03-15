import type { BlogPost } from '~/types/blog'

export const blogPosts: BlogPost[] = [
  {
    id: 'nuxt3-learning-notes',
    title: '从 Vue 2 到 Nuxt 3：个人学习与项目实践记录',
    date: '2025-11-15',
    summary:
      '记录从 Vue 2 逐步迁移到 Vue 3 / Nuxt 3 的学习路径，包括 Composition API 心智转变与项目落地经验。',
    tags: ['Nuxt 3', 'Vue 3', 'TypeScript']
  },
  {
    id: 'python-data-workflow',
    title: '用 Python 搭建一套简单的数据分析工作流',
    date: '2025-09-02',
    summary:
      '介绍如何用 Python、Pandas 和可视化工具快速完成一个端到端的数据分析小项目。',
    tags: ['Python', 'Data Analysis']
  },
  {
    id: 'product-thinking',
    title: '开发者视角下的产品思维：从需求到落地',
    date: '2025-06-21',
    summary:
      '结合实际项目，聊聊如何在写代码之前先想清楚问题、目标和衡量指标，让技术方案更贴近业务。',
    tags: ['Product', 'Thinking']
  },
  {
    id: 'game-industry-notes',
    title: '游戏行业观察：玩法、数值与商业化的一些思考',
    date: '2025-03-10',
    summary:
      '基于公开信息与体验，整理对几款典型游戏在玩法设计与商业化模式上的观察与思考。',
    tags: ['Game', 'Industry']
  }
]


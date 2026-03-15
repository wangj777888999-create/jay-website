import type { ProjectItem } from '~/types/project'

export const projects: ProjectItem[] = [
  {
    id: 'personal-site',
    title: '个人网站与作品集',
    summary: '基于 Nuxt 3 + TypeScript + Tailwind 的个人品牌网站，用于展示项目与能力。',
    description:
      '从零搭建完整的 Nuxt 3 项目，包括页面结构、组件体系、mock 数据、SEO 与基础部署方案。重点在于信息结构设计与代码的可维护性。',
    techStack: ['Nuxt 3', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Pinia'],
    role: '独立设计与开发',
    highlights: [
      '基于 Composition API 与 `<script setup>` 的现代前端栈',
      '清晰的页面与组件划分，便于后续扩展博客与 API',
      '附带阿里云 ECS + Nginx 的部署方案说明'
    ],
    githubUrl: 'https://github.com/your-github/personal-site',
    demoUrl: '',
    featured: true,
    cover: '/avatar-placeholder.png'
  },
  {
    id: 'data-dashboard',
    title: '数据分析可视化仪表盘',
    summary: '使用 Python 与前端可视化库构建的数据指标看板 Demo。',
    description:
      '从原始业务数据出发，进行清洗、聚合与指标设计，并通过前端仪表盘呈现核心业务指标与趋势，帮助快速理解业务健康度。',
    techStack: ['Python', 'Pandas', 'FastAPI', 'Vue 3', 'ECharts'],
    role: '数据分析 & 前端实现',
    highlights: [
      '梳理核心业务指标与数据口径，确保统计结果可解释',
      '设计多个数据视图，包括趋势、分布与漏斗图',
      '通过简单 API 接口为前端提供结构化数据'
    ],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    cover: ''
  },
  {
    id: 'python-automation',
    title: 'Python 自动化脚本集合',
    summary: '一组用于日常工作的小型自动化脚本，用于数据处理与批量操作。',
    description:
      '围绕日常使用场景（如日志分析、CSV 处理、批量重命名等）编写的 Python 工具脚本，提升重复任务的效率，配合简单 CLI 界面便于复用。',
    techStack: ['Python', 'Click', 'Pandas'],
    role: '独立开发',
    highlights: [
      '封装重复性操作，减少手动操作带来的出错率',
      '通过命令行参数设计，使脚本更易复用与分享',
      '配合文档说明，降低使用门槛'
    ],
    githubUrl: '',
    demoUrl: '',
    featured: false,
    cover: ''
  },
  {
    id: 'game-research',
    title: '游戏产品分析与研究',
    summary: '针对某款热门游戏的产品结构与商业化分析，形成结构化报告。',
    description:
      '从产品定位、核心玩法、数值体系、留存机制与商业化设计等多个维度，对目标游戏进行拆解，并结合数据与行业信息提出改进思路。',
    techStack: ['Desk Research', 'Excel', '可视化工具'],
    role: '产品与数据分析',
    highlights: [
      '梳理产品架构图，帮助快速理解整体系统',
      '结合公开数据与用户反馈分析留存与付费策略',
      '形成结构化文档，便于后续迭代与分享'
    ],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    cover: ''
  }
]


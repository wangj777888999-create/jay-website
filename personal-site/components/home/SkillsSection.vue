<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'

const skills = [
  {
    title: '前端开发',
    description: '熟悉 Vue 3 / Nuxt 3 技术栈，关注组件化、可维护性与用户体验。',
    items: ['Vue 3 / Nuxt 3', 'TypeScript', 'Tailwind CSS', '前端工程化基础']
  },
  {
    title: 'Python 与数据处理',
    description: '能够用 Python 搭建从数据处理到简单可视化的完整小项目。',
    items: ['Python 基础', 'Pandas', '数据清洗与分析', '脚本与自动化']
  },
  {
    title: '数据库与后端基础',
    description: '掌握常见关系型数据库基础概念，能完成简单的 API 服务搭建。',
    items: ['MySQL / PostgreSQL 基础', 'SQL 查询与建模', '简单 REST API 设计']
  },
  {
    title: '产品与业务分析',
    description: '从用户与业务角度理解需求，关注数据指标与产品迭代。',
    items: ['需求拆解', '数据驱动决策', '产品结构分析', '游戏与互联网行业观察']
  }
]
</script>

<template>
  <section
    class="mb-10 md:mb-14 rounded-3xl border border-border bg-surface px-5 sm:px-7 md:px-8 py-6 md:py-7 shadow-card"
  >
    <SectionTitle title="核心能力" subtitle="前端 · Python · 数据 · 产品视角的交叉能力" />

    <div class="grid gap-4 md:grid-cols-2">
      <article
        v-for="(skill, index) in skills"
        :key="skill.title"
        class="group relative overflow-hidden rounded-2xl border border-border bg-surface/90 p-5 flex flex-col gap-3 shadow-card transition-transform transition-shadow hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70"
        :class="index === 0 ? 'bg-gradient-to-br from-primary/5 via-surface to-surface' : ''"
      >
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-semibold text-text-primary">
            {{ skill.title }}
          </h3>
          <span
            class="text-[10px] px-2 py-0.5 rounded-full border border-border text-text-secondary bg-slate-50 group-hover:border-primary/50 group-hover:text-primary transition-colors"
          >
            {{ index === 0 ? 'Core' : 'Plus' }}
          </span>
        </div>

        <p class="text-xs text-text-secondary leading-relaxed">
          {{ skill.description }}
        </p>

        <ul class="mt-auto flex flex-wrap gap-1.5 pt-1">
          <li
            v-for="item in skill.items"
            :key="item"
            class="rounded-full bg-slate-50 border border-border px-2 py-0.5 text-[11px] text-text-secondary group-hover:border-primary/40 group-hover:bg-primary/5 transition-colors"
          >
            {{ item }}
          </li>
        </ul>

        <div
          class="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </article>
    </div>
  </section>
</template>


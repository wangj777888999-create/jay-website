<script setup lang="ts">
import DevLogEntryCard from '~/components/devlog/DevLogEntryCard.vue'
import { devLogs } from '~/data/devLog'
import { useSiteMeta } from '~/composables/useSiteMeta'

useSiteMeta({
  title: '开发日志',
  description: '记录个人网站从零到一的迭代过程，包括功能上线、视觉调整与部署实践。'
})

const entries = computed(() =>
  [...devLogs].sort((a, b) => (a.date < b.date ? 1 : -1))
)
</script>

<template>
  <div class="space-y-6 md:space-y-8">
    <section
      class="rounded-3xl border border-border bg-surface px-5 sm:px-7 md:px-8 py-6 md:py-7 shadow-card"
    >
      <h1 class="text-lg sm:text-xl font-semibold text-text-primary">
        开发日志
      </h1>
      <p class="mt-2 text-sm text-text-secondary leading-relaxed max-w-2xl">
        用一条可视化的时间线，记录个人网站从最初搭建到持续迭代的过程。每一个块状单元代表一次具体的改动或实践，如页面重构、功能上线、部署调试等。
      </p>
      <p class="mt-2 text-xs text-text-secondary">
        后续你可以在后台为某些日志块上传文件（如设计稿、调研文档、对比截图），这里会以可下载的方式展示。
      </p>
    </section>

    <section
      class="rounded-3xl border border-border bg-surface px-5 sm:px-7 md:px-8 py-6 md:py-7 shadow-card"
    >
      <div class="space-y-6 md:space-y-8">
        <DevLogEntryCard
          v-for="entry in entries"
          :key="entry.id"
          :entry="entry"
        />
      </div>
    </section>
  </div>
</template>


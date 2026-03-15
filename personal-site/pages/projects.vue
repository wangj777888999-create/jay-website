<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'
import ProjectCard from '~/components/project/ProjectCard.vue'
import TagBadge from '~/components/common/TagBadge.vue'
import { useSiteStore } from '~/stores/site'
import { useSiteMeta } from '~/composables/useSiteMeta'

const siteStore = useSiteStore()

const allProjects = computed(() => siteStore.allProjects)

useSiteMeta({
  title: '项目',
  description:
    '项目列表页，展示多个覆盖前端、Python、数据分析与产品分析方向的代表性项目。'
})
</script>

<template>
  <div class="space-y-6">
    <section>
      <SectionTitle
        title="项目列表"
        subtitle="覆盖个人网站、数据分析仪表盘、Python 自动化工具以及游戏产品分析等方向"
      />
    </section>

    <section>
      <h3 class="text-xs font-semibold text-text-primary mb-2">
        项目标签（示例）
      </h3>
      <div class="flex flex-wrap gap-1.5">
        <TagBadge label="前端" />
        <TagBadge label="Python" />
        <TagBadge label="数据分析" />
        <TagBadge label="产品 / 游戏" />
      </div>
      <p class="mt-2 text-[11px] text-text-secondary">
        当前为静态标签示例，后续可以扩展为可点击筛选功能。
      </p>
    </section>

    <section class="grid gap-4 md:grid-cols-2">
      <ProjectCard
        v-for="project in allProjects"
        :key="project.id"
        :project="project"
      />
    </section>
  </div>
</template>


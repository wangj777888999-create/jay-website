<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'
import ProjectCard from '~/components/project/ProjectCard.vue'
import { useSiteStore } from '~/stores/site'

const siteStore = useSiteStore()
</script>

<template>
  <section
    id="projects"
    class="mb-10 md:mb-14 rounded-3xl border border-border bg-surface px-5 sm:px-7 md:px-8 py-6 md:py-7 shadow-card"
  >
    <SectionTitle title="精选项目" subtitle="若干代表性项目，覆盖前端、Python 与数据分析" />
    <div class="grid gap-4 md:grid-cols-2">
      <ProjectCard
        v-for="project in siteStore.featuredProjects"
        :key="project.id"
        :project="project"
      />
    </div>
  </section>
</template>


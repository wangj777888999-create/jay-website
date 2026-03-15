<script setup lang="ts">
import HeroSection from '~/components/home/HeroSection.vue'
import SkillsSection from '~/components/home/SkillsSection.vue'
import FeaturedProjects from '~/components/home/FeaturedProjects.vue'
import AboutPreview from '~/components/home/AboutPreview.vue'
import { useSiteMeta } from '~/composables/useSiteMeta'

useSiteMeta({
  title: '首页',
  description:
    '个人网站首页，用于展示前端开发、Python 与数据分析能力的复合型开发者的个人品牌与项目。'
})
</script>

<template>
  <!-- 恢复为单一滚动容器，避免嵌套滚动带来的布局错乱 -->
  <div class="space-y-10 md:space-y-14">
    <HeroSection />
    <SkillsSection />
    <FeaturedProjects />
    <AboutPreview />
  </div>
</template>


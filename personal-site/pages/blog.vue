<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'
import BlogCard from '~/components/blog/BlogCard.vue'
import { useSiteStore } from '~/stores/site'
import { useSiteMeta } from '~/composables/useSiteMeta'

const siteStore = useSiteStore()
const posts = computed(() => siteStore.allBlogPosts)

useSiteMeta({
  title: '博客',
  description:
    '博客列表页，展示若干关于前端、Python、数据分析与产品思考的静态文章列表。'
})
</script>

<template>
  <div class="space-y-6">
    <section>
      <SectionTitle
        title="博客与笔记"
        subtitle="记录在前端、Python、数据分析与产品思考等方向的一些实践与想法"
      />
      <p class="text-[11px] text-text-secondary">
        当前为静态 mock 数据，后续可以扩展为基于文件或数据库的真实博客系统。
      </p>
    </section>

    <section class="grid gap-4 md:grid-cols-2">
      <BlogCard v-for="post in posts" :key="post.id" :post="post" />
    </section>
  </div>
</template>


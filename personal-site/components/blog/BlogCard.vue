<script setup lang="ts">
import type { BlogPost } from '~/types/blog'
import TagBadge from '~/components/common/TagBadge.vue'

const props = defineProps<{
  post: BlogPost
}>()
</script>

<template>
  <article class="card-surface p-4 flex flex-col gap-2">
    <header>
      <p class="text-[11px] text-text-secondary">
        {{ props.post.date }}
      </p>
      <h3 class="mt-1 text-sm font-semibold text-text-primary">
        {{ props.post.title }}
      </h3>
    </header>
    <p class="text-xs text-text-secondary leading-relaxed">
      {{ props.post.summary }}
    </p>
    <div class="mt-1 flex flex-wrap gap-1.5">
      <TagBadge v-for="tag in props.post.tags" :key="tag" :label="tag" />
    </div>
  </article>
</template>


<script setup lang="ts">
import type { DevLogEntry } from '~/types/devLog'
import DevLogBlock from '~/components/devlog/DevLogBlock.vue'
import TagBadge from '~/components/common/TagBadge.vue'

const props = defineProps<{
  entry: DevLogEntry
}>()
</script>

<template>
  <section class="relative flex gap-4 sm:gap-6">
    <!-- 左侧时间线 -->
    <div class="flex flex-col items-center pt-1">
      <div
        class="h-7 w-7 rounded-full border-2 border-primary bg-surface flex items-center justify-center text-[11px] font-medium text-primary"
      >
        {{ new Date(props.entry.date).getDate().toString().padStart(2, '0') }}
      </div>
      <div class="flex-1 w-px bg-border mt-1" />
    </div>

    <!-- 右侧内容 -->
    <div class="flex-1">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="space-y-0.5">
          <p class="text-xs text-text-secondary">
            {{ props.entry.date }}
          </p>
          <h2 class="text-sm font-semibold text-text-primary">
            {{ props.entry.title || '开发日志' }}
          </h2>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <TagBadge
            v-for="tag in props.entry.tags || []"
            :key="tag"
            :label="tag"
          />
        </div>
      </div>

      <p class="text-xs text-text-secondary leading-relaxed mb-3">
        {{ props.entry.summary }}
      </p>

      <div class="space-y-3">
        <DevLogBlock
          v-for="block in props.entry.blocks"
          :key="block.id"
          :block="block"
        />
      </div>
    </div>
  </section>
</template>


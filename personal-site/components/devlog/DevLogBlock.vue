<script setup lang="ts">
import type { DevLogBlock } from '~/types/devLog'
import PrimaryButton from '~/components/common/PrimaryButton.vue'

const props = defineProps<{
  block: DevLogBlock
}>()
</script>

<template>
  <article
    class="group relative overflow-hidden rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-card transition-transform transition-shadow hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70"
  >
    <header class="flex items-start justify-between gap-3 mb-2">
      <div>
        <p v-if="props.block.timeLabel" class="text-[11px] text-text-secondary mb-0.5">
          {{ props.block.timeLabel }}
        </p>
        <h3 class="text-sm font-semibold text-text-primary">
          {{ props.block.title }}
        </h3>
      </div>
    </header>

    <p class="text-xs text-text-secondary leading-relaxed">
      {{ props.block.description }}
    </p>

    <div
      v-if="props.block.files && props.block.files.length"
      class="mt-3 pt-2 border-t border-dashed border-border space-y-2"
    >
      <h4 class="text-[11px] font-medium text-text-secondary">
        相关文件
      </h4>
      <div
        v-for="file in props.block.files"
        :key="file.url"
        class="flex items-center gap-3 rounded-xl border border-border bg-slate-50/80 px-3 py-2 text-[11px] text-text-secondary hover:bg-slate-50 transition-colors"
      >
        <div
          class="flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-border text-[12px] text-primary font-medium shrink-0"
        >
          ↓
        </div>
        <div class="flex flex-col min-w-0">
          <span class="font-medium text-text-primary truncate">
            {{ file.name }}
          </span>
          <span v-if="file.description" class="text-[10px] text-text-secondary truncate">
            {{ file.description }}
          </span>
        </div>
        <a
          :href="file.url"
          download
          class="ml-auto text-[11px] text-primary hover:text-primary-hover underline underline-offset-4"
        >
          下载
        </a>
      </div>
    </div>

    <div
      class="pointer-events-none absolute -right-10 -bottom-10 h-24 w-24 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"
    />
  </article>
</template>


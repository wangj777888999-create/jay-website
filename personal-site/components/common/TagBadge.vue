<script setup lang="ts">
const props = defineProps<{
  label: string
}>()
</script>

<template>
  <span
    class="inline-flex items-center rounded-full border border-border bg-slate-50 px-2.5 py-0.5 text-xs text-text-secondary"
  >
    {{ props.label }}
  </span>
</template>


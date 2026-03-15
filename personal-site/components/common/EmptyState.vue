<script setup lang="ts">
const props = defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <div class="card-surface p-8 text-center">
    <h3 class="text-base font-medium text-text-primary">
      {{ props.title }}
    </h3>
    <p v-if="props.description" class="mt-2 text-sm text-text-secondary">
      {{ props.description }}
    </p>
  </div>
</template>


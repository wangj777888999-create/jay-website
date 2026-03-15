<script setup lang="ts">
const props = defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="mb-6">
    <h2 class="text-xl sm:text-2xl font-semibold text-text-primary">
      {{ props.title }}
    </h2>
    <p v-if="props.subtitle" class="mt-2 text-sm text-text-secondary max-w-2xl">
      {{ props.subtitle }}
    </p>
  </div>
</template>


<script setup lang="ts">
import TheHeader from '~/components/layout/TheHeader.vue'
import TheFooter from '~/components/layout/TheFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background text-text-primary">
    <TheHeader />
    <main class="flex-1 py-10">
      <div class="page-container">
        <slot />
      </div>
    </main>
    <TheFooter />
  </div>
</template>


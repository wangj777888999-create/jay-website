<script setup lang="ts">
import type { PropType } from 'vue'

type NavItem = {
  label: string
  path: string
}

const props = defineProps({
  items: {
    type: Array as PropType<NavItem[]>,
    required: true
  },
  open: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const handleNavigate = () => {
  emit('close')
}
</script>

<template>
  <transition name="fade">
    <div
      v-if="props.open"
      class="md:hidden border-b border-border bg-surface shadow-sm"
    >
      <div class="page-container py-3 space-y-1 text-sm">
        <NuxtLink
          v-for="item in props.items"
          :key="item.path"
          :to="item.path"
          class="block py-2 text-text-secondary hover:text-text-primary transition-colors"
          @click="handleNavigate"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>


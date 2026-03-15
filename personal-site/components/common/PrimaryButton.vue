<script setup lang="ts">
type Variant = 'primary' | 'secondary'

const props = defineProps<{
  as?: 'button' | 'a'
  href?: string
  variant?: Variant
}>()

const baseClass =
  'inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'

const variantClass = computed(() => {
  if (props.variant === 'secondary') {
    return 'border border-border bg-surface text-text-primary hover:bg-slate-50'
  }
  return 'bg-primary text-white hover:bg-primary-hover'
})
</script>

<template>
  <component
    :is="props.as ?? 'button'"
    :href="props.href"
    :class="[baseClass, variantClass]"
  >
    <slot />
  </component>
</template>


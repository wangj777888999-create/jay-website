<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from '#imports'
import MobileNav from './MobileNav.vue'

type NavItem = {
  label: string
  path: string
}

const route = useRoute()

const navItems: NavItem[] = [
  { label: '首页', path: '/' },
  { label: '关于我', path: '/about' },
  { label: '项目', path: '/projects' },
  { label: '简历', path: '/resume' },
  { label: '博客', path: '/blog' },
  { label: '开发日志', path: '/log' },
  { label: '联系', path: '/contact' }
]

const isMobileMenuOpen = ref(false)

const isActive = (path: string) =>
  computed(() => (route.path === '/' ? path === '/' : route.path.startsWith(path)))

const toggleMobile = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<template>
  <header class="border-b border-border bg-surface/80 backdrop-blur">
    <div class="page-container flex items-center justify-between h-16">
      <NuxtLink to="/" class="flex items-center gap-2">
        <div
          class="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold"
        >
          Z
        </div>
        <div class="flex flex-col">
          <span class="text-sm font-semibold tracking-wide">Personal Site</span>
          <span class="text-xs text-text-secondary">Frontend · Python · Data</span>
        </div>
      </NuxtLink>

      <nav class="hidden md:flex items-center gap-6 text-sm">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="transition-colors"
          :class="
            isActive(item.path).value
              ? 'text-primary font-medium'
              : 'text-text-secondary hover:text-text-primary'
          "
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <button
        class="inline-flex md:hidden items-center justify-center p-2 rounded-lg border border-border"
        type="button"
        aria-label="Toggle navigation"
        @click="toggleMobile"
      >
        <span class="sr-only">Toggle navigation</span>
        <span class="block w-5 h-0.5 bg-text-primary rounded-sm" />
        <span class="block w-5 h-0.5 bg-text-primary rounded-sm mt-1" />
        <span class="block w-5 h-0.5 bg-text-primary rounded-sm mt-1" />
      </button>
    </div>

    <MobileNav
      :items="navItems"
      :open="isMobileMenuOpen"
      @close="isMobileMenuOpen = false"
    />
  </header>
</template>


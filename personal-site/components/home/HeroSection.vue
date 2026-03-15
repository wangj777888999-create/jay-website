<script setup lang="ts">
import PrimaryButton from '~/components/common/PrimaryButton.vue'
import { profile } from '~/data/profile'

const handleScrollToProjects = () => {
  if (typeof window === 'undefined') return
  const el = document.getElementById('projects')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <section
    class="mb-12 md:mb-16 relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-white via-slate-50 to-slate-100 text-text-primary"
  >
    <!-- 背景柔和光斑（降噪版，保持轻科技感） -->
    <div
      class="pointer-events-none absolute -top-24 -right-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl opacity-80"
    />
    <div
      class="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-cyan-400/8 blur-3xl opacity-90"
    />

    <div
      class="relative grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2.2fr)] items-center px-6 sm:px-10 py-10 md:py-12"
    >
      <!-- 左侧主信息 -->
      <div>
        <div class="inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1 text-[11px] mb-4">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span class="tracking-[0.22em] uppercase text-slate-700">
            Portfolio · Resume · Lab
          </span>
        </div>

        <h1
          class="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-text-primary"
        >
          {{ profile.name }}
          <span class="mx-1 text-slate-400">/</span>
          <span class="text-primary">
            {{ profile.title }}
          </span>
        </h1>

        <p class="mt-4 text-sm sm:text-base text-text-secondary max-w-xl leading-relaxed">
          结合前端工程、Python 与数据分析，用一套完整的个人网站，把项目、经验和思考系统地呈现出来。
        </p>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          <PrimaryButton as="button" variant="primary" @click="handleScrollToProjects">
            查看项目集
          </PrimaryButton>
          <PrimaryButton as="a" variant="secondary" href="/contact">
            和我聊聊
          </PrimaryButton>

          <div class="hidden sm:flex items-center gap-2 text-[11px] text-text-secondary">
            <span class="h-px w-6 bg-slate-300" />
            <span>前端 · Python · 数据 · 产品视角</span>
          </div>
        </div>

        <div class="mt-6 flex flex-wrap gap-2 text-[11px] text-text-secondary">
          <span
            class="inline-flex items-center gap-1 rounded-full bg-primary/5 px-3 py-1 border border-primary/10"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>正在构建个人品牌与长期作品库</span>
          </span>
          <span
            class="inline-flex items-center gap-1 rounded-full bg-slate-50 px-3 py-1 border border-border"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>目标：在真实项目中持续打磨能力</span>
          </span>
        </div>
      </div>

      <!-- 右侧信息卡 / 时间轴式卡片 -->
      <div class="flex justify-end">
        <div
          class="w-full max-w-sm space-y-4 rounded-2xl border border-border bg-white/70 p-5 shadow-card backdrop-blur-sm"
        >
          <div class="flex items-center gap-4">
            <div
              class="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center text-xl font-semibold text-white shadow-lg shadow-primary/30"
            >
              {{ profile.name.charAt(0).toUpperCase() }}
            </div>
            <div>
              <p class="text-sm font-medium text-text-primary">
                {{ profile.name }}
              </p>
              <p class="text-xs text-text-secondary">
                {{ profile.title }}
              </p>
              <p class="mt-1 text-[11px] text-text-secondary">
                {{ profile.location }}
              </p>
            </div>
          </div>

          <div class="relative">
            <div class="absolute left-2 top-0 bottom-0 w-px bg-slate-200" />
            <ul class="ml-5 space-y-3 text-[11px] text-text-secondary">
              <li class="relative">
                <span
                  class="absolute -left-4 top-1 h-2 w-2 rounded-full border border-white bg-emerald-400 shadow shadow-emerald-400/60"
                />
                <p class="font-medium text-text-primary">现在</p>
                <p class="mt-0.5">
                  聚焦 Nuxt 3 / TypeScript 与数据驱动的 Web 应用。
                </p>
              </li>
              <li class="relative">
                <span
                  class="absolute -left-4 top-1 h-2 w-2 rounded-full border border-white bg-sky-400"
                />
                <p class="font-medium text-text-primary">近期目标</p>
                <p class="mt-0.5">
                  打磨 3–4 个端到端项目：从数据到产品体验完整串联。
                </p>
              </li>
              <li class="relative">
                <span
                  class="absolute -left-4 top-1 h-2 w-2 rounded-full border border-white bg-amber-300"
                />
                <p class="font-medium text-text-primary">长期愿景</p>
                <p class="mt-0.5">
                  在前端、Python 与业务分析之间找到平衡，做出有生命力的产品。
                </p>
              </li>
            </ul>
          </div>

          <button
            type="button"
            class="group flex items-center justify-between rounded-xl border border-border bg-slate-50 px-3 py-2 text-[11px] text-text-secondary hover:border-primary/60 hover:bg-primary/5 transition-colors"
            @click="handleScrollToProjects"
          >
            <span class="flex flex-col text-left">
              <span class="font-medium text-text-primary">向下浏览项目</span>
              <span class="text-[10px] text-text-secondary">Scroll to projects</span>
            </span>
            <span
              class="ml-3 h-7 w-7 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors"
            >
              ↓
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>


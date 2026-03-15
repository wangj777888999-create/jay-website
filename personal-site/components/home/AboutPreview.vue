<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'
import PrimaryButton from '~/components/common/PrimaryButton.vue'
import { profile } from '~/data/profile'
</script>

<template>
  <section
    class="mb-10 md:mb-14 rounded-3xl border border-border bg-surface px-5 sm:px-7 md:px-8 py-6 md:py-7 shadow-card"
  >
    <div class="grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-stretch">
      <!-- 左侧简介 -->
      <div class="flex flex-col justify-center">
        <SectionTitle title="个人简介" />
        <p class="text-sm text-text-secondary leading-relaxed">
          {{ profile.intro }}
        </p>
        <p class="mt-3 text-sm text-text-secondary leading-relaxed">
          对现代 Web 技术、数据分析以及游戏 / 互联网行业保持长期关注，希望通过持续输出项目与内容，沉淀自己的技术与产品思考。
        </p>
        <div class="mt-4">
          <PrimaryButton as="a" href="/about" variant="secondary">
            了解更多
          </PrimaryButton>
        </div>
      </div>

      <!-- 右侧交互卡片 -->
      <div
        class="group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-card flex flex-col justify-between transition-transform transition-shadow hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70"
      >
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-xs font-semibold text-text-primary">
            当前关注方向
          </h3>
          <span
            class="text-[10px] px-2 py-0.5 rounded-full border border-border text-text-secondary bg-slate-50 group-hover:border-primary/50 group-hover:text-primary transition-colors"
          >
            Focus
          </span>
        </div>

        <ul class="space-y-1.5 text-xs text-text-secondary relative z-10">
          <li>· 如何用 Nuxt 3 和 TypeScript 提升前端工程质量</li>
          <li>· 将 Python 数据分析结果更好地呈现在 Web 界面中</li>
          <li>· 从产品与数据角度理解游戏 / 互联网产品的设计选择</li>
          <li>· 打造一个既专业又能体现成长过程的个人网站</li>
        </ul>

        <div class="mt-4 flex items-center justify-between text-[11px] text-text-secondary">
          <span class="flex items-center gap-1">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>持续更新中</span>
          </span>
          <span class="text-[10px] text-text-secondary/80">
            Hover 查看高亮效果
          </span>
        </div>

        <!-- 背景光斑 -->
        <div
          class="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </div>
    </div>
  </section>
</template>


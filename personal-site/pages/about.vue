<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'
import { profile } from '~/data/profile'
import { useSiteMeta } from '~/composables/useSiteMeta'

useSiteMeta({
  title: '关于我',
  description:
    '关于个人的详细介绍，包括教育背景、技术栈、能力标签、个人优势与未来方向。'
})
</script>

<template>
  <div class="space-y-8">
    <section>
      <SectionTitle title="自我介绍" />
      <p class="text-sm text-text-secondary leading-relaxed">
        {{ profile.intro }}
      </p>
      <p class="mt-3 text-sm text-text-secondary leading-relaxed">
        我的学习路径从前端基础开始，逐步扩展到 Python 与数据分析，再到简单的后端与数据库，过程中也会持续关注产品和业务层面的内容。希望可以在“能把东西做出来”的同时，也能理解“为什么要做、是否真的有价值”。
      </p>
    </section>

    <section class="grid gap-6 md:grid-cols-2">
      <div>
        <SectionTitle title="教育背景" />
        <ul class="space-y-3 text-sm text-text-secondary">
          <li v-for="edu in profile.education" :key="edu.school">
            <p class="font-medium text-text-primary">
              {{ edu.school }}
            </p>
            <p class="text-xs">
              {{ edu.degree }} · {{ edu.period }}
            </p>
          </li>
        </ul>
      </div>
      <div>
        <SectionTitle title="技术栈" />
        <ul class="flex flex-wrap gap-2 text-xs text-text-secondary">
          <li
            v-for="skill in profile.skills"
            :key="skill"
            class="rounded-full bg-slate-50 border border-border px-2.5 py-1"
          >
            {{ skill }}
          </li>
        </ul>
      </div>
    </section>

    <section class="grid gap-6 md:grid-cols-2">
      <div>
        <SectionTitle title="能力标签" />
        <ul class="space-y-1.5 text-sm text-text-secondary">
          <li>· Vue 3 / Nuxt 3 现代前端开发</li>
          <li>· Python 数据处理与简单分析</li>
          <li>· 数据库与后端基础能力</li>
          <li>· 产品与业务分析视角</li>
        </ul>
      </div>
      <div>
        <SectionTitle title="个人优势" />
        <ul class="space-y-1.5 text-sm text-text-secondary">
          <li v-for="s in profile.strengths" :key="s">
            · {{ s }}
          </li>
        </ul>
      </div>
    </section>

    <section>
      <SectionTitle title="未来方向" />
      <p class="text-sm text-text-secondary leading-relaxed">
        短期希望将 Nuxt 3 / Vue 3 与 Python 数据分析结合，做更多端到端的小项目；中期希望在实际业务环境中积累经验，参与真正有用户和数据反馈的产品；长期则希望在技术、产品和数据之间找到一个平衡点，做出对用户和业务都有价值的东西。
      </p>
    </section>
  </div>
</template>


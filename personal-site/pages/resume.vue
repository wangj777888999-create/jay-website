<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'
import PrimaryButton from '~/components/common/PrimaryButton.vue'
import { profile } from '~/data/profile'
import { projects } from '~/data/projects'
import { useSiteMeta } from '~/composables/useSiteMeta'

useSiteMeta({
  title: '简历',
  description:
    '在线简历页面，包含个人摘要、教育与经历、技能清单、项目亮点，并提供简历 PDF 下载。'
})

const highlightProjects = projects.filter((p) => p.featured)
</script>

<template>
  <div class="space-y-8">
    <section class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <SectionTitle title="个人摘要" />
        <p class="text-sm text-text-secondary leading-relaxed">
          {{ profile.intro }}
        </p>
      </div>
      <div class="shrink-0">
        <PrimaryButton as="a" href="/resume.pdf" variant="primary">
          下载 PDF 简历
        </PrimaryButton>
        <p class="mt-1 text-[11px] text-text-secondary">
          可替换为你自己的简历文件。
        </p>
      </div>
    </section>

    <section class="grid gap-6 md:grid-cols-2">
      <div>
        <SectionTitle title="教育经历" />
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
        <SectionTitle title="工作 / 实习经历" />
        <ul class="space-y-3 text-sm text-text-secondary">
          <li v-for="exp in profile.experience" :key="exp.company">
            <p class="font-medium text-text-primary">
              {{ exp.company }}
            </p>
            <p class="text-xs">
              {{ exp.title }} · {{ exp.period }}
            </p>
            <p class="mt-1 text-xs leading-relaxed">
              {{ exp.description }}
            </p>
          </li>
        </ul>
      </div>
    </section>

    <section class="grid gap-6 md:grid-cols-2">
      <div>
        <SectionTitle title="技能清单" />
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
      <SectionTitle title="项目亮点" />
      <div class="grid gap-4 md:grid-cols-2">
        <article
          v-for="p in highlightProjects"
          :key="p.id"
          class="card-surface p-4 text-sm text-text-secondary"
        >
          <h3 class="text-sm font-semibold text-text-primary mb-1">
            {{ p.title }}
          </h3>
          <p class="text-xs">
            {{ p.summary }}
          </p>
          <ul class="mt-2 list-disc list-inside text-xs space-y-0.5">
            <li v-for="h in p.highlights" :key="h">
              {{ h }}
            </li>
          </ul>
        </article>
      </div>
    </section>
  </div>
</template>


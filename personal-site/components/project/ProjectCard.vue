<script setup lang="ts">
import type { ProjectItem } from '~/types/project'
import TagBadge from '~/components/common/TagBadge.vue'
import PrimaryButton from '~/components/common/PrimaryButton.vue'

const props = defineProps<{
  project: ProjectItem
}>()
</script>

<template>
  <article
    class="group relative overflow-hidden rounded-2xl border border-border bg-surface/90 p-5 flex flex-col gap-3 shadow-card transition-transform transition-shadow hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70"
  >
    <div class="flex items-start justify-between gap-2">
      <div>
        <h3 class="text-sm font-semibold text-text-primary">
          {{ props.project.title }}
        </h3>
        <p class="mt-1 text-xs text-text-secondary">
          {{ props.project.summary }}
        </p>
      </div>
      <span
        v-if="props.project.featured"
        class="rounded-full bg-primary/5 text-primary text-[11px] px-2 py-0.5 font-medium group-hover:bg-primary/10"
      >
        精选
      </span>
    </div>

    <p class="text-xs text-text-secondary leading-relaxed">
      {{ props.project.description }}
    </p>

    <div class="flex flex-wrap gap-1.5">
      <TagBadge v-for="tech in props.project.techStack" :key="tech" :label="tech" />
    </div>

    <dl class="mt-1 text-[11px] text-text-secondary space-y-1">
      <div>
        <dt class="inline font-medium">我的职责：</dt>
        <dd class="inline">{{ props.project.role }}</dd>
      </div>
      <div>
        <dt class="font-medium">亮点：</dt>
        <dd>
          <ul class="list-disc list-inside space-y-0.5">
            <li v-for="hl in props.project.highlights" :key="hl">
              {{ hl }}
            </li>
          </ul>
        </dd>
      </div>
    </dl>

    <div class="mt-2 flex flex-wrap gap-2">
      <PrimaryButton
        v-if="props.project.githubUrl"
        as="a"
        :href="props.project.githubUrl"
        variant="secondary"
        target="_blank"
      >
        GitHub
      </PrimaryButton>
      <PrimaryButton
        v-if="props.project.demoUrl"
        as="a"
        :href="props.project.demoUrl"
        variant="secondary"
        target="_blank"
      >
        在线预览
      </PrimaryButton>
    </div>
  </article>
</template>


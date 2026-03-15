<script setup lang="ts">
import SectionTitle from '~/components/common/SectionTitle.vue'
import PrimaryButton from '~/components/common/PrimaryButton.vue'
import { profile } from '~/data/profile'
import { useSiteMeta } from '~/composables/useSiteMeta'

useSiteMeta({
  title: '联系我',
  description:
    '展示 Email、GitHub、LinkedIn 等联系方式，并提供带基础前端校验的联系表单 UI。'
})

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  message: ''
})

const validate = () => {
  errors.name = form.name ? '' : '请输入姓名'
  errors.email = /\S+@\S+\.\S+/.test(form.email) ? '' : '请输入有效的邮箱地址'
  errors.message = form.message.length >= 10 ? '' : '请至少输入 10 个字符'

  return !errors.name && !errors.email && !errors.message
}

const handleSubmit = () => {
  if (!validate()) return
  alert('表单为示例展示，当前不会真实发送。')
}
</script>

<template>
  <div class="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
    <section>
      <SectionTitle
        title="联系方式"
        subtitle="欢迎通过以下方式联系我，交流项目、岗位机会或技术话题。"
      />
      <ul class="space-y-3 text-sm text-text-secondary">
        <li>
          <span class="font-medium text-text-primary">Email：</span>
          <a :href="`mailto:${profile.email}`" class="link-underline">
            {{ profile.email }}
          </a>
        </li>
        <li>
          <span class="font-medium text-text-primary">GitHub：</span>
          <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link-underline">
            {{ profile.github }}
          </a>
        </li>
        <li>
          <span class="font-medium text-text-primary">LinkedIn：</span>
          <a
            :href="profile.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="link-underline"
          >
            {{ profile.linkedin }}
          </a>
        </li>
      </ul>
    </section>

    <section class="card-surface p-6">
      <h2 class="text-sm font-semibold text-text-primary mb-4">
        联系表单（示例）
      </h2>
      <form class="space-y-4" @submit.prevent="handleSubmit">
        <div>
          <label class="block text-xs font-medium text-text-primary mb-1" for="name">
            姓名
          </label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            class="w-full rounded-lg border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            placeholder="请输入你的姓名"
          />
          <p v-if="errors.name" class="mt-1 text-[11px] text-red-500">
            {{ errors.name }}
          </p>
        </div>

        <div>
          <label class="block text-xs font-medium text-text-primary mb-1" for="email">
            邮箱
          </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            class="w-full rounded-lg border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            placeholder="you@example.com"
          />
          <p v-if="errors.email" class="mt-1 text-[11px] text-red-500">
            {{ errors.email }}
          </p>
        </div>

        <div>
          <label class="block text-xs font-medium text-text-primary mb-1" for="message">
            留言
          </label>
          <textarea
            id="message"
            v-model="form.message"
            rows="4"
            class="w-full rounded-lg border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
            placeholder="简单介绍一下你想交流的内容，例如项目合作、岗位机会或技术问题。"
          />
          <p v-if="errors.message" class="mt-1 text-[11px] text-red-500">
            {{ errors.message }}
          </p>
        </div>

        <div class="pt-2">
          <PrimaryButton as="button" variant="primary">
            发送（示例）
          </PrimaryButton>
          <p class="mt-2 text-[11px] text-text-secondary">
            当前仅做前端展示与基础校验，实际发送可以在后续版本中接入 API 或第三方服务。
          </p>
        </div>
      </form>
    </section>
  </div>
</template>


<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border bg-surface mt-10">
    <div
      class="page-container py-6 flex flex-col md:flex-row items-center gap-4 justify-between text-xs text-text-secondary"
    >
      <div class="flex items-center gap-2">
        <span>© {{ currentYear }} Personal Site.</span>
        <span>All rights reserved.</span>
      </div>
      <div class="flex items-center gap-4">
        <a
          href="https://github.com/your-github"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-text-primary transition-colors"
        >
          GitHub
        </a>
        <a
          href="mailto:your-email@example.com"
          class="hover:text-text-primary transition-colors"
        >
          Email
        </a>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-text-primary transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </footer>
</template>


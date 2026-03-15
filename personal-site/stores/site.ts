import { defineStore } from 'pinia'
import { profile } from '~/data/profile'
import { projects } from '~/data/projects'
import { blogPosts } from '~/data/blog'

export const useSiteStore = defineStore('site', {
  state: () => ({
    profile,
    projects,
    blogPosts
  }),
  getters: {
    featuredProjects: (state) => state.projects.filter((p) => p.featured),
    allProjects: (state) => state.projects,
    allBlogPosts: (state) => state.blogPosts
  }
})


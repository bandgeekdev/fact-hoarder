import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import LandingPage from '@/pages/LandingPage.vue'

const routes: Array<RouteRecordRaw> = [
  // Routes are defined here
  {
    path: '/',
    name: 'LandingPage',
    component: LandingPage,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router

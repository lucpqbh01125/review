import { createRouter, createWebHistory } from 'vue-router'

import { workflowRoutes } from './workflowRoutes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...workflowRoutes,
    {
      path: '/:catchAll(.*)',
      redirect: '/'
    }
  ]
})

export default router 

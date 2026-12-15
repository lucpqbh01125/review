export const workflowRoutes = [
  {
    path: '/',
    name: 'root',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'WorkflowPage',
        component: () => import('@/views/pages/Workflow/WorkflowPage.vue')
      }
    ]
  }
]

<script setup>
import { watchEffect } from 'vue'
import { RouterView } from 'vue-router'

import { useWorkflowStore } from '@/stores'

const store = useWorkflowStore()

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', store.theme)
  }
})
</script>

<template>
  <RouterView />
</template>

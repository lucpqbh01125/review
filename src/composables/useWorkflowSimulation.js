import { onBeforeUnmount, onMounted, watch } from 'vue'

import { useWorkflowStore } from '@/stores'

export const useWorkflowSimulation = () => {
  const store = useWorkflowStore()
  let timerId = null

  const clearTimer = () => {
    if (timerId !== null) {
      clearTimeout(timerId)
      timerId = null
    }
  }

  const scheduleNext = () => {
    clearTimer()
    if (!store.isPlaying) {
      return
    }
    const baseMs = store.currentStep?.durationMs || 2200
    const delay = Math.max(600, Math.round(baseMs / store.speed))
    timerId = setTimeout(() => {
      store.nextStep()
      scheduleNext()
    }, delay)
  }

  watch(
    () => [store.isPlaying, store.speed, store.stepIndex],
    () => {
      scheduleNext()
    }
  )

  onMounted(() => {
    scheduleNext()
  })

  onBeforeUnmount(() => {
    clearTimer()
  })

  return {
    store
  }
}

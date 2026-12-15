import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { SIMULATION_STEPS, STORAGE_KEYS } from '@/constants'
import { StorageService } from '@/services'

export const useWorkflowStore = defineStore('workflow', () => {
  const stepIndex = ref(0)
  const isPlaying = ref(true)
  const speed = ref(1)
  const cycleCount = ref(1)
  const failedRounds = ref([])
  const isMerged = ref(false)
  const theme = ref(StorageService.get(STORAGE_KEYS.THEME, 'light'))

  const currentStep = computed(() => SIMULATION_STEPS[stepIndex.value] || SIMULATION_STEPS[0])
  const currentRound = computed(() => currentStep.value.round)
  const activeNodes = computed(() => new Set(currentStep.value.activeNodes || []))
  const activeEdges = computed(() => new Set(currentStep.value.activeEdges || []))
  const activeBadges = computed(() => new Set(currentStep.value.activeBadges || []))

  const isNodeActive = (nodeId) => activeNodes.value.has(nodeId)
  const isEdgeActive = (edgeId) => activeEdges.value.has(edgeId)
  const isBadgeActive = (badgeId) => activeBadges.value.has(badgeId)

  const syncStepSideEffects = (step) => {
    if (step.completedFailedRound && !failedRounds.value.includes(step.completedFailedRound)) {
      failedRounds.value = [...failedRounds.value, step.completedFailedRound]
    }
    if (step.completedSuccess) {
      isMerged.value = true
    }
  }

  const nextStep = () => {
    const nextIdx = stepIndex.value + 1
    if (nextIdx >= SIMULATION_STEPS.length) {
      stepIndex.value = 0
      failedRounds.value = []
      isMerged.value = false
      cycleCount.value += 1
      return
    }
    stepIndex.value = nextIdx
    syncStepSideEffects(SIMULATION_STEPS[nextIdx])
  }

  const jumpToRound = (roundNum) => {
    const targetIdx = SIMULATION_STEPS.findIndex((s) => s.round === roundNum)
    if (targetIdx === -1) {
      return
    }
    stepIndex.value = targetIdx
    failedRounds.value = [1, 2, 3].filter((r) => r < roundNum)
    isMerged.value = false
    syncStepSideEffects(SIMULATION_STEPS[targetIdx])
  }

  const restart = () => {
    stepIndex.value = 0
    failedRounds.value = []
    isMerged.value = false
    isPlaying.value = true
  }

  const togglePlay = () => {
    isPlaying.value = !isPlaying.value
  }

  const cycleSpeed = () => {
    const speeds = [1, 1.5, 2]
    const next = speeds[(speeds.indexOf(speed.value) + 1) % speeds.length]
    speed.value = next
  }

  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    StorageService.set(STORAGE_KEYS.THEME, theme.value)
  }

  return {
    stepIndex,
    isPlaying,
    speed,
    cycleCount,
    failedRounds,
    isMerged,
    theme,
    currentStep,
    currentRound,
    activeNodes,
    activeEdges,
    activeBadges,
    isNodeActive,
    isEdgeActive,
    isBadgeActive,
    nextStep,
    jumpToRound,
    restart,
    togglePlay,
    cycleSpeed,
    toggleTheme
  }
})

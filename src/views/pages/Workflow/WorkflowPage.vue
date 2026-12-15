<script setup>
import { useI18n } from 'vue-i18n'

import { useWorkflowSimulation } from '@/composables'
import { REVIEW_ROUNDS } from '@/constants'
import WorkflowDiagram from '@/views/components/workflow/WorkflowDiagram.vue'

const { t } = useI18n()
const { store } = useWorkflowSimulation()

const getStepClass = (roundId) => {
  if (store.isMerged && roundId === 4) {
    return 'is-passed'
  }
  if (store.failedRounds.includes(roundId)) {
    return 'is-failed'
  }
  if (store.currentRound === roundId) {
    return 'is-current'
  }
  return ''
}
</script>

<template>
  <section class="workflow-page">
    <!-- Top Story Strip: 4-Round PR Journey + Live Humorous Narrative -->
    <div class="story-bar">
      <div class="round-stepper">
        <button
          v-for="round in REVIEW_ROUNDS"
          :key="`top-${round.key}`"
          type="button"
          class="step-pill"
          :class="getStepClass(round.id)"
          @click="store.jumpToRound(round.id)"
        >
          <span>R0{{ round.id }}</span>
          <span class="step-pill__icon">
            {{
              store.isMerged && round.id === 4
                ? '✓'
                : store.failedRounds.includes(round.id)
                  ? '↺'
                  : store.currentRound === round.id
                    ? '●'
                    : '○'
            }}
          </span>
        </button>
      </div>

      <div
        class="live-ticker"
        :class="`live-ticker--${store.currentStep.tone}`"
      >
        <span class="live-ticker__badge">
          ROUND 0{{ store.currentRound }} / 04
        </span>
        <span class="live-ticker__text">
          {{ t(store.currentStep.logKey) }}
        </span>
      </div>
    </div>

    <!-- Interactive Architecture Diagram (Desktop Panoramic + Mobile Responsive) -->
    <WorkflowDiagram />

    <!-- Signature Tagline Footer -->
    <footer class="workflow-footer">
      <div class="workflow-footer__line"></div>
      <p class="workflow-footer__quote">
        "{{ t('app.tagline') }}"
      </p>
      <div class="workflow-footer__line"></div>
    </footer>
  </section>
</template>

<style scoped lang="scss">
.workflow-page {
  width: 100%;
  max-width: rem(1380);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: rem(8);
  overflow-x: clip;
}

.story-bar {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: rem(12);
  flex-wrap: wrap;
}

.round-stepper {
  display: inline-flex;
  align-items: center;
  gap: rem(6);
  padding: rem(4);
  border-radius: $radius-pill;
  border: 1px solid var(--border-subtle);
  background: var(--bg-pill);
}

.step-pill {
  display: inline-flex;
  align-items: center;
  gap: rem(5);
  padding: rem(4) rem(10);
  border-radius: $radius-pill;
  border: 1px solid transparent;
  background: transparent;
  font-family: $font-mono;
  font-size: rem(11);
  font-weight: 700;
  color: var(--text-muted);
  cursor: pointer;
  @include transition(0.2s);

  &.is-current {
    background: rgba($color-blue, 0.14);
    border-color: rgba($color-blue, 0.45);
    color: $color-blue;
  }

  &.is-failed {
    background: rgba($color-orange, 0.13);
    border-color: rgba($color-orange, 0.42);
    color: $color-orange;
  }

  &.is-passed {
    background: rgba($color-emerald, 0.14);
    border-color: rgba($color-emerald, 0.5);
    color: $color-emerald;
  }
}

.live-ticker {
  display: inline-flex;
  align-items: center;
  gap: rem(10);
  padding: rem(6) rem(16);
  border-radius: $radius-pill;
  border: 1px solid var(--border-subtle);
  background: var(--bg-pill);
  box-shadow: var(--shadow-pill);
  backdrop-filter: blur(8px);
  max-width: 100%;
  transition: border-color 0.3s ease;

  &__badge {
    font-family: $font-mono;
    font-size: rem(10.5);
    font-weight: 700;
    letter-spacing: 0.08em;
    padding: rem(3) rem(9);
    border-radius: $radius-pill;
    background: rgba($color-blue, 0.12);
    color: $color-blue;
    white-space: nowrap;
  }

  &__text {
    font-family: $font-mono;
    font-size: rem(12);
    font-weight: 500;
    color: var(--text-primary);
    overflow-wrap: anywhere;
  }

  &--danger {
    border-color: rgba($color-danger, 0.45);

    .live-ticker__badge {
      background: rgba($color-danger, 0.13);
      color: $color-danger;
    }
  }

  &--warning {
    border-color: rgba($color-orange, 0.45);

    .live-ticker__badge {
      background: rgba($color-orange, 0.13);
      color: $color-orange;
    }
  }

  &--indigo {
    border-color: rgba($color-indigo, 0.45);

    .live-ticker__badge {
      background: rgba($color-indigo, 0.13);
      color: $color-indigo;
    }
  }

  &--success {
    border-color: rgba($color-emerald, 0.55);

    .live-ticker__badge {
      background: rgba($color-emerald, 0.14);
      color: $color-emerald;
    }
  }
}

.workflow-footer {
  width: 100%;
  max-width: rem(1040);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: rem(14);
  padding: rem(6) rem(12) rem(4);

  &__line {
    flex: 1;
    height: 1px;
    min-width: rem(24);
    background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
  }

  &__quote {
    font-family: $font-mono;
    font-size: rem(12.5);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--text-primary);
    text-align: center;
    line-height: 1.45;
  }
}

@include mobile {
  .live-ticker {
    width: 100%;
    border-radius: $radius-md;
    padding: rem(8) rem(12);
    flex-wrap: wrap;
    justify-content: center;
    text-align: center;
  }

  .workflow-footer {
    gap: rem(10);
    padding: rem(10) rem(6) rem(14);

    &__line {
      display: none;
    }

    &__quote {
      font-size: rem(11);
      letter-spacing: 0.06em;
    }
  }
}
</style>

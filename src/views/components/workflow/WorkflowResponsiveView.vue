<script setup>
import { useI18n } from 'vue-i18n'

import { REVIEW_ROUNDS, WORKFLOW_BADGES, WORKFLOW_NODES } from '@/constants'
import { useWorkflowStore } from '@/stores'

import ReviewEngineHub from './ReviewEngineHub.vue'
import WorkflowIcon from './WorkflowIcon.vue'
import WorkflowNodePill from './WorkflowNodePill.vue'
import WorkflowStatusBadge from './WorkflowStatusBadge.vue'

defineProps({
  getRoundState: {
    type: Function,
    required: true
  }
})

const { t } = useI18n()
const store = useWorkflowStore()
</script>

<template>
  <div class="responsive-flow">
    <!-- STEP 01: DEVELOPER -->
    <div class="resp-card">
      <div class="resp-card__head">
        <span class="step-badge">01</span>
        <span>{{ t('sections.developer') }}</span>
      </div>

      <div class="resp-grid">
        <WorkflowNodePill
          :title="t('nodes.createBranch.title')"
          :desc="t('nodes.createBranch.desc')"
          icon="branch"
          tone="blue"
          :active="store.isNodeActive(WORKFLOW_NODES.CREATE_BRANCH)"
        />
        <WorkflowNodePill
          :title="t('nodes.writeCode.title')"
          :desc="t('nodes.writeCode.desc')"
          icon="code"
          tone="indigo"
          :active="store.isNodeActive(WORKFLOW_NODES.WRITE_CODE)"
        />
        <WorkflowNodePill
          :title="t('nodes.fixBug.title')"
          :desc="t('nodes.fixBug.desc')"
          icon="wrench"
          tone="emerald"
          :active="store.isNodeActive(WORKFLOW_NODES.FIX_BUG)"
        />
        <WorkflowNodePill
          :title="t('nodes.createBug.title')"
          :desc="t('nodes.createBug.desc')"
          icon="bug"
          tone="amber"
          :active="store.isNodeActive(WORKFLOW_NODES.CREATE_BUG)"
        />
      </div>

      <div class="resp-connector">
        <WorkflowStatusBadge
          :label="t('badges.codePushed')"
          variant="success"
          :active="store.isBadgeActive(WORKFLOW_BADGES.CODE_PUSHED)"
        />
        <WorkflowStatusBadge
          :label="t('badges.prReopened')"
          variant="purple"
          :active="store.isBadgeActive(WORKFLOW_BADGES.PR_REOPENED)"
        />
      </div>

      <WorkflowNodePill
        :title="t('nodes.submitPr.title')"
        :desc="t('nodes.submitPr.desc')"
        icon="pr"
        tone="blue"
        prominent
        :active="store.isNodeActive(WORKFLOW_NODES.SUBMIT_PR)"
      />
    </div>

    <div class="resp-arrow">↓</div>

    <!-- STEP 02: CENTER HUB -->
    <div class="resp-card resp-card--hub">
      <div class="resp-card__head">
        <span class="step-badge step-badge--indigo">02</span>
        <span>{{ t('sections.reviewEngine') }}</span>
      </div>
      <div class="resp-hub-wrap">
        <ReviewEngineHub
          :active-nodes="store.activeNodes"
          :current-round="store.currentRound"
          :phase="store.currentStep.phase"
          :is-merged="store.isMerged"
        />
      </div>
    </div>

    <div class="resp-arrow">↓</div>

    <!-- STEP 03A: REJECTED & RETURN LOOP -->
    <div class="resp-card resp-card--warn">
      <div class="resp-card__head">
        <span class="step-badge step-badge--warn">03A</span>
        <span>{{ t('sections.branchFailed') }}</span>
      </div>
      <div class="resp-grid">
        <WorkflowNodePill
          :title="t('nodes.requestChanges.title')"
          :desc="t('nodes.requestChanges.desc')"
          icon="changes"
          tone="amber"
          :active="store.isNodeActive(WORKFLOW_NODES.REQUEST_CHANGES)"
        />
        <WorkflowNodePill
          :title="t('nodes.prRejected.title')"
          :desc="t('nodes.prRejected.desc')"
          icon="reject"
          tone="danger"
          :active="store.isNodeActive(WORKFLOW_NODES.PR_REJECTED)"
        />
        <WorkflowNodePill
          :title="t('nodes.returnToDeveloper.title')"
          :desc="t('nodes.returnToDeveloper.desc')"
          icon="return"
          tone="danger"
          :active="store.isNodeActive(WORKFLOW_NODES.RETURN_TO_DEVELOPER)"
        />
        <WorkflowNodePill
          :title="t('nodes.fixCodePush.title')"
          :desc="t('nodes.fixCodePush.desc')"
          icon="push"
          tone="amber"
          :active="store.isNodeActive(WORKFLOW_NODES.FIX_CODE_PUSH)"
        />
      </div>
      <div class="resp-rounds">
        <button
          v-for="round in REVIEW_ROUNDS"
          :key="`m-${round.key}`"
          type="button"
          class="resp-round-btn"
          :class="`is-${getRoundState(round.id)}`"
          @click="store.jumpToRound(round.id)"
        >
          <WorkflowIcon
            :name="getRoundState(round.id) === 'passed' ? 'check' : 'return'"
            :size="13"
          />
          <span>{{ t(round.labelKey) }}</span>
        </button>
      </div>
    </div>

    <!-- STEP 03B: APPROVED / GREEN -->
    <div class="resp-card resp-card--green">
      <div class="resp-card__head">
        <span class="step-badge step-badge--green">03B</span>
        <span>{{ t('sections.branchPassed') }}</span>
      </div>
      <div class="resp-grid resp-grid--three">
        <WorkflowNodePill
          :title="t('nodes.approved.title')"
          :desc="t('nodes.approved.desc')"
          icon="check"
          tone="emerald"
          :dimmed="!store.isMerged && store.currentStep.phase !== 'approved'"
          :active="store.isNodeActive(WORKFLOW_NODES.APPROVED)"
        />
        <WorkflowNodePill
          :title="t('nodes.mergePr.title')"
          :desc="t('nodes.mergePr.desc')"
          icon="merge"
          tone="emerald"
          :dimmed="!store.isMerged && store.currentStep.phase !== 'approved'"
          :active="store.isNodeActive(WORKFLOW_NODES.MERGE_PR)"
        />
        <WorkflowNodePill
          :title="t('nodes.deployedCompleted.title')"
          :desc="t('nodes.deployedCompleted.desc')"
          icon="deploy"
          tone="emerald"
          prominent
          :dimmed="!store.isMerged"
          :active="store.isNodeActive(WORKFLOW_NODES.DEPLOYED_COMPLETED)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.responsive-flow {
  display: flex;
  flex-direction: column;
  gap: rem(12);
  width: 100%;
  padding: rem(4) 0 rem(12);
}

.resp-card {
  display: flex;
  flex-direction: column;
  gap: rem(12);
  padding: rem(14);
  border-radius: $radius-lg;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  box-shadow: var(--shadow-pill);
  width: 100%;
  max-width: 100%;
  overflow: hidden;

  &--hub {
    align-items: center;
    padding-top: rem(18);
  }

  &--warn {
    border-color: rgba($color-orange, 0.35);
  }

  &--green {
    border-color: rgba($color-emerald, 0.35);
  }

  &__head {
    display: flex;
    align-items: center;
    gap: rem(8);
    font-family: $font-mono;
    font-size: rem(11);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--text-secondary);
    align-self: flex-start;
  }
}

.step-badge {
  font-family: $font-mono;
  font-size: rem(10);
  font-weight: 700;
  padding: rem(2) rem(7);
  border-radius: $radius-sm;
  background: rgba($color-blue, 0.14);
  color: $color-blue;

  &--indigo {
    background: rgba($color-indigo, 0.15);
    color: $color-indigo;
  }

  &--green {
    background: rgba($color-emerald, 0.15);
    color: $color-emerald;
  }

  &--warn {
    background: rgba($color-orange, 0.16);
    color: $color-orange;
  }
}

.resp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: rem(10);

  &--three {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @include mobile-sm {
    grid-template-columns: 1fr;
  }
}

.resp-connector {
  display: flex;
  flex-wrap: wrap;
  gap: rem(8);
  justify-content: center;
}

.resp-hub-wrap {
  padding: rem(44) 0 rem(8);
  display: flex;
  justify-content: center;
  width: 100%;

  @media (max-width: 420px) {
    transform: scale(0.86);
    padding: rem(34) 0 0;
  }
}

.resp-arrow {
  text-align: center;
  font-family: $font-mono;
  font-size: rem(18);
  font-weight: 700;
  color: $color-blue;
  line-height: 1;
}

.resp-rounds {
  display: flex;
  flex-wrap: wrap;
  gap: rem(8);
  padding-top: rem(4);
}

.resp-round-btn {
  display: inline-flex;
  align-items: center;
  gap: rem(6);
  padding: rem(6) rem(12);
  border-radius: $radius-pill;
  border: 1.5px solid var(--border-subtle);
  background: var(--bg-pill);
  font-family: $font-mono;
  font-size: rem(10.5);
  font-weight: 700;
  color: var(--text-primary);
  cursor: pointer;

  &.is-current {
    border-color: $color-blue;
    color: $color-blue;
  }

  &.is-failed {
    border-color: $color-orange;
    color: $color-orange;
  }

  &.is-passed {
    border-color: $color-emerald;
    color: $color-emerald;
  }
}
</style>

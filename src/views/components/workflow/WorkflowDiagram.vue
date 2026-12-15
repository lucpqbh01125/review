<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import {
  buildWorkflowEdges,
  REVIEW_ROUNDS,
  WORKFLOW_BADGES,
  WORKFLOW_CANVAS,
  WORKFLOW_NODES,
  WORKFLOW_ROUND_POSITIONS
} from '@/constants'
import { useWorkflowStore } from '@/stores'

import ReviewEngineHub from './ReviewEngineHub.vue'
import WorkflowNodePill from './WorkflowNodePill.vue'
import WorkflowResponsiveView from './WorkflowResponsiveView.vue'
import WorkflowStatusBadge from './WorkflowStatusBadge.vue'

const { t } = useI18n()
const store = useWorkflowStore()

const wrapperRef = ref(null)
const containerWidth = ref(WORKFLOW_CANVAS.WIDTH)
let resizeObserver = null

const updateWidth = () => {
  if (!wrapperRef.value) {
    return
  }
  containerWidth.value = wrapperRef.value.clientWidth || WORKFLOW_CANVAS.WIDTH
}

onMounted(() => {
  updateWidth()
  if (typeof ResizeObserver !== 'undefined' && wrapperRef.value) {
    resizeObserver = new ResizeObserver(updateWidth)
    resizeObserver.observe(wrapperRef.value)
  }
})

onBeforeUnmount(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
})

const isCompactViewport = computed(() => containerWidth.value < WORKFLOW_CANVAS.COMPACT_BREAKPOINT)
const scale = computed(() => Math.min(1, containerWidth.value / WORKFLOW_CANVAS.WIDTH))

const stageWrapperStyle = computed(() => ({
  height: `${Math.round(WORKFLOW_CANVAS.HEIGHT * scale.value)}px`
}))

const stageStyle = computed(() => ({
  width: `${WORKFLOW_CANVAS.WIDTH}px`,
  height: `${WORKFLOW_CANVAS.HEIGHT}px`,
  transform: `scale(${scale.value})`
}))

const edges = computed(() => buildWorkflowEdges())

const getRoundState = (roundId) => {
  if (store.isMerged && roundId === 4) {
    return 'passed'
  }
  if (store.failedRounds.includes(roundId)) {
    return 'failed'
  }
  if (store.currentRound === roundId) {
    return 'current'
  }
  return 'idle'
}

const getPacketColor = (tone) => {
  const map = {
    success: '#22c55e',
    danger: '#ef4444',
    warning: '#f97316',
    amber: '#f97316',
    purple: '#6366f1'
  }
  return map[tone] || '#3b82f6'
}
</script>

<template>
  <div
    ref="wrapperRef"
    class="diagram-root"
  >
    <!-- DESKTOP PANORAMIC VIEW (>= 1024px) -->
    <div
      v-if="!isCompactViewport"
      class="diagram-shell"
      :style="stageWrapperStyle"
    >
      <div
        class="diagram-stage"
        :style="stageStyle"
      >
        <!-- Section Headers -->
        <div
          class="section-tag"
          style="left: 24px; top: 24px"
        >
          <span class="section-tag__step">01</span>
          {{ t('sections.developer') }}
        </div>

        <div
          class="section-tag section-tag--center"
          style="left: 668px; top: 24px"
        >
          <span class="section-tag__step section-tag__step--indigo">02</span>
          {{ t('sections.reviewEngine') }}
        </div>

        <div
          class="section-tag section-tag--green"
          style="left: 888px; top: 24px"
        >
          <span class="section-tag__step section-tag__step--green">03B</span>
          {{ t('sections.branchPassed') }}
        </div>

        <div
          class="section-tag section-tag--warn"
          style="left: 904px; top: 266px"
        >
          <span class="section-tag__step section-tag__step--warn">03A</span>
          {{ t('sections.branchFailed') }}
        </div>

        <!-- SVG Curves + Directional Arrows + Animated Glowing PR Packets -->
        <svg
          class="diagram-svg"
          :viewBox="`0 0 ${WORKFLOW_CANVAS.WIDTH} ${WORKFLOW_CANVAS.HEIGHT}`"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter
              id="glow-packet"
              x="-60%"
              y="-60%"
              width="220%"
              height="220%"
            >
              <feGaussianBlur
                stdDeviation="3.5"
                result="blur"
              />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <marker
              id="arrow-blue"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5 z"
                fill="#3b82f6"
                fill-opacity="0.7"
              />
            </marker>

            <marker
              id="arrow-warning"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5 z"
                fill="#ea580c"
              />
            </marker>

            <marker
              id="arrow-danger"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5 z"
                fill="#dc2626"
              />
            </marker>

            <marker
              id="arrow-success"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5 z"
                fill="#16a34a"
              />
            </marker>
          </defs>

          <g>
            <path
              v-for="edge in edges"
              :key="`base-${edge.id}`"
              :d="edge.d"
              class="edge-base"
              :class="[
                `edge-base--${edge.tone}`,
                { 'is-loop': edge.isLoop, 'is-active': store.isEdgeActive(edge.id) }
              ]"
              :marker-end="edge.marker ? `url(#arrow-${edge.marker})` : undefined"
            />
          </g>

          <g filter="url(#glow-packet)">
            <path
              v-for="edge in edges"
              :key="`beam-${edge.id}`"
              :d="edge.d"
              class="edge-beam"
              :class="[`edge-beam--${edge.tone}`, { 'is-active': store.isEdgeActive(edge.id) }]"
            />
          </g>

          <g filter="url(#glow-packet)">
            <template
              v-for="edge in edges"
              :key="`pkt-${edge.id}`"
            >
              <circle
                v-if="store.isEdgeActive(edge.id)"
                r="5.5"
                :fill="getPacketColor(edge.tone)"
                stroke="#ffffff"
                stroke-width="2"
              >
                <animateMotion
                  :dur="edge.isLoop ? '1.9s' : '1.15s'"
                  repeatCount="indefinite"
                  :path="edge.d"
                />
              </circle>
            </template>
          </g>
        </svg>

        <!-- LEFT COLUMN: DEVELOPER INPUT NODES -->
        <div
          class="node-pos"
          style="left: 24px; top: 90px; width: 192px"
        >
          <WorkflowNodePill
            :title="t('nodes.createBranch.title')"
            :desc="t('nodes.createBranch.desc')"
            icon="branch"
            tone="blue"
            compact
            :active="store.isNodeActive(WORKFLOW_NODES.CREATE_BRANCH)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 24px; top: 174px; width: 192px"
        >
          <WorkflowNodePill
            :title="t('nodes.writeCode.title')"
            :desc="t('nodes.writeCode.desc')"
            icon="code"
            tone="indigo"
            compact
            :active="store.isNodeActive(WORKFLOW_NODES.WRITE_CODE)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 24px; top: 258px; width: 192px"
        >
          <WorkflowNodePill
            :title="t('nodes.fixBug.title')"
            :desc="t('nodes.fixBug.desc')"
            icon="wrench"
            tone="emerald"
            compact
            :active="store.isNodeActive(WORKFLOW_NODES.FIX_BUG)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 24px; top: 342px; width: 192px"
        >
          <WorkflowNodePill
            :title="t('nodes.createBug.title')"
            :desc="t('nodes.createBug.desc')"
            icon="bug"
            tone="amber"
            compact
            :active="store.isNodeActive(WORKFLOW_NODES.CREATE_BUG)"
          />
        </div>

        <!-- CONVERGENCE NODE: SUBMIT PULL REQUEST -->
        <div
          class="node-pos"
          style="left: 286px; top: 220px; width: 192px"
        >
          <WorkflowNodePill
            :title="t('nodes.submitPr.title')"
            :desc="t('nodes.submitPr.desc')"
            icon="pr"
            tone="blue"
            prominent
            :active="store.isNodeActive(WORKFLOW_NODES.SUBMIT_PR)"
          />
        </div>

        <!-- CENTER HUB: CODE REVIEW ENGINE -->
        <div
          class="node-pos"
          style="left: 534px; top: 112px"
        >
          <ReviewEngineHub
            :active-nodes="store.activeNodes"
            :current-round="store.currentRound"
            :phase="store.currentStep.phase"
            :is-merged="store.isMerged"
          />
        </div>

        <!-- RIGHT BRANCH 2: PASSED / GREEN -->
        <div
          class="node-pos"
          style="left: 888px; top: 90px; width: 168px"
        >
          <WorkflowNodePill
            :title="t('nodes.approved.title')"
            :desc="t('nodes.approved.desc')"
            icon="check"
            tone="emerald"
            :dimmed="!store.isMerged && store.currentStep.phase !== 'approved'"
            :active="store.isNodeActive(WORKFLOW_NODES.APPROVED)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 1106px; top: 90px; width: 226px"
        >
          <WorkflowNodePill
            :title="t('nodes.mergePr.title')"
            :desc="t('nodes.mergePr.desc')"
            icon="merge"
            tone="emerald"
            :dimmed="!store.isMerged && store.currentStep.phase !== 'approved'"
            :active="store.isNodeActive(WORKFLOW_NODES.MERGE_PR)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 1106px; top: 176px; width: 226px"
        >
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

        <!-- RIGHT BRANCH 1: FAILED / REQUEST CHANGES -->
        <div
          class="node-pos"
          style="left: 904px; top: 300px; width: 198px"
        >
          <WorkflowNodePill
            :title="t('nodes.requestChanges.title')"
            :desc="t('nodes.requestChanges.desc')"
            icon="changes"
            tone="amber"
            :active="store.isNodeActive(WORKFLOW_NODES.REQUEST_CHANGES)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 1144px; top: 300px; width: 192px"
        >
          <WorkflowNodePill
            :title="t('nodes.prRejected.title')"
            :desc="t('nodes.prRejected.desc')"
            icon="reject"
            tone="danger"
            :active="store.isNodeActive(WORKFLOW_NODES.PR_REJECTED)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 1118px; top: 386px; width: 218px"
        >
          <WorkflowNodePill
            :title="t('nodes.returnToDeveloper.title')"
            :desc="t('nodes.returnToDeveloper.desc')"
            icon="return"
            tone="danger"
            :active="store.isNodeActive(WORKFLOW_NODES.RETURN_TO_DEVELOPER)"
          />
        </div>

        <div
          class="node-pos"
          style="left: 864px; top: 386px; width: 216px"
        >
          <WorkflowNodePill
            :title="t('nodes.fixCodePush.title')"
            :desc="t('nodes.fixCodePush.desc')"
            icon="push"
            tone="amber"
            :active="store.isNodeActive(WORKFLOW_NODES.FIX_CODE_PUSH)"
          />
        </div>

        <!-- FLOATING STATUS BADGES -->
        <div
          class="badge-pos"
          style="left: 256px; top: 142px"
        >
          <WorkflowStatusBadge
            :label="t('badges.codePushed')"
            variant="success"
            :active="store.isBadgeActive(WORKFLOW_BADGES.CODE_PUSHED)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 256px; top: 334px"
        >
          <WorkflowStatusBadge
            :label="t('badges.prReopened')"
            variant="purple"
            :active="store.isBadgeActive(WORKFLOW_BADGES.PR_REOPENED)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 446px; top: 184px"
        >
          <WorkflowStatusBadge
            :label="t('badges.reviewStarted')"
            variant="info"
            :active="store.isBadgeActive(WORKFLOW_BADGES.REVIEW_STARTED)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 798px; top: 136px"
        >
          <WorkflowStatusBadge
            :label="t('badges.approvalPending')"
            variant="purple"
            :active="store.isBadgeActive(WORKFLOW_BADGES.APPROVAL_PENDING)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 942px; top: 188px"
        >
          <WorkflowStatusBadge
            :label="t('badges.finallyMerged')"
            variant="success"
            :active="store.isBadgeActive(WORKFLOW_BADGES.FINALLY_MERGED)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 764px; top: 344px"
        >
          <WorkflowStatusBadge
            :label="t('badges.bugDetected')"
            variant="danger"
            :active="store.isBadgeActive(WORKFLOW_BADGES.BUG_DETECTED)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 1034px; top: 458px"
        >
          <WorkflowStatusBadge
            :label="t('badges.changesRequested')"
            variant="danger"
            :active="store.isBadgeActive(WORKFLOW_BADGES.CHANGES_REQUESTED)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 650px; top: 458px"
        >
          <WorkflowStatusBadge
            :label="t('badges.fixAgain')"
            variant="warning"
            :active="store.isBadgeActive(WORKFLOW_BADGES.FIX_AGAIN)"
          />
        </div>

        <div
          class="badge-pos"
          style="left: 178px; top: 458px"
        >
          <WorkflowStatusBadge
            :label="t('badges.reviewAgain')"
            variant="warning"
            :active="store.isBadgeActive(WORKFLOW_BADGES.REVIEW_AGAIN)"
          />
        </div>

        <!-- 4 REVIEW ROUND CHECKPOINTS ON RETURN LOOP -->
        <div
          class="loop-caption"
          style="left: 680px; top: 562px"
        >
          ↺ {{ t('rounds.loopTitle') }} · PR #404
        </div>

        <button
          v-for="(round, idx) in REVIEW_ROUNDS"
          :key="round.key"
          type="button"
          class="round-chip"
          :class="`is-${getRoundState(round.id)}`"
          :style="{
            left: `${WORKFLOW_ROUND_POSITIONS[idx].x}px`,
            top: `${WORKFLOW_ROUND_POSITIONS[idx].y}px`
          }"
          @click="store.jumpToRound(round.id)"
        >
          <span class="round-chip__dot"></span>
          <span class="round-chip__title">{{ t(round.labelKey) }}</span>
          <span class="round-chip__meta">
            {{
              getRoundState(round.id) === 'passed'
                ? t('badges.finallyMerged')
                : getRoundState(round.id) === 'failed'
                  ? t('badges.changesRequested')
                  : t(round.statusKey)
            }}
          </span>
        </button>
      </div>
    </div>

    <!-- RESPONSIVE MOBILE / TABLET VERTICAL ARCHITECTURE (< 1024px) -->
    <WorkflowResponsiveView
      v-else
      :get-round-state="getRoundState"
    />
  </div>
</template>

<style scoped lang="scss">
.diagram-root {
  width: 100%;
  max-width: rem(1360);
}

.diagram-shell {
  width: 100%;
  position: relative;
  overflow: hidden;
}

.diagram-stage {
  position: relative;
  transform-origin: top left;
}

.diagram-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.section-tag {
  position: absolute;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: rem(8);
  font-family: $font-mono;
  font-size: rem(11);
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--text-secondary);
  text-transform: uppercase;

  &--center {
    transform: translateX(-50%);
  }

  &--green {
    color: $color-emerald;
  }

  &--warn {
    color: $color-orange;
  }

  &__step {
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
}

.edge-base {
  stroke: var(--edge-base);
  stroke-width: 2;
  stroke-linecap: round;
  transition: stroke 0.3s ease;

  &.is-loop {
    stroke-width: 2.2;
    stroke-dasharray: 7 5;
  }

  &.is-active {
    &.edge-base--blue {
      stroke: rgba($color-blue, 0.55);
      stroke-width: 2.4;
    }

    &.edge-base--success {
      stroke: rgba($color-emerald, 0.65);
      stroke-width: 2.6;
    }

    &.edge-base--danger {
      stroke: rgba($color-danger, 0.55);
      stroke-width: 2.4;
    }

    &.edge-base--warning {
      stroke: rgba($color-orange, 0.6);
      stroke-width: 2.5;
    }

    &.edge-base--purple {
      stroke: rgba($color-indigo, 0.58);
      stroke-width: 2.4;
    }
  }
}

.edge-beam {
  stroke-width: 3.2;
  stroke-linecap: round;
  stroke-dasharray: 84 396;
  opacity: 0;
  transition: opacity 0.25s ease;

  &.is-active {
    opacity: 1;
    animation: dashFlow 1.6s linear infinite;
  }

  &--blue {
    stroke: #3b82f6;
  }

  &--amber,
  &--warning {
    stroke: #f97316;
  }

  &--danger {
    stroke: #ef4444;
  }

  &--success {
    stroke: #22c55e;
  }

  &--purple {
    stroke: #6366f1;
  }
}

.node-pos {
  position: absolute;
  z-index: 4;
}

.badge-pos {
  position: absolute;
  z-index: 6;
}

.loop-caption {
  position: absolute;
  transform: translateX(-50%);
  z-index: 5;
  font-family: $font-mono;
  font-size: rem(11);
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--text-muted);
  text-transform: uppercase;
  white-space: nowrap;
}

.round-chip {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 7;
  display: inline-flex;
  align-items: center;
  gap: rem(7);
  padding: rem(6) rem(12);
  border-radius: $radius-pill;
  border: 1.5px solid var(--border-subtle);
  background: var(--bg-pill);
  cursor: pointer;
  @include transition(0.28s);
  box-shadow: var(--shadow-pill);

  &:hover {
    border-color: $color-blue;
    transform: translate(-50%, -56%);
  }

  &__dot {
    width: rem(8);
    height: rem(8);
    border-radius: 50%;
    background: var(--border-strong);
  }

  &__title {
    font-family: $font-mono;
    font-size: rem(10.5);
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--text-primary);
  }

  &__meta {
    font-family: $font-mono;
    font-size: rem(9);
    font-weight: 600;
    padding: rem(2) rem(6);
    border-radius: $radius-pill;
    background: rgba(148, 163, 184, 0.14);
    color: var(--text-muted);
  }

  &.is-current {
    border-color: $color-blue;
    background: var(--bg-pill-active);
    box-shadow:
      0 0 0 rem(3) rgba($color-blue, 0.16),
      0 rem(6) rem(18) rgba($color-blue, 0.22);

    .round-chip__dot {
      background: $color-blue;
      animation: pulseGlow 1.3s ease-in-out infinite;
    }

    .round-chip__meta {
      background: rgba($color-blue, 0.14);
      color: $color-blue;
    }
  }

  &.is-failed {
    border-color: rgba($color-orange, 0.65);

    .round-chip__dot {
      background: $color-orange;
    }

    .round-chip__meta {
      background: rgba($color-orange, 0.14);
      color: $color-orange;
    }
  }

  &.is-passed {
    border-color: $color-emerald;
    background: rgba($color-emerald, 0.09);

    .round-chip__dot {
      background: $color-emerald;
    }

    .round-chip__meta {
      background: rgba($color-emerald, 0.16);
      color: $color-emerald;
    }
  }
}
</style>

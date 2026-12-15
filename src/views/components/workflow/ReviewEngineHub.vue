<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { WORKFLOW_NODES } from '@/constants'

import WorkflowIcon from './WorkflowIcon.vue'

const props = defineProps({
  activeNodes: {
    type: Object,
    required: true
  },
  currentRound: {
    type: Number,
    default: 1
  },
  phase: {
    type: String,
    default: 'developer'
  },
  isMerged: {
    type: Boolean,
    default: false
  }
})

const { t, locale } = useI18n()

const hasNode = (set, id) => Boolean(set && typeof set.has === 'function' && set.has(id))

const reviewerBubble = computed(() => {
  const isVi = locale.value === 'vi'
  if (props.isMerged || props.phase === 'approved' || props.phase === 'deployed') {
    return {
      text: isVi ? 'LGTM! Cho merge luôn!' : 'LGTM! Ship it!',
      tone: 'success'
    }
  }
  if (props.phase === 'rejected' || props.phase === 'loopback') {
    return {
      text: isVi ? `Trả về sửa lần ${props.currentRound}!` : `Changes requested #${props.currentRound}!`,
      tone: 'danger'
    }
  }
  if (props.phase === 'pending') {
    return {
      text: isVi ? 'Đang cân nhắc Approve...' : 'Hovering Approve...',
      tone: 'indigo'
    }
  }
  if (props.phase === 'review') {
    return {
      text: isVi ? `Đang soi PR #404 (Vòng ${props.currentRound})...` : `Inspecting PR #404 (R${props.currentRound})...`,
      tone: 'indigo'
    }
  }
  return {
    text: isVi ? 'Chờ PR #404 gửi lên...' : 'Waiting for PR #404...',
    tone: 'idle'
  }
})
</script>

<template>
  <div class="review-hub">
    <!-- Live Reviewer Status Bubble so viewer immediately understands what's happening -->
    <div
      class="reviewer-bubble"
      :class="`reviewer-bubble--${reviewerBubble.tone}`"
    >
      <span class="reviewer-bubble__dot"></span>
      <span>{{ reviewerBubble.text }}</span>
    </div>

    <!-- Ambient radial luminous blue halo matching reference image -->
    <div
      class="review-hub__halo"
      :class="{ 'is-merged': isMerged, 'is-rejected': phase === 'rejected' || phase === 'loopback' }"
    ></div>

    <!-- Rotated 2x2 Dark Navy Diamond Grid -->
    <div class="review-hub__diamond">
      <!-- TOP QUADRANT: ANH TÔI REVIEW (Most prominent!) -->
      <div
        class="hub-tile hub-tile--top hub-tile--featured"
        :class="{ 'is-active': hasNode(activeNodes, WORKFLOW_NODES.ANH_TOI_REVIEW) }"
      >
        <div class="hub-tile__inner">
          <div class="reviewer-avatar">
            <WorkflowIcon
              name="reviewer"
              :size="16"
            />
          </div>
          <span class="hub-tile__label hub-tile__label--featured">
            {{ t('nodes.anhToiReview.title') }}
          </span>
        </div>
      </div>

      <!-- RIGHT QUADRANT: APPROVAL GATE -->
      <div
        class="hub-tile hub-tile--right"
        :class="{
          'is-active': hasNode(activeNodes, WORKFLOW_NODES.APPROVAL_GATE),
          'is-approved': isMerged
        }"
      >
        <div class="hub-tile__inner">
          <span class="hub-tile__label">{{ t('nodes.approvalGate.title') }}</span>
        </div>
      </div>

      <!-- LEFT QUADRANT: PULL REQUEST -->
      <div
        class="hub-tile hub-tile--left"
        :class="{ 'is-active': hasNode(activeNodes, WORKFLOW_NODES.PULL_REQUEST) }"
      >
        <div class="hub-tile__inner">
          <span class="hub-tile__label">{{ t('nodes.pullRequest.title') }}</span>
        </div>
      </div>

      <!-- BOTTOM QUADRANT: CODE INSPECTION -->
      <div
        class="hub-tile hub-tile--bottom"
        :class="{ 'is-active': hasNode(activeNodes, WORKFLOW_NODES.CODE_INSPECTION) }"
      >
        <div class="hub-tile__inner">
          <span class="hub-tile__label">{{ t('nodes.codeInspection.title') }}</span>
        </div>
      </div>
    </div>

    <!-- Center Glowing Circular Core matching reference image -->
    <div
      class="review-hub__core"
      :class="{
        'is-reviewing': hasNode(activeNodes, WORKFLOW_NODES.ANH_TOI_REVIEW),
        'is-merged': isMerged,
        'is-rejected': phase === 'rejected' || phase === 'loopback'
      }"
    >
      <div class="core-ring"></div>
      <div class="core-inner">
        <WorkflowIcon
          :name="isMerged ? 'check' : 'search'"
          :size="20"
        />
        <span class="core-round">{{ isMerged ? 'LGTM' : `R0${currentRound}` }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.review-hub {
  position: relative;
  width: rem(268);
  height: rem(268);
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;

  &__halo {
    position: absolute;
    inset: rem(-64);
    border-radius: 50%;
    background: radial-gradient(
      circle,
      var(--hub-glow-inner) 0%,
      var(--hub-glow-outer) 45%,
      transparent 72%
    );
    filter: blur(20px);
    pointer-events: none;
    transition: background 0.45s ease;

    &.is-merged {
      background: radial-gradient(
        circle,
        rgba($color-emerald-soft, 0.4) 0%,
        rgba($color-emerald, 0.14) 46%,
        transparent 72%
      );
    }

    &.is-rejected {
      background: radial-gradient(
        circle,
        rgba($color-orange, 0.34) 0%,
        rgba($color-danger, 0.12) 46%,
        transparent 72%
      );
    }
  }

  &__diamond {
    position: relative;
    width: rem(194);
    height: rem(194);
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: rem(7);
    transform: rotate(45deg);
    z-index: 2;
  }

  &__core {
    position: absolute;
    z-index: 5;
    width: rem(64);
    height: rem(64);
    border-radius: 50%;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow:
      0 0 0 rem(4) rgba(255, 255, 255, 0.78),
      0 0 rem(26) rgba($color-blue, 0.55);
    @include transition(0.32s);

    &.is-reviewing {
      box-shadow:
        0 0 0 rem(5) rgba(255, 255, 255, 0.92),
        0 0 rem(34) rgba($color-indigo, 0.85);
      transform: scale(1.07);
    }

    &.is-rejected {
      box-shadow:
        0 0 0 rem(5) rgba(255, 255, 255, 0.9),
        0 0 rem(32) rgba($color-danger, 0.75);

      .core-inner {
        background: linear-gradient(135deg, #ea580c 0%, #dc2626 100%);
      }
    }

    &.is-merged {
      box-shadow:
        0 0 0 rem(5) rgba(255, 255, 255, 0.94),
        0 0 rem(34) rgba($color-emerald, 0.82);

      .core-inner {
        background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%);
      }
    }
  }
}

.reviewer-bubble {
  position: absolute;
  top: rem(-42);
  left: 50%;
  transform: translateX(-50%);
  z-index: 9;
  display: inline-flex;
  align-items: center;
  gap: rem(7);
  padding: rem(5) rem(12);
  border-radius: $radius-pill;
  font-family: $font-mono;
  font-size: rem(10.5);
  font-weight: 700;
  white-space: nowrap;
  background: var(--bg-pill-active);
  border: 1.5px solid var(--border-subtle);
  color: var(--text-primary);
  box-shadow: 0 rem(6) rem(18) rgba(15, 23, 42, 0.12);
  @include transition(0.3s);

  &__dot {
    width: rem(7);
    height: rem(7);
    border-radius: 50%;
    background: var(--text-muted);
  }

  &--indigo {
    border-color: $color-indigo;
    color: $color-indigo;

    .reviewer-bubble__dot {
      background: $color-indigo;
      animation: pulseGlow 1.2s ease-in-out infinite;
    }
  }

  &--danger {
    border-color: $color-danger;
    color: $color-danger;

    .reviewer-bubble__dot {
      background: $color-danger;
    }
  }

  &--success {
    border-color: $color-emerald;
    color: $color-emerald;

    .reviewer-bubble__dot {
      background: $color-emerald;
    }
  }
}

.core-ring {
  position: absolute;
  inset: rem(-4);
  border-radius: 50%;
  border: 2px dashed rgba($color-blue-glow, 0.65);
  animation: spinSlow 14s linear infinite;
}

.core-inner {
  width: rem(52);
  height: rem(52);
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #60a5fa 0%, #2563eb 52%, #1e3a8a 100%);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: rem(1);
  transition: background 0.35s ease;
}

.core-round {
  font-family: $font-mono;
  font-size: rem(8.5);
  font-weight: 700;
  letter-spacing: 0.08em;
}

.hub-tile {
  position: relative;
  border-radius: $radius-md;
  background: linear-gradient(145deg, #1e2140 0%, #15172e 100%);
  border: 1.5px solid rgba(148, 163, 184, 0.18);
  box-shadow: 0 rem(8) rem(22) rgba(15, 23, 42, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  @include transition(0.32s);

  &__inner {
    transform: rotate(-45deg);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    width: rem(118);
    padding: rem(3);
  }

  &__label {
    font-family: $font-mono;
    font-size: rem(9.5);
    font-weight: 700;
    letter-spacing: 0.055em;
    color: #f8fafc;
    line-height: 1.25;

    &--featured {
      color: #93c5fd;
      font-size: rem(10);
    }
  }

  &--top .hub-tile__inner {
    margin: rem(-16) 0 0 rem(-16);
  }

  &--right .hub-tile__inner {
    margin: rem(-12) rem(-16) 0 0;
  }

  &--left .hub-tile__inner {
    margin: rem(12) 0 0 rem(-16);
  }

  &--bottom .hub-tile__inner {
    margin: rem(16) rem(-16) 0 0;
  }

  &--featured {
    background: linear-gradient(145deg, #252b5e 0%, #181c3d 100%);
    border-color: rgba(96, 165, 250, 0.65);
  }

  &.is-active {
    border-color: #60a5fa;
    background: linear-gradient(145deg, #2b3878 0%, #1c2452 100%);
    box-shadow:
      0 0 rem(22) rgba(59, 130, 246, 0.5),
      inset 0 0 rem(18) rgba(96, 165, 250, 0.22);
  }

  &.is-approved {
    border-color: $color-emerald-soft;
    box-shadow: 0 0 rem(22) rgba($color-emerald, 0.5);
  }
}

.reviewer-avatar {
  width: rem(24);
  height: rem(24);
  border-radius: 50%;
  background: rgba(59, 130, 246, 0.26);
  border: 1px solid rgba(147, 197, 253, 0.72);
  color: #dbeafe;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: rem(3);
}
</style>

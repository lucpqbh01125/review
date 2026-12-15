<script setup>
import WorkflowIcon from './WorkflowIcon.vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  desc: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    required: true
  },
  tone: {
    type: String,
    default: 'blue'
  },
  active: {
    type: Boolean,
    default: false
  },
  dimmed: {
    type: Boolean,
    default: false
  },
  prominent: {
    type: Boolean,
    default: false
  },
  compact: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <div
    class="node-pill"
    :class="[
      `node-pill--${tone}`,
      {
        'is-active': active,
        'is-dimmed': dimmed && !active,
        'is-prominent': prominent,
        'is-compact': compact
      }
    ]"
  >
    <span class="node-pill__icon">
      <WorkflowIcon
        :name="icon"
        :size="compact ? 15 : 16"
      />
    </span>
    <div class="node-pill__body">
      <span class="node-pill__title">{{ title }}</span>
      <span
        v-if="desc"
        class="node-pill__desc"
      >
        {{ desc }}
      </span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.node-pill {
  display: inline-flex;
  align-items: center;
  gap: rem(9);
  padding: rem(8) rem(14) rem(8) rem(10);
  border-radius: $radius-pill;
  border: 1.5px solid var(--border-subtle);
  background: var(--bg-pill);
  box-shadow: var(--shadow-pill);
  backdrop-filter: blur(8px);
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  user-select: none;
  white-space: nowrap;
  width: 100%;

  &__icon {
    width: rem(28);
    height: rem(28);
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    @include transition(0.28s);
  }

  &__body {
    display: flex;
    flex-direction: column;
    line-height: 1.18;
    min-width: 0;
  }

  &__title {
    font-family: $font-mono;
    font-size: rem(11);
    font-weight: 700;
    letter-spacing: 0.045em;
    color: var(--text-primary);
    @include ellipsis(1);
  }

  &__desc {
    font-family: $font-sans;
    font-size: rem(10);
    color: var(--text-muted);
    margin-top: rem(2);
    @include ellipsis(1);
  }

  &.is-compact {
    padding: rem(7) rem(12) rem(7) rem(9);
  }

  &.is-prominent {
    border-width: 1.75px;
    padding: rem(9) rem(15) rem(9) rem(10);
  }

  &.is-dimmed {
    opacity: 0.48;
  }

  &--blue .node-pill__icon {
    background: rgba($color-blue, 0.13);
    color: $color-blue;
  }

  &--indigo .node-pill__icon {
    background: rgba($color-indigo, 0.13);
    color: $color-indigo;
  }

  &--emerald .node-pill__icon {
    background: rgba($color-emerald, 0.14);
    color: $color-emerald;
  }

  &--amber .node-pill__icon {
    background: rgba($color-amber, 0.15);
    color: $color-amber;
  }

  &--danger .node-pill__icon {
    background: rgba($color-danger, 0.14);
    color: $color-danger;
  }

  &.is-active {
    opacity: 1;
    background: var(--bg-pill-active);
    transform: translateY(rem(-2)) scale(1.03);

    &.node-pill--blue {
      border-color: $color-blue;
      box-shadow:
        0 0 0 rem(3) rgba($color-blue, 0.16),
        0 rem(8) rem(22) rgba($color-blue, 0.24);
    }

    &.node-pill--indigo {
      border-color: $color-indigo;
      box-shadow:
        0 0 0 rem(3) rgba($color-indigo, 0.16),
        0 rem(8) rem(22) rgba($color-indigo, 0.24);
    }

    &.node-pill--emerald {
      border-color: $color-emerald;
      box-shadow:
        0 0 0 rem(3) rgba($color-emerald, 0.18),
        0 rem(8) rem(24) rgba($color-emerald, 0.26);
    }

    &.node-pill--amber {
      border-color: $color-orange;
      box-shadow:
        0 0 0 rem(3) rgba($color-orange, 0.18),
        0 rem(8) rem(22) rgba($color-orange, 0.24);
    }

    &.node-pill--danger {
      border-color: $color-danger;
      box-shadow:
        0 0 0 rem(3) rgba($color-danger, 0.17),
        0 rem(8) rem(22) rgba($color-danger, 0.24);
    }
  }
}
</style>

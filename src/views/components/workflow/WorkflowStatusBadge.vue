<script setup>
import WorkflowIcon from './WorkflowIcon.vue'

defineProps({
  label: {
    type: String,
    required: true
  },
  variant: {
    type: String,
    default: 'success' // success | warning | danger | info | purple
  },
  active: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <div
    class="status-badge"
    :class="[`status-badge--${variant}`, { 'is-active': active }]"
  >
    <WorkflowIcon
      :name="variant === 'warning' || variant === 'danger' ? 'alert' : 'check'"
      :size="13"
    />
    <span class="status-badge__text">{{ label }}</span>
  </div>
</template>

<style scoped lang="scss">
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: rem(5);
  padding: rem(4) rem(10);
  border-radius: $radius-pill;
  font-family: $font-mono;
  font-size: rem(10);
  font-weight: 600;
  letter-spacing: 0.055em;
  border: 1px solid var(--border-subtle);
  background: var(--bg-pill);
  color: var(--text-muted);
  white-space: nowrap;
  opacity: 0.62;
  @include transition(0.28s);
  box-shadow: 0 rem(2) rem(6) rgba(15, 23, 42, 0.05);

  &.is-active {
    opacity: 1;
    transform: scale(1.06);
  }

  &--success {
    border-color: rgba($color-emerald, 0.48);
    color: $color-emerald;
    background: rgba($color-emerald, 0.07);

    &.is-active {
      border-color: $color-emerald;
      background: rgba($color-emerald, 0.14);
      box-shadow: 0 0 rem(14) rgba($color-emerald, 0.28);
    }
  }

  &--warning {
    border-color: rgba($color-orange, 0.55);
    color: $color-orange;
    background: rgba($color-orange, 0.07);

    &.is-active {
      border-color: $color-orange;
      background: rgba($color-orange, 0.14);
      box-shadow: 0 0 rem(14) rgba($color-orange, 0.28);
    }
  }

  &--danger {
    border-color: rgba($color-danger, 0.55);
    color: $color-danger;
    background: rgba($color-danger, 0.08);

    &.is-active {
      border-color: $color-danger;
      background: rgba($color-danger, 0.16);
      box-shadow: 0 0 rem(14) rgba($color-danger, 0.3);
    }
  }

  &--info {
    border-color: rgba($color-blue, 0.45);
    color: $color-blue;
    background: rgba($color-blue, 0.07);

    &.is-active {
      border-color: $color-blue;
      background: rgba($color-blue, 0.14);
      box-shadow: 0 0 rem(14) rgba($color-blue, 0.28);
    }
  }

  &--purple {
    border-color: rgba($color-indigo, 0.48);
    color: $color-indigo;
    background: rgba($color-indigo, 0.07);

    &.is-active {
      border-color: $color-indigo;
      background: rgba($color-indigo, 0.14);
      box-shadow: 0 0 rem(14) rgba($color-indigo, 0.28);
    }
  }
}
</style>

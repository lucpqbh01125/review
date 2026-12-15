<script setup>
import { useI18n } from 'vue-i18n'
import { RouterView } from 'vue-router'

import { Locale, STORAGE_KEYS } from '@/constants'
import { StorageService } from '@/services'
import { useWorkflowStore } from '@/stores'

const { t, locale } = useI18n()
const store = useWorkflowStore()

const toggleLocale = () => {
  const next = locale.value === Locale.VI ? Locale.EN : Locale.VI
  locale.value = next
  StorageService.set(STORAGE_KEYS.LOCALE, next)
}
</script>

<template>
  <div class="main-layout">
    <header class="main-layout__header">
      <div class="main-layout__brand">
        <span
          class="brand-dot"
          :class="{ 'is-paused': !store.isPlaying }"
        ></span>
        <div class="brand-text">
          <span class="brand-title">{{ t('app.title') }}</span>
          <span class="brand-sep">/</span>
          <span class="brand-sub">{{ t('app.subtitle') }}</span>
        </div>
        <span class="pr-chip">{{ t('app.prTag') }}</span>
      </div>

      <div class="main-layout__controls">
        <span
          class="status-pill"
          :class="{ 'is-live': store.isPlaying }"
        >
          <span class="status-pill__dot"></span>
          {{ store.isPlaying ? t('app.live') : t('app.paused') }}
        </span>

        <button
          type="button"
          class="ctrl-btn"
          @click="store.togglePlay"
        >
          {{ store.isPlaying ? t('app.pause') : t('app.play') }}
        </button>

        <button
          type="button"
          class="ctrl-btn"
          @click="store.cycleSpeed"
        >
          {{ store.speed }}x
        </button>

        <button
          type="button"
          class="ctrl-btn"
          @click="store.restart"
        >
          {{ t('app.restart') }}
        </button>

        <button
          type="button"
          class="ctrl-btn"
          @click="store.toggleTheme"
        >
          {{ store.theme === 'light' ? t('app.themeDark') : t('app.themeLight') }}
        </button>

        <button
          type="button"
          class="ctrl-btn ctrl-btn--lang"
          @click="toggleLocale"
        >
          {{ locale.toUpperCase() }}
        </button>
      </div>
    </header>

    <main class="main-layout__content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped lang="scss">
.main-layout {
  min-height: 100vh;
  width: 100%;
  max-width: 100vw;
  overflow-x: clip;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-canvas);
  background-image: radial-gradient(var(--grid-dot) 1px, transparent 1px);
  background-size: rem(26) rem(26);

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: rem(10) rem(16);
    padding: rem(10) rem(24);
    border-bottom: 1px solid var(--border-subtle);
    background: var(--bg-surface);
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 30;
    flex-wrap: wrap;
    width: 100%;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: rem(10);
    flex-wrap: wrap;
    min-width: 0;
  }

  &__controls {
    display: flex;
    align-items: center;
    gap: rem(6);
    flex-wrap: wrap;
  }

  &__content {
    flex: 1;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: rem(10) rem(16) rem(14);
  }

  @include mobile {
    &__header {
      padding: rem(10) rem(12);
      gap: rem(8);
    }

    &__content {
      padding: rem(10) rem(12) rem(18);
      justify-content: flex-start;
    }
  }
}

.brand-dot {
  width: rem(10);
  height: rem(10);
  border-radius: 50%;
  background: $color-blue;
  box-shadow: 0 0 rem(12) rgba($color-blue, 0.75);
  animation: pulseGlow 2s ease-in-out infinite;

  &.is-paused {
    background: $color-amber;
    box-shadow: 0 0 rem(10) rgba($color-amber, 0.5);
    animation: none;
  }
}

.brand-text {
  display: flex;
  align-items: center;
  gap: rem(6);
  flex-wrap: wrap;
  font-family: $font-mono;
  font-size: rem(12.5);
  letter-spacing: 0.05em;

  @include mobile-sm {
    font-size: rem(11.5);
  }
}

.brand-title {
  font-weight: 700;
  color: var(--text-primary);
}

.brand-sep {
  color: var(--text-muted);
}

.brand-sub {
  font-weight: 500;
  color: var(--text-secondary);
}

.pr-chip {
  font-family: $font-mono;
  font-size: rem(11);
  font-weight: 600;
  padding: rem(4) rem(10);
  border-radius: $radius-pill;
  border: 1px solid rgba($color-blue, 0.35);
  background: rgba($color-blue, 0.08);
  color: $color-blue;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: rem(6);
  font-family: $font-mono;
  font-size: rem(11);
  font-weight: 600;
  padding: rem(5) rem(11);
  border-radius: $radius-pill;
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
  background: var(--bg-pill);

  &__dot {
    width: rem(7);
    height: rem(7);
    border-radius: 50%;
    background: var(--text-muted);
  }

  &.is-live {
    border-color: rgba($color-emerald, 0.45);
    color: $color-emerald;
    background: rgba($color-emerald, 0.08);

    .status-pill__dot {
      background: $color-emerald;
      box-shadow: 0 0 rem(8) rgba($color-emerald, 0.8);
      animation: pulseGlow 1.5s ease-in-out infinite;
    }
  }
}
</style>

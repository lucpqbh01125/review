export const getStorageItem = (key, fallback = null) => {
  if (typeof window === 'undefined') {
    return fallback
  }
  try {
    const value = window.localStorage.getItem(key)
    return value !== null ? value : fallback
  } catch {
    return fallback
  }
}

export const setStorageItem = (key, value) => {
  if (typeof window === 'undefined') {
    return
  }
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export const clamp = (val, min, max) => Math.min(Math.max(val, min), max)

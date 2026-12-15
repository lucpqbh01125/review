import { getStorageItem, setStorageItem } from '@/utils'

export const StorageService = {
  get(key, fallback = null) {
    return getStorageItem(key, fallback)
  },

  set(key, value) {
    setStorageItem(key, value)
  }
}

export default StorageService

import { createI18n } from 'vue-i18n'

import { Locale, STORAGE_KEYS } from '@/constants'

export const I18n = {
  instance: null
}

const loadLocaleMessages = () => {
  const locales = import.meta.glob('../locales/*.json', { eager: true })
  const messages = {}
  Object.keys(locales).forEach((key) => {
    const matched = key.match(/([A-Za-z0-9-_]+)\.json$/i)
    if (matched && matched.length > 1) {
      const locale = matched[1]
      messages[locale] = locales[key].default
    }
  })
  return messages
}

const getInitialLocale = () => {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(STORAGE_KEYS.LOCALE)
    if (saved === Locale.VI || saved === Locale.EN) {
      return saved
    }
  }
  return import.meta.env.VITE_I18N_LOCALE || Locale.DEFAULT_LOCALE
}

I18n.install = (app) => {
  const i18n = createI18n({
    legacy: false,
    locale: getInitialLocale(),
    fallbackLocale: import.meta.env.VITE_I18N_FALLBACK_LOCALE || Locale.DEFAULT_LOCALE,
    messages: loadLocaleMessages()
  })

  I18n.instance = i18n
  app.use(i18n)
}

export default I18n

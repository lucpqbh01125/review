import '@/assets/scss/common.scss'

import { createPinia } from 'pinia'
import { createApp } from 'vue'

import { I18n } from '@/plugins'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(I18n)

app.mount('#app')

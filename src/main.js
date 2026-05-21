import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import { createPinia } from 'pinia'

const pinia = createPinia()

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
})


//Emitter Config
import mitt from 'mitt'
export const Emitter = mitt()

const app = createApp(App)

app.provide("Emitter" ,Emitter)
app.use(router)
app.use(vuetify)
app.use(pinia)
app.mount('#app')



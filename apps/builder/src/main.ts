import './style.css'

import { createApp } from 'vue'

import App from './App.vue'
import router from './router'

console.log('Hello from main.ts')

const app = createApp(App)
app.use(router)
app.mount('#app')

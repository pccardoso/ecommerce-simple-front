import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/main.css'
import http from './services/http'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()

app.config.globalProperties.$http = http;

app.use(router)
app.use(pinia)
app.mount('#app')

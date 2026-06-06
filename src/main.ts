import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// IMPORT CSS VUE3-TOASTIFY
import 'vue3-toastify/dist/index.css'

const app = createApp(App)
app.use(router)
app.mount('#app')
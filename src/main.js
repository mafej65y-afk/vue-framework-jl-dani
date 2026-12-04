import { createApp } from 'vue'
import './estilos.css'
import App from './App.vue'
import { router } from './router.js'

// use(router) activa las rutas: sin esto <RouterView> y <RouterLink> no funcionan
createApp(App).use(router).mount('#app')
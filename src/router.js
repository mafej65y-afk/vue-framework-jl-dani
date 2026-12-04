import { createRouter, createWebHistory } from 'vue-router'
import VistaGastos from './vistas/VistaGastos.vue'
import VistaEstadisticas from './vistas/VistaEstadisticas.vue'

// Rutas de la web: cada dirección muestra una vista distinta dentro de <RouterView> (App.vue).
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'gastos', component: VistaGastos },
    { path: '/estadisticas', name: 'estadisticas', component: VistaEstadisticas },
    // Cualquier otra dirección vuelve a la lista de gastos
    { path: '/:pathMatch(.)', redirect: '/' },
  ],
  // Al cambiar de página se empieza desde arriba
  scrollBehavior: () => ({ top: 0 }),
})
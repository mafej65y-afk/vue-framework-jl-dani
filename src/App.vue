<script setup>
// Componente raíz: cabecera, menú y <RouterView>, donde el router pinta la página de la dirección actual
// (VistaGastos en / y VistaEstadisticas en /estadisticas). Los gastos están en useGastos, compartidos por las dos.
import { RouterLink, RouterView } from 'vue-router'
import CabeceraGastos from './components/CabeceraGastos.vue'
import { useGastos } from './composables/useGastos.js'

const { gastos, total } = useGastos()
</script>

<template>
  <div class="app">
    <CabeceraGastos :total="total" :numero-gastos="gastos.length" />

    <!-- RouterLink cambia de página sin recargar y marca con una clase el enlace de la página actual -->
    <nav class="menu" aria-label="Secciones">
      <RouterLink to="/" class="menu__enlace">Movimientos</RouterLink>
      <RouterLink to="/estadisticas" class="menu__enlace">Estadísticas</RouterLink>
    </nav>

    <RouterView />

    <footer class="pie">Cuentas Claras · Vue · José Luis Martínez Fernández y Daniel López Cañete</footer>
  </div>
</template>
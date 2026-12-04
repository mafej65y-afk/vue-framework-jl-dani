<script setup>
import { computed } from 'vue'
import { formatearEuros } from '../datos/formato.js'

const props = defineProps({
  gastos: { type: Array, required: true },
  categorias: { type: Array, required: true },
  total: { type: Number, required: true },
})

// Total por categoría y porcentaje sobre el total, para dibujar las barras.
const filas = computed(() =>
  props.categorias.map((cat) => {
    const suma = props.gastos.filter((g) => g.categoria === cat.id).reduce((acc, g) => acc + g.cantidad, 0)
    const porcentaje = props.total > 0 ? Math.round((suma / props.total) * 100) : 0
    return { ...cat, suma, porcentaje }
  }),
)
</script>

<template>
  <h2 class="panel__titulo">Resumen por categoría</h2>
  <ul class="resumen">
   <!-- Cada barra usa el color de su categoría y su ancho es el porcentaje del total -->
    <li v-for="fila in filas" :key="fila.id" class="resumen__fila" :style="{ '--color': fila.color }">
      <span class="resumen__nombre">{{ fila.nombre }}</span>
      <span class="resumen__cifra">{{ formatearEuros(fila.suma) }}</span>
      <span class="resumen__barra" aria-hidden="true">
        <span class="resumen__relleno" :style="{ width: fila.porcentaje + '%' }"></span>
      </span>
      <span class="resumen__porcentaje">{{ fila.porcentaje }} %</span>
    </li>
  </ul>
</template>

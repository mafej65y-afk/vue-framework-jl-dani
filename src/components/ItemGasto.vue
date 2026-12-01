<script setup>
import { formatearEuros, formatearFecha } from '../datos/formato.js'

defineProps({
  gasto: { type: Object, required: true },
  categoria: { type: Object, required: true },
})
const emit = defineEmits(['borrar'])
</script>

<template>
  <li class="item" :style="{ '--color': categoria.color }">
    <span class="item__marca" aria-hidden="true"></span>
    <div class="item__texto">
      <span class="item__concepto">{{ gasto.concepto }}</span>
      <span class="item__detalle">{{ categoria.nombre }} · {{ formatearFecha(gasto.fecha) }}</span>
    </div>
    <span class="item__cantidad">−{{ formatearEuros(gasto.cantidad) }}</span>
    <button
      type="button"
      class="item__borrar"
      :aria-label="`Borrar ${gasto.concepto}`"
      @click="emit('borrar', gasto.id)"
    >
      ✕
    </button>
  </li>
</template>

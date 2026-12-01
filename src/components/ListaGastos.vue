<script setup>
import ItemGasto from './ItemGasto.vue'

defineProps({
  gastos: { type: Array, required: true },
  categorias: { type: Array, required: true },
})
// Reenvía al padre el evento que le llega de cada ItemGasto.
const emit = defineEmits(['borrar'])
</script>

<template>
  <ul class="lista">
    <!-- :key con el id único de cada gasto -->
    <ItemGasto
      v-for="gasto in gastos"
      :key="gasto.id"
      :gasto="gasto"
      :categoria="categorias.find((c) => c.id === gasto.categoria)"
      @borrar="emit('borrar', $event)"
    />
  </ul>
</template>

<script setup>
// Este componente funciona con v-model desde el padre:
// recibe modelValue y avisa de los cambios con el evento update:modelValue.
defineProps({
  modelValue: { type: String, required: true },
  categorias: { type: Array, required: true },
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="filtro" role="group" aria-label="Filtrar por categoría">
    <button
      type="button"
      class="filtro__boton"
      :class="{ 'filtro__boton--activo': modelValue === 'todas' }"
      :aria-pressed="modelValue === 'todas'"
      @click="emit('update:modelValue', 'todas')"
    >
      Todas
    </button>
    <button
      v-for="cat in categorias"
      :key="cat.id"
      type="button"
      class="filtro__boton"
      :class="{ 'filtro__boton--activo': modelValue === cat.id }"
      :style="{ '--color': cat.color }"
      :aria-pressed="modelValue === cat.id"
      @click="emit('update:modelValue', cat.id)"
    >
      <span class="filtro__punto" aria-hidden="true"></span>{{ cat.nombre }}
    </button>
  </div>
</template>

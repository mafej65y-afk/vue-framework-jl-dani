<script setup>
import { computed, reactive, ref } from 'vue'
import { hoy } from '../datos/formato.js'

defineProps({
  categorias: { type: Array, required: true },
})
const emit = defineEmits(['anadir'])

// reactive() agrupa los campos del formulario; cada uno va unido a un input con v-model.
const formulario = reactive({ concepto: '', cantidad: '', categoria: '', fecha: hoy() })
const intentado = ref(false)
const mensaje = ref('')

// Los errores se calculan solos a partir de los campos.
const errores = computed(() => {
  const e = {}
  const cantidad = Number(formulario.cantidad)

  if (formulario.concepto.trim().length < 3) e.concepto = 'Escribe un concepto de al menos 3 letras.'
  if (formulario.cantidad === '' || !(cantidad > 0)) e.cantidad = 'La cantidad tiene que ser mayor que 0.'
  else if (cantidad > 10000) e.cantidad = 'La cantidad máxima es 10.000 €.'
  // Se compara con un margen pequeño porque 0.29 * 100 da 28.999999999999996 en JavaScript
  else if (Math.abs(cantidad * 100 - Math.round(cantidad * 100)) > 1e-6) e.cantidad = 'Usa como mucho 2 decimales.'
  if (!formulario.categoria) e.categoria = 'Elige una categoría.'
  if (!formulario.fecha) e.fecha = 'Indica la fecha.'
  else if (formulario.fecha > hoy()) e.fecha = 'La fecha no puede ser futura.'

  return e
})

const hayErrores = computed(() => Object.keys(errores.value).length > 0)

function enviar() {
  intentado.value = true
  if (hayErrores.value) return

  emit('anadir', {
    id: 'g-' + Date.now(),
    concepto: formulario.concepto.trim(),
    cantidad: Number(formulario.cantidad),
    categoria: formulario.categoria,
    fecha: formulario.fecha,
  })

  mensaje.value = `Gasto «${formulario.concepto.trim()}» añadido.`
  // Vacía el formulario sin sustituir el objeto, para no perder la reactividad de reactive().
  Object.assign(formulario, { concepto: '', cantidad: '', categoria: '', fecha: hoy() })
  intentado.value = false
}
</script>

<template>
  <form id="nuevo-gasto" class="formulario" tabindex="-1" novalidate @submit.prevent="enviar" @input="mensaje = ''">
    <h2 class="panel__titulo">Nuevo gasto</h2>

    <label class="campo">
      <span>Concepto</span>
      <input v-model="formulario.concepto" placeholder="Ej.: Compra en el mercado" :aria-invalid="intentado && !!errores.concepto" />
      <small v-if="intentado && errores.concepto" class="campo__error">{{ errores.concepto }}</small>
    </label>

    <div class="formulario__fila">
      <label class="campo">
        <span>Cantidad (€)</span>
        <input
          v-model="formulario.cantidad"
          type="number"
          step="0.01"
          min="0"
          inputmode="decimal"
          placeholder="0,00"
          :aria-invalid="intentado && !!errores.cantidad"
        />
        <small v-if="intentado && errores.cantidad" class="campo__error">{{ errores.cantidad }}</small>
      </label>

      <label class="campo">
        <span>Fecha</span>
        <input v-model="formulario.fecha" type="date" :max="hoy()" :aria-invalid="intentado && !!errores.fecha" />
        <small v-if="intentado && errores.fecha" class="campo__error">{{ errores.fecha }}</small>
      </label>
    </div>

    <label class="campo">
      <span>Categoría</span>
      <select v-model="formulario.categoria" :aria-invalid="intentado && !!errores.categoria">
        <option disabled value="">Elige una…</option>
        <option v-for="cat in categorias" :key="cat.id" :value="cat.id">{{ cat.nombre }}</option>
      </select>
      <small v-if="intentado && errores.categoria" class="campo__error">{{ errores.categoria }}</small>
    </label>

    <button type="submit" class="boton">Añadir gasto</button>

    <p v-if="mensaje" class="formulario__ok" role="status">{{ mensaje }}</p>
  </form>
</template>

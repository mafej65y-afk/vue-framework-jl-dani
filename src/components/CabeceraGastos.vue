<script setup>
import { formatearEuros } from '../datos/formato.js'

// Datos que llegan del padre (padre → hijo).
defineProps({
  total: { type: Number, required: true },
  numeroGastos: { type: Number, required: true },
})
</script>

<template>
  <header class="cabecera">
    <div>
      <p class="cabecera__marca">Cuentas<span>Claras</span></p>
      <p class="cabecera__lema">Apunta lo que gastas y mira a dónde se va el dinero.</p>
    </div>
    <div class="cabecera__total">
      <span class="cabecera__etiqueta">Total gastado · {{ numeroGastos }} gastos</span>
      <span class="cabecera__cifra">{{ formatearEuros(total) }}</span>
    </div>
  </header>
</template>

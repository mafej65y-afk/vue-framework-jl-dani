<script setup>
// Página «Estadísticas» (ruta /estadisticas): datos calculados a partir de los mismos gastos.
// Todo son computed, así que si se añade o borra un gasto las cifras cambian solas.
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { CATEGORIAS } from '../datos/gastosIniciales.js'
import { formatearEuros, formatearMes } from '../datos/formato.js'
import { useGastos } from '../composables/useGastos.js'

const { gastos, total } = useGastos()

const media = computed(() => (gastos.value.length > 0 ? total.value / gastos.value.length : 0))

// El gasto con la cantidad más alta (null si no hay gastos)
const gastoMayor = computed(() =>
  gastos.value.reduce((mayor, g) => (mayor === null || g.cantidad > mayor.cantidad ? g : mayor), null),
)

// La categoría en la que más se ha gastado, con su total
const categoriaMayor = computed(() => {
  const sumas = CATEGORIAS.map((cat) => ({
    ...cat,
    suma: gastos.value.filter((g) => g.categoria === cat.id).reduce((acc, g) => acc + g.cantidad, 0),
  }))
  return sumas.reduce((mayor, cat) => (cat.suma > mayor.suma ? cat : mayor))
})

// Gastos agrupados por mes ("2026-11"), del más reciente al más antiguo
const porMes = computed(() => {
  const meses = {}
  for (const g of gastos.value) {
    const mes = g.fecha.slice(0, 7)
    meses[mes] ??= { mes, total: 0, numero: 0 }
    meses[mes].total += g.cantidad
    meses[mes].numero += 1
  }
  return Object.values(meses).sort((a, b) => b.mes.localeCompare(a.mes))
})

// El mes con más gasto marca el 100 % de ancho de las barras
const maximoMes = computed(() => Math.max(...porMes.value.map((m) => m.total), 0))
</script>

<template>
  <main class="estadisticas">
    <div v-if="gastos.length === 0" class="vacio" role="status">
      <p class="vacio__titulo">Todavía no hay gastos.</p>
      <p>Cuando apuntes alguno, aquí verás tus estadísticas.</p>
      <RouterLink to="/" class="boton-texto">Ir a Movimientos</RouterLink>
    </div>

    <template v-else>
      <section class="datos" aria-label="Resumen">
        <article class="dato">
          <span class="dato__etiqueta">Total gastado</span>
          <span class="dato__cifra">{{ formatearEuros(total) }}</span>
          <span class="dato__detalle">{{ gastos.length }} gastos</span>
        </article>
        <article class="dato">
          <span class="dato__etiqueta">Media por gasto</span>
          <span class="dato__cifra">{{ formatearEuros(media) }}</span>
        </article>
        <article class="dato">
          <span class="dato__etiqueta">Gasto más alto</span>
          <span class="dato__cifra">{{ formatearEuros(gastoMayor.cantidad) }}</span>
          <span class="dato__detalle">{{ gastoMayor.concepto }}</span>
        </article>
        <article class="dato" :style="{ '--color': categoriaMayor.color }">
          <span class="dato__etiqueta">Categoría con más gasto</span>
          <span class="dato_cifra dato_cifra--texto">{{ categoriaMayor.nombre }}</span>
          <span class="dato__detalle">{{ formatearEuros(categoriaMayor.suma) }}</span>
        </article>
      </section>

      <section class="panel">
        <h2 class="panel__titulo">Gasto por mes</h2>
        <ul class="meses">
          <li v-for="m in porMes" :key="m.mes" class="meses__fila">
            <span class="meses__nombre">{{ formatearMes(m.mes) }}</span>
            <span class="meses__cifra">{{ formatearEuros(m.total) }} · {{ m.numero }} gastos</span>
            <span class="meses__barra" aria-hidden="true">
              <span class="meses__relleno" :style="{ width: (m.total / maximoMes) * 100 + '%' }"></span>
            </span>
          </li>
        </ul>
      </section>
    </template>
  </main>
</template>
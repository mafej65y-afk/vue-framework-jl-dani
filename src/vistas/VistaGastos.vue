<script setup>
// Página «Movimientos» (ruta /): lista con filtro, formulario y resumen por categoría.
// Los gastos vienen del estado compartido (useGastos); el filtro es solo de esta página.
//   VistaGastos ──props──▶️ FiltroCategoria, ListaGastos (que pinta cada ItemGasto), FormularioGasto y ResumenCategorias
//   Los hijos avisan con eventos (emit): FormularioGasto → «anadir», ItemGasto → «borrar»,
//   FiltroCategoria → «update:modelValue» (por eso se usa con v-model).
import { computed, ref } from 'vue'
import FormularioGasto from '../components/FormularioGasto.vue'
import FiltroCategoria from '../components/FiltroCategoria.vue'
import ResumenCategorias from '../components/ResumenCategorias.vue'
import ListaGastos from '../components/ListaGastos.vue'
import { CATEGORIAS } from '../datos/gastosIniciales.js'
import { formatearEuros } from '../datos/formato.js'
import { useGastos } from '../composables/useGastos.js'

const { gastos, total, ultimoBorrado, anadirGasto, borrarGasto, deshacerBorrado } = useGastos()
const categoriaActiva = ref('todas')

// computed: valores derivados que se recalculan solos cuando cambia el estado.
const gastosOrdenados = computed(() => [...gastos.value].sort((a, b) => b.fecha.localeCompare(a.fecha)))

const gastosFiltrados = computed(() =>
  categoriaActiva.value === 'todas'
    ? gastosOrdenados.value
    : gastosOrdenados.value.filter((g) => g.categoria === categoriaActiva.value),
)

const totalFiltrado = computed(() => gastosFiltrados.value.reduce((suma, g) => suma + g.cantidad, 0))

const nombreCategoriaActiva = computed(
  () => CATEGORIAS.find((c) => c.id === categoriaActiva.value)?.nombre ?? 'todas',
)
</script>

<template>
  <main class="tablero">
    <section class="panel panel--lista" aria-labelledby="titulo-movimientos">
      <div class="panel__cabecera">
        <h2 id="titulo-movimientos" class="panel__titulo">Movimientos</h2>
        <p class="panel__subtotal">
          {{ gastosFiltrados.length }} gastos ·
          <strong>{{ formatearEuros(totalFiltrado) }}</strong>
        </p>
      </div>

      <!-- v-model en un componente propio: FiltroCategoria emite update:modelValue -->
      <FiltroCategoria v-model="categoriaActiva" :categorias="CATEGORIAS" />

      <!-- Aviso con opción de deshacer tras borrar un gasto -->
      <p v-if="ultimoBorrado" class="aviso" role="status">
        Se ha borrado «{{ ultimoBorrado.concepto }}».
        <button type="button" class="boton-texto" @click="deshacerBorrado">Deshacer</button>
      </p>

      <ListaGastos
        v-if="gastosFiltrados.length > 0"
        :gastos="gastosFiltrados"
        :categorias="CATEGORIAS"
        @borrar="borrarGasto"
      />

      <div v-if="gastosFiltrados.length === 0" class="vacio" role="status">
        <p class="vacio__titulo">
        {{ gastos.length === 0 ? 'Todavía no hay gastos.' : `No hay gastos en «${nombreCategoriaActiva}».` }}
        </p>
        <p>Añade uno con el formulario o elige otra categoría.</p>
        <button v-if="categoriaActiva !== 'todas'" type="button" class="boton-texto" @click="categoriaActiva = 'todas'">
          Ver todos los gastos
        </button>
      </div>
    </section>

    <section class="panel panel--formulario">
      <FormularioGasto :categorias="CATEGORIAS" @anadir="anadirGasto" />
    </section>

    <section class="panel panel--resumen">
      <ResumenCategorias :gastos="gastos" :categorias="CATEGORIAS" :total="total" />
    </section>
  </main>
</template>
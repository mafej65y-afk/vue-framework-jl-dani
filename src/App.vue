<script setup>
// Componente raíz. Guarda los gastos (estado) y los reparte a los hijos:
//   App ──props──▶ CabeceraGastos, FiltroCategoria, FormularioGasto, ResumenCategorias y ListaGastos (que pinta cada ItemGasto)
//   Los hijos avisan con eventos (emit): FormularioGasto → «anadir», ItemGasto → «borrar»,
//   FiltroCategoria → «update:modelValue» (por eso se usa con v-model).
import { computed, ref, watch } from 'vue'
import CabeceraGastos from './components/CabeceraGastos.vue'
import FormularioGasto from './components/FormularioGasto.vue'
import FiltroCategoria from './components/FiltroCategoria.vue'
import ResumenCategorias from './components/ResumenCategorias.vue'
import ListaGastos from './components/ListaGastos.vue'
import { CATEGORIAS, gastosIniciales } from './datos/gastosIniciales.js'
import { formatearEuros } from './datos/formato.js'

const CLAVE = 'cuentas-claras.gastos'

// Lee los gastos guardados. Si es la primera vez o el JSON está roto, usa los de ejemplo.
function leerGastos() {
  try {
    const texto = localStorage.getItem(CLAVE)
    return texto ? JSON.parse(texto) : gastosIniciales
  } catch {
    return gastosIniciales
  }
}

// Estado reactivo: ref() envuelve el valor y Vue repinta lo que dependa de él.
const gastos = ref(leerGastos())
const categoriaActiva = ref('todas')
// Último gasto borrado, para poder deshacer el borrado (null si no hay nada que deshacer)
const ultimoBorrado = ref(null)

// Cada vez que cambia el array (añadir o borrar) se guarda en localStorage.
watch(
  gastos,
  (nuevos) => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(nuevos))
    } catch {
      // Si no se puede guardar, la app sigue funcionando en memoria.
    }
  },
  { deep: true },
)

// computed: valores derivados que se recalculan solos cuando cambia el estado.
// [...gastos.value] hace una copia: sort() cambia el array y no queremos desordenar el estado.
const gastosOrdenados = computed(() => [...gastos.value].sort((a, b) => b.fecha.localeCompare(a.fecha)))

const gastosFiltrados = computed(() =>
  categoriaActiva.value === 'todas'
    ? gastosOrdenados.value
    : gastosOrdenados.value.filter((g) => g.categoria === categoriaActiva.value),
)
// reduce suma las cantidades de todos los gastos empezando desde 0.
const total = computed(() => gastos.value.reduce((suma, g) => suma + g.cantidad, 0))
const totalFiltrado = computed(() => gastosFiltrados.value.reduce((suma, g) => suma + g.cantidad, 0))

const nombreCategoriaActiva = computed(
  () => CATEGORIAS.find((c) => c.id === categoriaActiva.value)?.nombre ?? 'todas',
)

// Funciones que se ejecutan cuando un hijo emite un evento (hijo → padre).
function anadirGasto(gasto) {
  gastos.value.push(gasto)
  ultimoBorrado.value = null
}

function borrarGasto(id) {
  ultimoBorrado.value = gastos.value.find((g) => g.id === id) ?? null
  gastos.value = gastos.value.filter((g) => g.id !== id)
}

function deshacerBorrado() {
  if (ultimoBorrado.value) gastos.value.push(ultimoBorrado.value)
  ultimoBorrado.value = null
}
</script>

<template>
  <div class="app">
    <CabeceraGastos :total="total" :numero-gastos="gastos.length" />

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

    <footer class="pie">Cuentas Claras · Vue · José Luis Martínez Fernández y Daniel López Cañete</footer>
  </div>
</template>

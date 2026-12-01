<script setup>
import { computed, ref, watch } from 'vue'
import CabeceraGastos from './components/CabeceraGastos.vue'
import FormularioGasto from './components/FormularioGasto.vue'
import FiltroCategoria from './components/FiltroCategoria.vue'
import ResumenCategorias from './components/ResumenCategorias.vue'
import ListaGastos from './components/ListaGastos.vue'
import { CATEGORIAS, gastosIniciales } from './datos/gastosIniciales.js'
import { formatearEuros } from './datos/formato.js'

const CLAVE = 'cuentas-claras.gastos'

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
const gastosOrdenados = computed(() => [...gastos.value].sort((a, b) => b.fecha.localeCompare(a.fecha)))

const gastosFiltrados = computed(() =>
  categoriaActiva.value === 'todas'
    ? gastosOrdenados.value
    : gastosOrdenados.value.filter((g) => g.categoria === categoriaActiva.value),
)

const total = computed(() => gastos.value.reduce((suma, g) => suma + g.cantidad, 0))
const totalFiltrado = computed(() => gastosFiltrados.value.reduce((suma, g) => suma + g.cantidad, 0))

const nombreCategoriaActiva = computed(
  () => CATEGORIAS.find((c) => c.id === categoriaActiva.value)?.nombre ?? 'todas',
)

// Funciones que se ejecutan cuando un hijo emite un evento (hijo → padre).
function anadirGasto(gasto) {
  gastos.value.push(gasto)
}

function borrarGasto(id) {
  gastos.value = gastos.value.filter((g) => g.id !== id)
}
</script>

<template>
  <div class="app">
    <CabeceraGastos :total="total" :numero-gastos="gastos.length" />

    <main class="tablero">
      <section class="panel panel--formulario">
        <FormularioGasto :categorias="CATEGORIAS" @anadir="anadirGasto" />
      </section>

      <section class="panel panel--resumen">
        <ResumenCategorias :gastos="gastos" :categorias="CATEGORIAS" :total="total" />
      </section>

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

        <ListaGastos
          v-if="gastosFiltrados.length > 0"
          :gastos="gastosFiltrados"
          :categorias="CATEGORIAS"
          @borrar="borrarGasto"
        />

        <div v-else class="vacio" role="status">
          <p class="vacio__titulo">
            {{ gastos.length === 0 ? 'Todavía no hay gastos.' : `No hay gastos en «${nombreCategoriaActiva}».` }}
          </p>
          <p>Añade uno con el formulario o elige otra categoría.</p>
          <button v-if="categoriaActiva !== 'todas'" type="button" class="boton-texto" @click="categoriaActiva = 'todas'">
            Ver todos los gastos
          </button>
        </div>
      </section>
    </main>

    <footer class="pie">Cuentas Claras · Vue · José Luis Martínez Fernández y Daniel López Cañete</footer>
  </div>
</template>

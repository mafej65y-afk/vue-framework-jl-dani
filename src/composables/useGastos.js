import { computed, ref, watch } from 'vue'
import { gastosIniciales } from '../datos/gastosIniciales.js'

// Estado de los gastos compartido por las dos páginas (Movimientos y Estadísticas).
// Está fuera de la función useGastos: así todas las vistas usan el mismo array
// y lo que se añade en una página se ve en la otra.

const CLAVE = 'cuentas-claras.gastos'

// Lee los gastos guardados; si no hay (primera vez) o el JSON está roto, usa los de ejemplo.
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

const total = computed(() => gastos.value.reduce((suma, g) => suma + g.cantidad, 0))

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

// Cada componente que llama a useGastos() recibe el mismo estado y las mismas funciones.
export function useGastos() {
  return { gastos, total, ultimoBorrado, anadirGasto, borrarGasto, deshacerBorrado }
}
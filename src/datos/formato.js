// Formatos en español: 46,80 € y 28 nov 2026.
const moneda = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
const mesLargo = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' })
const fechaCorta = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })

export function formatearEuros(cantidad) {
  return moneda.format(cantidad)
}

export function formatearFecha(textoFecha) {
  // Se añade la hora para que no cambie de día por la zona horaria
  return fechaCorta.format(new Date(textoFecha + 'T12:00:00'))
}

export function hoy() {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
}

// "2026-11" → "noviembre de 2026" (para agrupar los gastos por mes en Estadísticas)
export function formatearMes(textoMes) {
  return mesLargo.format(new Date(textoMes + '-01T12:00:00'))
}
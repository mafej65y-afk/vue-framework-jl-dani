// Formatos en español: 46,80 € y 28 nov 2026.
const moneda = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
const fechaCorta = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })

export function formatearEuros(cantidad) {
  return moneda.format(cantidad)
}

export function formatearFecha(textoFecha) {
  // Se añade la hora para que no cambie de día por la zona horaria
  return fechaCorta.format(new Date(textoFecha + 'T12:00:00'))
}

// Fecha de hoy en formato AAAA-MM-DD, el mismo que usa el <input type="date">.
export function hoy() {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
}

// Categorías con su color (se usa en las barras del resumen y en cada gasto).
export const CATEGORIAS = [
  { id: 'comida', nombre: 'Comida', color: '#2ec4a6' },
  { id: 'transporte', nombre: 'Transporte', color: '#4f7cff' },
  { id: 'casa', nombre: 'Casa', color: '#ffb627' },
  { id: 'ocio', nombre: 'Ocio', color: '#ff5d5d' },
  { id: 'estudios', nombre: 'Estudios', color: '#9b6bff' },
  { id: 'salud', nombre: 'Salud', color: '#e0609a' },
]

// Gastos de ejemplo para la primera vez que se abre la app.
export const gastosIniciales = [
  { id: 'g1', concepto: 'Compra semanal', cantidad: 46.8, categoria: 'comida', fecha: '2026-11-28' },
  { id: 'g2', concepto: 'Bono de autobús', cantidad: 21, categoria: 'transporte', fecha: '2026-11-27' },
  { id: 'g3', concepto: 'Libro de JavaScript', cantidad: 32.5, categoria: 'estudios', fecha: '2026-11-25' },
  { id: 'g4', concepto: 'Cine con amigos', cantidad: 9.9, categoria: 'ocio', fecha: '2026-11-22' },
  { id: 'g5', concepto: 'Factura de la luz', cantidad: 54.3, categoria: 'casa', fecha: '2026-11-20' },
  { id: 'g6', concepto: 'Menú del día', cantidad: 12, categoria: 'comida', fecha: '2026-11-18' },
  { id: 'g7', concepto: 'Material de clase', cantidad: 8.75, categoria: 'estudios', fecha: '2026-11-30' },
  { id: 'g8', concepto: 'Gasolina', cantidad: 30, categoria: 'transporte', fecha: '2026-12-01' },
]

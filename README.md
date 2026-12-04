# Cuentas Claras · Vue

Trabajo por parejas de **Desarrollo Web en Entorno Cliente** (2.º DAW, Centro Aria). Es una de las tres webs del trabajo «Una web, tres frameworks».

**Pareja:** José Luis Martínez Fernández y Daniel López Cañete

**Tema:** gestor de gastos. Sirve para apuntar gastos, filtrarlos por categoría y ver cuánto se va en cada una.

![Captura de la aplicación en escritorio](docs/captura-escritorio.png)

## Qué hace

- Formulario para añadir un gasto (concepto, cantidad, fecha y categoría) con validación visible: concepto de al menos 3 letras, cantidad entre 0,01 € y 10.000 € con 2 decimales como mucho, categoría obligatoria y fecha no futura.
- Lista de movimientos ordenada por fecha, con botón para borrar cada gasto y opción de **deshacer** el último borrado.
- Filtro por categoría (Comida, Transporte, Casa, Ocio, Estudios) con el número de gastos y el subtotal filtrado.
- Total gastado en la cabecera, que se actualiza al añadir o borrar.
- Resumen por categoría con barras de porcentaje.
- Mensaje cuando no hay gastos en la categoría elegida, con un botón para volver a ver todos.
- Los gastos se guardan en `localStorage` y siguen ahí al recargar.
- Segunda página, «Estadísticas»: total, media por gasto, gasto más alto, categoría con más gasto y gasto por mes con barras.

## Páginas (Vue Router)

| Dirección | Página |
|-----------|--------|
| / | Movimientos: lista, filtro, formulario y resumen (vistas/VistaGastos.vue) |
| /estadisticas | Estadísticas calculadas con computed (vistas/VistaEstadisticas.vue) |
| Cualquier otra | Vuelve a / |

Las rutas están en src/router.js, y App.vue muestra el menú con <RouterLink> y la página actual con <RouterView>. Los gastos se comparten entre las dos páginas con src/composables/useGastos.js.

## Diseño y accesibilidad

- Diseño propio adaptado a móvil, tableta y escritorio (probado a 390, 768, 1024 y 1280 px de ancho).
- En móvil, los movimientos salen primero y el botón «+ Nuevo gasto» de la cabecera lleva al formulario.
- Botones de al menos 40–44 px de alto para pulsarlos con el dedo.
- Foco visible del color de la web al navegar con el teclado (Tab).
- Si el sistema pide «reducir movimiento», se desactivan las animaciones.

## Cómo arrancarla

Requisitos: Node.js 20.19 o superior (recomendado 22 LTS) y npm.

```bash
git clone https://github.com/mafej65y-afk/vue-framework-jl-dani.git
cd vue-framework-jl-dani
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173).

Para generar la versión de producción: `npm run build`.

## Estructura

```
src/
├── App.vue                       # Cabecera, menú y <RouterView>
├── main.js                       # Punto de entrada (activa el router)
├── router.js                     # Rutas / y /estadisticas
├── composables/useGastos.js      # Estado compartido (ref, computed, watch) y localStorage
├── vistas/
│   ├── VistaGastos.vue           # Página Movimientos
│   └── VistaEstadisticas.vue     # Página Estadísticas
├── estilos.css                   # Estilos propios
├── datos/
│   ├── gastosIniciales.js        # Categorías con color y gastos de ejemplo
│   └── formato.js                # Formato de euros y fechas en español
└── components/
    ├── CabeceraGastos.vue        # Marca y total gastado (props)
    ├── FormularioGasto.vue       # v-model + validación; emite "anadir"
    ├── FiltroCategoria.vue       # Funciona con v-model (update:modelValue)
    ├── ResumenCategorias.vue     # Totales y barras por categoría (computed)
    ├── ListaGastos.vue           # v-for con :key
    └── ItemGasto.vue             # Un gasto; emite "borrar"
```

## Dónde se cumple cada requisito

| # | Requisito | Dónde |
|---|-----------|-------|
| 1 | 4 o más componentes propios | `src/components/` (6 componentes `.vue`) |
| 2 | Padre → hijo | `ListaGastos` pasa `gasto` y `categoria` a `ItemGasto` con `defineProps` |
| 3 | Hijo → padre | `ItemGasto` emite `borrar`; `FormularioGasto` emite `anadir`; `FiltroCategoria` emite `update:modelValue` |
| 4 | Estado visible | ref de gastos (en useGastos.js) → total de la cabecera, subtotal, barras y estadísticas |
| 5 | Lista con clave única | `v-for="gasto in gastos" :key="gasto.id"` |
| 6 | Formulario controlado y validación | `FormularioGasto.vue` (`v-model` + errores calculados con `computed`) |
| 7 | Contenido condicional | `v-if` del mensaje «No hay gastos…», del aviso con «Deshacer» y del mensaje de éxito |
| 8 | Persistencia | localStorage con watch(gastos, ..., { deep: true }) en useGastos.js |
| 9 | Estilos propios | `src/estilos.css`, sin la plantilla de Vite |

## En móvil

<img src="docs/captura-movil.png" alt="Captura de la aplicación en móvil" width="300">

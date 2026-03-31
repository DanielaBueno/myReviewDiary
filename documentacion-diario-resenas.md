# 🌿 Mi Diario de Reseñas — Documentación

> Documento técnico completo: funciones, lenguajes, arquitectura y control de versiones.

---

## Tabla de contenidos

1. [Descripción general](#1-descripción-general)
2. [Lenguajes y tecnologías](#2-lenguajes-y-tecnologías)
3. [Arquitectura del software](#3-arquitectura-del-software)
4. [Estructura de archivos](#4-estructura-de-archivos)
5. [Módulos y sus funciones](#5-módulos-y-sus-funciones)
6. [Flujo de la aplicación](#6-flujo-de-la-aplicación)
7. [Almacenamiento de datos](#7-almacenamiento-de-datos)
8. [Control de versiones](#8-control-de-versiones)
9. [Cómo usar la app](#9-cómo-usar-la-app)

---

## 1. Descripción general

**Mi Diario de Reseñas** es una aplicación web personal para registrar, organizar y consultar reseñas de distintos tipos de contenido: libros, películas, series, cómics, fanfics y webcomics.

Funciona completamente en el navegador, sin servidor ni base de datos externa. Toda la información se guarda localmente en el dispositivo del usuario mediante `localStorage`.

**Características principales:**

- Creación de reseñas con búsqueda automática de metadatos (portada, autor, año) vía APIs externas
- Formulario de evaluación personalizado según el tipo de contenido
- Sistema de etiquetas/chips estilo AO3 con soporte de etiquetas personalizadas
- Historial con filtros por tipo, puntuación mínima y ordenamiento
- Dos modos de visualización: galería y lista compacta
- Vista de estadísticas con rankings y métricas de lectura
- Exportación en tres formatos: JSON, CSV y Markdown
- Modo oscuro automático (según el sistema operativo) con opción de forzarlo manualmente
- Diseño responsive, compatible con móviles y tablets

---

## 2. Lenguajes y tecnologías

| Capa | Tecnología | Versión | Uso |
|------|-----------|---------|-----|
| Estructura | HTML5 | — | Marcado semántico de la interfaz |
| Estilos | CSS3 | — | Variables, Grid, Flexbox, animaciones, modo oscuro |
| Lógica | JavaScript | ES2020 (Vanilla) | Toda la lógica de la aplicación |
| Tipografía | Google Fonts | — | Playfair Display, Lora, Nunito |
| APIs externas | Open Library | v1 | Búsqueda de libros y cómics |
| APIs externas | The Movie Database (TMDB) | v3 | Búsqueda de películas y series |
| APIs externas | AllOrigins | — | Proxy para extracción de datos desde URLs (fanfics/webcomics) |
| Persistencia | localStorage | — | Almacenamiento local de reseñas y preferencias |

No se utiliza ningún framework (React, Vue, Angular) ni librería externa de JavaScript. La aplicación es **Vanilla JS puro**, lo que la hace ligera, sin dependencias y fácil de mantener.

---

## 3. Arquitectura del software

La aplicación sigue el patrón **SPA (Single Page Application)** con arquitectura modular por responsabilidad.

### Principios aplicados

- **SRP (Single Responsibility Principle):** cada módulo tiene una única razón para cambiar.
- **DRY (Don't Repeat Yourself):** las funciones de renderizado y recolección de datos se reutilizan entre módulos.
- **KISS (Keep It Simple):** sin dependencias externas innecesarias; solo lo que la app necesita.
- **Separación de responsabilidades:** HTML para estructura, CSS para presentación, JS para comportamiento. Los datos se separan de la lógica en una carpeta propia.

### Capas de la arquitectura

```
┌─────────────────────────────────────────────┐
│               index.html                    │  ← Estructura semántica pura
├─────────────────────────────────────────────┤
│               css/estilos.css               │  ← Presentación y tema visual
├─────────────────────────────────────────────┤
│           js/datos/  (constantes)           │  ← Configuración sin lógica
│  tiposContenido · configuracionFormulario   │
│  camposMeta · criteriosCalculo · etiquetas  │
├─────────────────────────────────────────────┤
│           js/modulos/  (lógica)             │  ← Módulos especializados
│  almacenamiento · utilidades · interfaz     │
│  busqueda · formulario · chips · fecha      │
│  inicio · historial · detalle · exportacion │
│  estadisticas · visualizacion · modoOscuro  │
├─────────────────────────────────────────────┤
│               js/app.js                     │  ← Estado global + arranque
└─────────────────────────────────────────────┘
```

### Estado global

Toda la aplicación comparte un único objeto `EstadoApp` declarado en `app.js`:

```js
const EstadoApp = {
  resenas,              // Arreglo maestro de reseñas
  vistaActual,          // Vista visible en pantalla
  tipoSeleccionado,     // Tipo de contenido en el formulario
  metaActual,           // Metadatos del título en edición
  datosEdicion,         // Reseña siendo editada (null = modo creación)
  resultadosBusqueda,   // Resultados de la última búsqueda
  resenaSeleccionada,   // Reseña abierta en la vista detalle
  confirmarEliminacion, // Bandera de confirmación de borrado
}
```

---

## 4. Estructura de archivos

```
diario-resenas/
│
├── index.html                        # Estructura HTML de todas las vistas
│
├── css/
│   └── estilos.css                   # Estilos organizados en secciones
│
└── js/
    ├── app.js                        # Estado global, listeners raíz, arranque
    │
    ├── datos/                        # Solo constantes — cero lógica
    │   ├── tiposContenido.js         # Definición de los 6 tipos de contenido
    │   ├── configuracionFormulario.js# Preguntas, etiquetas y evaluaciones por tipo
    │   ├── camposMeta.js             # Campos del panel manual/edición por tipo
    │   ├── criteriosCalculo.js       # Pesos de la calculadora de puntuación
    │   └── etiquetas.js              # Chips predefinidos estilo AO3 por tipo
    │
    └── modulos/                      # Lógica organizada por responsabilidad
        ├── almacenamiento.js         # Lectura y escritura en localStorage
        ├── utilidades.js             # Funciones puras reutilizables
        ├── interfaz.js               # Navegación entre vistas, toast, overlay
        ├── modoOscuro.js             # Tema oscuro/claro con memoria
        ├── fecha.js                  # Campo de fecha triple (DD/MM/AAAA)
        ├── chips.js                  # Selector de etiquetas múltiples
        ├── busqueda.js               # Integración con Open Library, TMDB y proxy
        ├── formulario.js             # Formulario completo de nueva/editar reseña
        ├── inicio.js                 # Vista de inicio con estadísticas rápidas
        ├── historial.js              # Historial con filtros y ordenamiento
        ├── visualizacion.js          # Toggle galería/lista con memoria
        ├── detalle.js                # Vista detalle, copiar, editar, eliminar
        ├── estadisticas.js           # Rankings, métricas y análisis de lectura
        └── exportacion.js            # Exportación a JSON, CSV y Markdown
```

---

## 5. Módulos y sus funciones

### `app.js` — Orquestador principal

| Función | Descripción |
|---------|-------------|
| `inicializarApp()` | Carga reseñas, activa el modo oscuro, vincula eventos y muestra la vista inicial |
| `vincularEventosGlobales()` | Registra listeners en botones de nav, guardar, cancelar y atajo de teclado Enter |

---

### `almacenamiento.js`

| Función | Descripción |
|---------|-------------|
| `cargarResenas()` | Lee y parsea las reseñas desde `localStorage`; devuelve `[]` si no hay datos |
| `guardarResenas(resenas)` | Serializa y guarda el arreglo completo de reseñas |

---

### `utilidades.js`

| Función | Descripción |
|---------|-------------|
| `escaparHTML(valor)` | Escapa caracteres especiales para prevenir XSS al insertar HTML dinámico |
| `formatearFecha(fechaISO)` | Convierte fecha ISO a formato legible en español (ej: "15 de marzo de 2025") |
| `mostrarHojas(puntuacion)` | Genera representación visual de la puntuación con emojis 🍃🌱🌾 |
| `generarId()` | Crea un ID único basado en marca de tiempo |
| `parsearGeneros(cadena)` | Convierte "Fantasía, Romance" en `['Fantasía', 'Romance']` |
| `detectarPlataforma(url)` | Identifica la plataforma (AO3, Wattpad, Webtoon...) a partir de una URL |

---

### `interfaz.js`

| Función | Descripción |
|---------|-------------|
| `mostrarVista(nombre)` | Muestra la vista indicada y oculta todas las demás; dispara el renderizado correspondiente |
| `irAInicio()` | Navega al inicio limpiando el modo edición |
| `mostrarToast(mensaje)` | Muestra notificación temporal en la parte inferior de la pantalla |
| `mostrarCarga(visible, mensaje)` | Muestra u oculta el overlay de carga con mensaje personalizable |
| `descargarArchivo(nombre, contenido, mime)` | Genera y descarga un archivo de texto desde el navegador |

---

### `modoOscuro.js`

| Función | Descripción |
|---------|-------------|
| `inicializar()` | Lee la preferencia guardada y aplica el modo antes del primer pintado |
| `alternar()` | Cicla entre los tres estados: automático → oscuro → claro → automático |
| `_aplicarModo(preferencia)` | Añade o quita las clases `modo-oscuro` / `modo-claro` en `<html>` y actualiza el ícono del botón |

---

### `fecha.js`

| Función | Descripción |
|---------|-------------|
| `construirCampoTriple(idBase, valorISO)` | Genera HTML de tres inputs separados (DD / MM / AAAA) con un valor prellenado opcional |
| `recolectarISO(idBase)` | Lee los tres inputs y devuelve una fecha en formato ISO 8601 o `null` si está incompleta |
| `avanzarFoco(input, max, idSiguiente)` | Salta automáticamente al siguiente campo al completar la longitud máxima |

---

### `chips.js`

| Función | Descripción |
|---------|-------------|
| `construirSelector(tipo, seleccionados)` | Genera el HTML del selector de chips por grupos para el tipo de contenido indicado |
| `vincularListeners()` | Activa el toggle de chips y la funcionalidad de agregar etiquetas personalizadas |
| `recolectar()` | Devuelve arreglo de todos los chips marcados como seleccionados |
| `construirVistaDetalle(etiquetas)` | Genera los chips en modo solo lectura para la vista detalle |
| `_agregarChipPersonalizado()` | Crea y añade al DOM un chip nuevo con el texto del input personalizado |

---

### `busqueda.js`

| Función | Descripción |
|---------|-------------|
| `ejecutar()` | Punto de entrada; redirige a búsqueda por título o extracción por URL según el tipo |
| `_buscarPorTitulo()` | Consulta Open Library (libros/cómics) o TMDB (películas/series) y muestra resultados |
| `_consultarOpenLibrary(consulta)` | Llama a la API de Open Library y normaliza los resultados |
| `_consultarTMDB(consulta)` | Llama a la API de TMDB y normaliza los resultados |
| `_extraerDesdeURL()` | Usa un proxy para intentar extraer título, autor y plataforma desde una URL externa |
| `renderizarResultados()` | Muestra la lista de resultados de búsqueda con imagen, título y metadatos |

---

### `formulario.js`

| Función | Descripción |
|---------|-------------|
| `inicializar()` | Configura el formulario en modo creación o edición según el estado |
| `mostrarPaso(n)` | Alterna entre el paso 1 (búsqueda) y el paso 2 (evaluación) |
| `_renderizarPestanas()` | Construye los botones de tipo de contenido con su color y estado activo |
| `_renderizarPaso1()` | Construye la caja de búsqueda y los campos manuales según el tipo seleccionado |
| `_renderizarCamposManuales(id, campos, valores)` | Genera la grilla de inputs manuales prellenados |
| `_renderizarTarjetaMeta()` | Muestra la tarjeta con portada e información del título seleccionado |
| `_renderizarEvaluacion()` | Construye el formulario completo: puntuación, calculadora, chips, listas y evaluaciones |
| `_construirSeccionExtra(cfg, ed)` | Genera la sección específica para fanfic (fandom, ship, canon...) o webcomic |
| `usarDatosManuales()` | Recoge los campos manuales y los guarda en `EstadoApp.metaActual` |
| `seleccionarResultado(indice)` | Toma un resultado de búsqueda y avanza al paso 2 |
| `agregarPunto(lista)` | Añade una nueva fila a la lista de puntos positivos o negativos |
| `quitarPunto(lista, indice)` | Elimina una fila y reindexea las restantes |
| `guardar()` | Recolecta todos los campos, construye el objeto reseña y lo guarda |

---

### `inicio.js`

| Función | Descripción |
|---------|-------------|
| `renderizar()` | Llama a las dos sub-funciones para pintar la vista de inicio completa |
| `_renderizarEstadisticas()` | Muestra pastillas con total de reseñas, promedio, libros y fan/web |
| `_renderizarResenasRecientes()` | Muestra las 3 reseñas más recientes como mini-tarjetas |

---

### `historial.js`

| Función | Descripción |
|---------|-------------|
| `renderizar()` | Inicializa listeners, el toggle de visualización y renderiza la grilla |
| `_obtenerFiltros()` | Lee los valores actuales de tipo, puntuación mínima y ordenamiento |
| `_filtrarYOrdenar(resenas, filtros)` | Aplica los tres filtros y devuelve el arreglo resultado |
| `_renderizarGrilla()` | Construye el contenedor (galería o lista) y delega cada item a `Visualizacion` |

---

### `visualizacion.js`

| Función | Descripción |
|---------|-------------|
| `inicializar()` | Lee la preferencia guardada y vincula los botones de toggle |
| `_cambiar(modo)` | Guarda la nueva preferencia y re-renderiza la grilla |
| `construirItem(resena)` | Delega a galería o lista según el modo activo |
| `claseContenedor()` | Devuelve la clase CSS del contenedor (`grilla-tarjetas` o `lista-compacta`) |
| `_construirTarjetaGaleria(resena)` | Genera la tarjeta visual con portada, tipo, título y puntuación |
| `_construirFilaLista(resena)` | Genera la fila compacta con imagen pequeña, título y metadatos en línea |

---

### `detalle.js`

| Función | Descripción |
|---------|-------------|
| `abrir(idResena)` | Busca la reseña por ID, la guarda en estado y navega a la vista detalle |
| `renderizar()` | Construye y renderiza el HTML completo del detalle de la reseña activa |
| `_construirSeccionEspecifica(resena, cfg)` | Genera la sección de datos propios de fanfic o webcomic |
| `_construirFechasHTML(formulario, fecha)` | Muestra fechas de inicio, fin y fecha de reseña formateadas |
| `_construirEtiquetasHTML(etiquetas)` | Muestra los chips en modo solo lectura; compatible con formato antiguo |
| `_construirInfoExtraHTML(meta)` | Sección de reparto, productora y país (películas/series) |
| `editar()` | Carga la reseña en `datosEdicion` y navega al formulario |
| `eliminar()` | Borra la reseña del arreglo, guarda y vuelve al historial |
| `copiar()` | Genera texto formateado con todos los campos y lo copia al portapapeles |

---

### `estadisticas.js`

| Función | Descripción |
|---------|-------------|
| `renderizar()` | Construye y muestra todas las secciones de estadísticas |
| `_ranking(lista, limite)` | Cuenta frecuencias y devuelve los N elementos más repetidos |
| `_seccionResumen(resenas)` | Total, promedio general y top 3 mejor puntuadas |
| `_seccionPorTipo(resenas)` | Distribución de reseñas por tipo con barras de progreso |
| `_seccionAutores(resenas)` | Ranking de autores más leídos o vistos |
| `_seccionGeneros(resenas)` | Géneros más frecuentes entre todas las reseñas |
| `_seccionEtiquetas(resenas)` | Etiquetas/chips más usados globalmente |
| `_seccionFanfics(resenas)` | Fandoms más leídos y ships más frecuentes (solo fanfics) |
| `_seccionPalabras(resenas)` | Estimación de palabras leídas basada en tipo y longitud declarada |

---

### `exportacion.js`

| Función | Descripción |
|---------|-------------|
| `exportarJSON()` | Descarga todas las reseñas como archivo `.json` con formato legible |
| `exportarCSV()` | Genera un `.csv` con una fila por reseña y todos los campos como columnas |
| `exportarMarkdown()` | Genera un `.md` con cada reseña como sección con encabezados y listas |
| `_construirBloqueMarkdown(resena)` | Construye el bloque Markdown de una reseña individual |

---

## 6. Flujo de la aplicación

```
Inicio
  └── Ver últimas reseñas y estadísticas rápidas
       └── [+ Nueva reseña]
             ├── Paso 1: Seleccionar tipo de contenido
             │     ├── Búsqueda automática (Open Library / TMDB / URL)
             │     └── Entrada manual de datos
             │
             └── Paso 2: Formulario de evaluación
                   ├── Fechas de inicio y fin
                   ├── Puntuación (slider + calculadora ponderada)
                   ├── Sección específica (fanfic / webcomic)
                   ├── Etiquetas/chips estilo AO3
                   ├── Opinión rápida (¿volvería? / ¿recomendaría?)
                   ├── Listas: me gustó / no me gustó
                   ├── Evaluación objetiva (radio buttons por criterio)
                   ├── Momento ideal
                   └── Notas personales
                         └── [Guardar] → localStorage

Historial
  ├── Filtrar por tipo / puntuación mínima / orden
  ├── Toggle galería ⊞ / lista ☰
  └── Abrir reseña
        ├── Ver detalle completo
        ├── Copiar al portapapeles
        ├── Editar (vuelve al formulario prellenado)
        └── Eliminar (con confirmación)

Estadísticas 📊
  ├── Resumen general
  ├── Distribución por tipo
  ├── Autores, géneros y etiquetas más usados
  ├── Fandoms y ships (fanfics)
  └── Palabras estimadas leídas

Exportar (desde el historial)
  └── JSON / CSV / Markdown
```

---

## 7. Almacenamiento de datos

Toda la información se guarda en el navegador del usuario usando la API `localStorage`. No hay servidor ni base de datos externa.

**Clave de almacenamiento:** `resenas-v3`

### Estructura de una reseña

```json
{
  "id": "1711234567890",
  "tipo": "libro",
  "puntuacion": 8.5,
  "fecha": "2025-03-15T20:00:00.000Z",
  "meta": {
    "titulo": "El nombre del viento",
    "autor": "Patrick Rothfuss",
    "anio": "2007",
    "serie": "Crónica del asesino de reyes",
    "generos": ["Fantasía", "Aventura"],
    "portada": "https://covers.openlibrary.org/...",
    "urlFuente": "https://openlibrary.org/...",
    "isbn": "978-8401337208",
    "sinopsis": "La historia de Kvothe...",
    "reparto": "",
    "productora": "",
    "pais": ""
  },
  "formulario": {
    "puntuacion": 8.5,
    "fechaInicio": "2025-02-01",
    "fechaFin": "2025-03-10",
    "releer": "Sí",
    "recomendar": "Sí",
    "etiquetas": ["Slow burn", "Emotivo", "Prosa poética"],
    "gustó": ["La construcción del mundo", "El sistema de magia"],
    "noGustó": ["El ritmo en la parte final"],
    "evaluaciones": {
      "ritmo": "Medio",
      "personajes": "Alta",
      "originalidad": "Alta",
      "escritura": "Excelente"
    },
    "momento": "Para leer en una tarde tranquila",
    "notas": "Uno de mis libros favoritos de todos los tiempos."
  }
}
```

### Preferencias del usuario (también en localStorage)

| Clave | Valores posibles | Descripción |
|-------|-----------------|-------------|
| `preferencia-modo` | `sistema` / `oscuro` / `claro` | Modo de color activo |
| `preferencia-vista-historial` | `galeria` / `lista` | Modo de visualización del historial |

---

## 8. Control de versiones

### v1.0.0 — Versión inicial
**Archivo:** `diario-resenas.html` (monolítico, un solo archivo)

- Tipos de contenido: libro, película, serie, cómic, fanfic, webcomic
- Formulario de evaluación con slider de puntuación y calculadora ponderada
- Búsqueda automática vía Open Library y TMDB
- Extracción de metadatos desde URL (fanfics y webcomics)
- Historial con filtros y ordenamiento
- Vista detalle con edición, copia y eliminación
- Exportación a JSON, CSV y Markdown
- Almacenamiento en localStorage

---

### v2.0.0 — Refactorización arquitectónica
**Archivos:** proyecto multi-archivo con separación HTML / CSS / JS

**Cambios estructurales:**
- Separación completa en 22 archivos especializados
- Aplicación de principios Clean Code, SRP, DRY y KISS
- Nombres de variables y funciones en español, descriptivos y consistentes
- Eliminación de todos los manejadores `onclick` inline; reemplazados por `addEventListener`
- Estado global centralizado en `EstadoApp`
- Capa de datos separada (`js/datos/`) completamente agnóstica al framework

**Módulos nuevos creados:**
`almacenamiento`, `utilidades`, `interfaz`, `busqueda`, `formulario`, `inicio`, `historial`, `detalle`, `exportacion`

---

### v2.1.0 — Nuevas funcionalidades (fase 1)
**Responde a:** puntos 2, 6 y 1/8 de la lista de mejoras

- **Modo oscuro:** automático por `prefers-color-scheme` + botón de ciclo 🌓 / 🌙 / ☀️ con memoria en localStorage
- **Etiquetas tipo AO3:** sistema de chips predefinidos por categorías (tono, estructura, relaciones, universo, advertencias) con soporte de chips personalizados; datos separados en `js/datos/etiquetas.js`
- **Campo de fecha triple:** tres inputs separados DD / MM / AAAA con conversión automática a ISO 8601, reemplazando el `input[type=date]` nativo

**Módulos nuevos:** `modoOscuro`, `chips`, `fecha`

---

### v2.2.0 — Nuevas funcionalidades (fase 2)
**Responde a:** puntos 3, 4, 5, 7, 8, 9, 10 y 11 de la lista de mejoras

**Datos nuevos en el formulario:**
- ISBN para libros y cómics
- Reparto, productora y país de origen para películas y series
- Sinopsis en todos los tipos de contenido

**Interfaz:**
- Favicon emoji SVG en el `<head>`
- Fechas de inicio y finalización en todos los formularios
- Criterios de evaluación ampliados en películas/series: Fotografía/Dirección, Música/BSO, Vestuario/Diseño (radio buttons: Regular / Buena / Excelente)

**Vista de estadísticas (nueva):**
- Botón 📊 en la barra de navegación
- Ranking de autores, géneros, etiquetas, fandoms y ships
- Estimación de palabras leídas
- Top 3 mejor puntuadas y distribución por tipo

**Toggle de visualización en el historial:**
- Vista galería ⊞ (tarjetas con portada)
- Vista lista ☰ (filas compactas)
- Preferencia guardada en localStorage

**Módulos nuevos:** `estadisticas`, `visualizacion`

---

## 9. Cómo usar la app

### Opción A — Archivo local (sin internet después de la primera carga)

1. Descomprime el archivo `.zip` descargado
2. Abre la carpeta `diario-resenas`
3. Haz doble clic en `index.html`
4. Se abre en tu navegador predeterminado

**En el celular:** transfiere la carpeta completa y abre `index.html` desde el explorador de archivos. En Chrome, usa *"Añadir a pantalla de inicio"* para acceso rápido.

### Opción B — GitHub Pages (acceso desde cualquier dispositivo)

1. Crea un repositorio en [github.com](https://github.com)
2. Sube todos los archivos de la carpeta `diario-resenas`
3. Ve a **Settings → Pages → Source → main**
4. GitHub genera un link público tipo `tuusuario.github.io/diario-resenas`

> **Nota de privacidad:** el código es público pero tus reseñas se guardan solo en tu dispositivo (localStorage), nunca en GitHub.

### Requisitos

- Navegador moderno: Chrome 80+, Safari 14+, Firefox 75+, Edge 80+
- Conexión a internet solo para la búsqueda automática de portadas (Open Library / TMDB)
- Sin instalación, sin cuenta, sin servidor

---

*Documentación generada el 27 de marzo de 2026.*

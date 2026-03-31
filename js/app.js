/**
 * app.js
 * Punto de entrada principal de la aplicación.
 *
 * Responsabilidades:
 *   1. Declarar el estado global compartido (EstadoApp).
 *   2. Vincular los eventos de los elementos persistentes del DOM (nav, botones fijos).
 *   3. Inicializar la aplicación al cargar la página.
 *
 * Los módulos específicos (Inicio, Historial, Formulario, Detalle, Exportacion)
 * leen y escriben EstadoApp según necesiten, pero nunca lo redeclaran.
 */

// ── Estado global de la aplicación ──────────────────────────────────────────
// Un único objeto centralizado evita variables sueltas y facilita la depuración.

const EstadoApp = {
  resenas:              [],   // Arreglo maestro de reseñas
  vistaActual:          'inicio',
  tipoSeleccionado:     'libro',
  metaActual:           null, // Metadatos del título en el formulario activo
  datosEdicion:         null, // Reseña siendo editada (null = modo creación)
  resultadosBusqueda:   [],   // Resultados de la última búsqueda
  resenaSeleccionada:   null, // Reseña abierta en la vista detalle
  confirmarEliminacion: false,
};

// ── Inicialización ───────────────────────────────────────────────────────────

function inicializarApp() {
  ModoOscuro.inicializar();             // Antes de renderizar para evitar flash de modo incorrecto
  EstadoApp.resenas = Almacenamiento.cargarResenas();
  vincularEventosGlobales();
  mostrarVista('inicio');
}

// ── Eventos del DOM persistentes (navegación y botones fijos) ────────────────

function vincularEventosGlobales() {
  // Marca de navegación (logo)
  document.getElementById('nav-brand').addEventListener('click', irAInicio);

  // Botones de la barra de navegación
  document.getElementById('btn-inicio').addEventListener('click', () => mostrarVista('inicio'));
  document.getElementById('btn-formulario').addEventListener('click', () => {
    EstadoApp.datosEdicion = null;
    mostrarVista('formulario');
  });
  document.getElementById('btn-historial').addEventListener('click', () => mostrarVista('historial'));
  document.getElementById('btn-estadisticas').addEventListener('click', () => mostrarVista('estadisticas'));

  // Botón "nueva reseña" del hero
  document.getElementById('btn-nueva-resena').addEventListener('click', () => {
    EstadoApp.datosEdicion = null;
    mostrarVista('formulario');
  });

  // Botones de acciones del formulario (cancelar y guardar)
  document.getElementById('btn-cancelar-formulario').addEventListener('click', () => {
    EstadoApp.datosEdicion = null;
    mostrarVista('historial');
  });
  document.getElementById('btn-guardar-resena').addEventListener('click', () => Formulario.guardar());

  // Atajo de teclado: Enter en el campo de búsqueda dispara la búsqueda
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && EstadoApp.vistaActual === 'formulario') {
      const inputBusqueda = document.getElementById('input-busqueda');
      if (inputBusqueda && document.activeElement === inputBusqueda) {
        Busqueda.ejecutar();
      }
    }
  });
}

// ── Arranque ─────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', inicializarApp);

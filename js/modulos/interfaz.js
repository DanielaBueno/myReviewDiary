/**
 * interfaz.js
 * Responsabilidad: controlar elementos globales de la interfaz.
 * Incluye: navegación entre vistas, notificaciones toast, overlay de carga.
 */

// ── Navegación ──────────────────────────────────────────────

const VISTAS_DISPONIBLES = ['inicio', 'formulario', 'historial', 'detalle', 'estadisticas'];

/**
 * Cambia la vista visible y actualiza el estado activo de los botones de nav.
 * @param {string} nombreVista
 */
function mostrarVista(nombreVista) {
  VISTAS_DISPONIBLES.forEach(vista => {
    const elementoVista = document.getElementById(`vista-${vista}`);
    const botonNav      = document.getElementById(`btn-${vista}`);

    elementoVista?.classList.toggle('oculto', vista !== nombreVista);
    botonNav?.classList.toggle('activo', vista === nombreVista);
  });

  EstadoApp.vistaActual = nombreVista;

  // Ejecutar renderizado específico de cada vista
  if (nombreVista === 'inicio')       Inicio.renderizar();
  if (nombreVista === 'historial')    Historial.renderizar();
  if (nombreVista === 'formulario')   Formulario.inicializar();
  if (nombreVista === 'estadisticas') Estadisticas.renderizar();
  if (nombreVista === 'detalle' && EstadoApp.resenaSeleccionada) Detalle.renderizar();
}

/**
 * Navega a la vista de inicio y limpia el modo edición.
 */
function irAInicio() {
  EstadoApp.datosEdicion = null;
  mostrarVista('inicio');
}

// ── Toast ────────────────────────────────────────────────────

let temporizadorToast;

/**
 * Muestra una notificación temporal en la parte inferior de la pantalla.
 * @param {string} mensaje
 */
function mostrarToast(mensaje) {
  const elemento = document.getElementById('toast');
  elemento.textContent = mensaje;
  elemento.classList.remove('oculto');

  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => elemento.classList.add('oculto'), 2800);
}

// ── Overlay de carga ─────────────────────────────────────────

/**
 * Muestra u oculta el overlay de carga con un mensaje personalizable.
 * @param {boolean} visible
 * @param {string} [mensaje='buscando...']
 */
function mostrarCarga(visible, mensaje = 'buscando...') {
  document.getElementById('overlay-carga').classList.toggle('oculto', !visible);
  document.getElementById('mensaje-carga').textContent = mensaje;
}

// ── Descarga de archivos ─────────────────────────────────────

/**
 * Descarga un contenido de texto como archivo.
 * @param {string} nombreArchivo
 * @param {string} contenido
 * @param {string} tipoMime
 */
function descargarArchivo(nombreArchivo, contenido, tipoMime) {
  const enlace = document.createElement('a');
  enlace.href     = `data:${tipoMime};charset=utf-8,${encodeURIComponent(contenido)}`;
  enlace.download = nombreArchivo;
  enlace.click();
}

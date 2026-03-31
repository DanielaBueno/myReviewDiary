/**
 * historial.js
 * Responsabilidad: renderizar la vista de historial con filtros,
 * ordenamiento y grilla/lista de reseñas.
 * Delega la construcción de cada item a Visualizacion.
 */

const Historial = {

  renderizar() {
    Historial._agregarListeners();
    Visualizacion.inicializar();
    Historial._renderizarGrilla();
  },

  _agregarListeners() {
    document.getElementById('filtro-tipo')?.addEventListener('change', () => Historial._renderizarGrilla());
    document.getElementById('selector-orden')?.addEventListener('change', () => Historial._renderizarGrilla());
    document.getElementById('filtro-puntuacion-min')?.addEventListener('input', e => {
      const valor = parseFloat(e.target.value);
      document.getElementById('etiqueta-puntuacion-min').textContent = `puntuación mín. ${valor}`;
      Historial._renderizarGrilla();
    });
    document.getElementById('btn-exportar-json')?.addEventListener('click', () => Exportacion.exportarJSON());
    document.getElementById('btn-exportar-csv')?.addEventListener('click', () => Exportacion.exportarCSV());
    document.getElementById('btn-exportar-markdown')?.addEventListener('click', () => Exportacion.exportarMarkdown());
  },

  _obtenerFiltros() {
    return {
      tipo:          document.getElementById('filtro-tipo')?.value || 'todos',
      puntuacionMin: parseFloat(document.getElementById('filtro-puntuacion-min')?.value || 0),
      orden:         document.getElementById('selector-orden')?.value || 'fecha',
    };
  },

  _filtrarYOrdenar(resenas, filtros) {
    return resenas
      .filter(r => filtros.tipo === 'todos' || r.tipo === filtros.tipo)
      .filter(r => r.puntuacion >= filtros.puntuacionMin)
      .sort((a, b) => {
        if (filtros.orden === 'fecha')      return new Date(b.fecha) - new Date(a.fecha);
        if (filtros.orden === 'puntuacion') return b.puntuacion - a.puntuacion;
        return a.meta.titulo.localeCompare(b.meta.titulo);
      });
  },

  _renderizarGrilla() {
    const filtros = Historial._obtenerFiltros();
    const resenas = Historial._filtrarYOrdenar(EstadoApp.resenas, filtros);
    const grilla  = document.getElementById('grilla-historial');

    if (!resenas.length) {
      grilla.innerHTML = '<div class="estado-vacio">🌾 no hay reseñas aquí todavía...</div>';
      return;
    }

    grilla.innerHTML = `
      <div class="${Visualizacion.claseContenedor()}">
        ${resenas.map(r => Visualizacion.construirItem(r)).join('')}
      </div>`;

    grilla.querySelectorAll('[data-id]').forEach(el => {
      el.addEventListener('click', () => Detalle.abrir(el.dataset.id));
    });
  },
};

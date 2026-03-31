/**
 * inicio.js  →  (renombrado a historial pero este es el módulo de la vista Inicio)
 * Responsabilidad: renderizar la vista de inicio con estadísticas y últimas reseñas.
 */

const Inicio = {
  renderizar() {
    Inicio._renderizarEstadisticas();
    Inicio._renderizarResenasRecientes();
  },

  _renderizarEstadisticas() {
    const resenas    = EstadoApp.resenas;
    const totalLibros = resenas.filter(r => r.tipo === 'libro').length;
    const totalFanWeb = resenas.filter(r => r.tipo === 'webcomic' || r.tipo === 'fanfic').length;
    const promedio    = resenas.length
      ? (resenas.reduce((suma, r) => suma + r.puntuacion, 0) / resenas.length).toFixed(1)
      : null;

    document.getElementById('estadisticas-inicio').innerHTML = `
      <div class="pastilla-estadistica">📚 ${resenas.length} reseñas</div>
      ${promedio ? `<div class="pastilla-estadistica">🍃 promedio ${promedio}/10</div>` : ''}
      <div class="pastilla-estadistica">🌿 ${totalLibros} libros</div>
      <div class="pastilla-estadistica">🌐 ${totalFanWeb} fan/web</div>
    `;
  },

  _renderizarResenasRecientes() {
    const contenedor = document.getElementById('resenas-recientes');
    const recientes  = [...EstadoApp.resenas]
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
      .slice(0, 3);

    if (!recientes.length) {
      contenedor.innerHTML = '';
      return;
    }

    const tarjetasHTML = recientes.map(resena => {
      const tipo = obtenerTipo(resena.tipo);
      return `
        <div class="mini-tarjeta">
          <span class="mini-tipo">${tipo.emoji}</span>
          <p class="mini-titulo">${escaparHTML(resena.meta.titulo)}</p>
          <div style="font-size:.9rem;letter-spacing:1px;margin-top:.3rem">${mostrarHojas(resena.puntuacion)}</div>
        </div>
      `;
    }).join('');

    contenedor.innerHTML = `
      <section class="resenas-recientes">
        <h2 class="titulo-seccion">📖 últimas reseñas</h2>
        <div class="fila-tarjetas">${tarjetasHTML}</div>
      </section>
    `;
  },
};

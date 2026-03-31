/**
 * visualizacion.js
 * Responsabilidad: gestionar el tipo de vista del historial.
 *
 * Modos:
 *   galeria  - grilla de tarjetas con portada (comportamiento actual)
 *   lista    - filas compactas con puntuación, título y fecha
 *
 * La preferencia se guarda en localStorage y se restaura al recargar.
 */

const Visualizacion = {

  CLAVE: 'preferencia-vista-historial',
  MODOS: { GALERIA: 'galeria', LISTA: 'lista' },

  obtenerModoActual() {
    return localStorage.getItem(Visualizacion.CLAVE) || Visualizacion.MODOS.GALERIA;
  },

  inicializar() {
    const modo = Visualizacion.obtenerModoActual();
    Visualizacion._actualizarBotones(modo);

    document.getElementById('btn-vista-galeria')?.addEventListener('click', () => {
      Visualizacion._cambiar(Visualizacion.MODOS.GALERIA);
    });
    document.getElementById('btn-vista-lista')?.addEventListener('click', () => {
      Visualizacion._cambiar(Visualizacion.MODOS.LISTA);
    });
  },

  _cambiar(modo) {
    localStorage.setItem(Visualizacion.CLAVE, modo);
    Visualizacion._actualizarBotones(modo);
    Historial._renderizarGrilla(); // re-renderiza con el nuevo modo
  },

  _actualizarBotones(modo) {
    document.getElementById('btn-vista-galeria')?.classList.toggle('activo', modo === Visualizacion.MODOS.GALERIA);
    document.getElementById('btn-vista-lista')?.classList.toggle('activo',   modo === Visualizacion.MODOS.LISTA);
  },

  /**
   * Construye la tarjeta o fila según el modo activo.
   * Llamado desde Historial._renderizarGrilla().
   */
  construirItem(resena) {
    const modo = Visualizacion.obtenerModoActual();
    return modo === Visualizacion.MODOS.LISTA
      ? Visualizacion._construirFilaLista(resena)
      : Visualizacion._construirTarjetaGaleria(resena);
  },

  /**
   * Devuelve la clase CSS del contenedor según el modo.
   */
  claseContenedor() {
    return Visualizacion.obtenerModoActual() === Visualizacion.MODOS.LISTA
      ? 'lista-compacta'
      : 'grilla-tarjetas';
  },

  // ── Galería (modo actual) ─────────────────────────────────────

  _construirTarjetaGaleria(resena) {
    const tipo        = obtenerTipo(resena.tipo);
    const primerGusto = (resena.formulario.gustó || []).filter(Boolean)[0] || '';
    const portadaHTML = resena.meta.portada
      ? `<img src="${escaparHTML(resena.meta.portada)}" class="tarjeta-portada" onerror="this.style.display='none'">`
      : '';

    return `
      <div class="tarjeta-resena" data-id="${resena.id}">
        ${portadaHTML}
        <div class="tarjeta-cuerpo">
          <span class="etiqueta-tipo" style="background:${tipo.color}">${tipo.emoji} ${tipo.etiqueta}</span>
          <div class="tarjeta-titulo">${escaparHTML(resena.meta.titulo)}</div>
          ${resena.meta.autor ? `<div class="tarjeta-autor">${escaparHTML(resena.meta.autor)}</div>` : ''}
          <div class="tarjeta-puntuacion">
            ${mostrarHojas(resena.puntuacion)}
            <span style="font-family:Nunito,sans-serif;font-size:.78rem;color:var(--color-musgo);font-weight:600">${resena.puntuacion}/10</span>
          </div>
          ${primerGusto ? `<div class="tarjeta-resumen">🌸 ${escaparHTML(primerGusto)}</div>` : ''}
          <div class="tarjeta-fecha">${formatearFecha(resena.fecha)}</div>
        </div>
      </div>`;
  },

  // ── Lista compacta ────────────────────────────────────────────

  _construirFilaLista(resena) {
    const tipo = obtenerTipo(resena.tipo);
    const portadaHTML = resena.meta.portada
      ? `<img src="${escaparHTML(resena.meta.portada)}" class="lista-portada" onerror="this.style.display='none'">`
      : `<div class="lista-portada-ph">${tipo.emoji}</div>`;

    return `
      <div class="fila-lista-resena" data-id="${resena.id}">
        ${portadaHTML}
        <div class="lista-cuerpo">
          <div class="lista-titulo">${escaparHTML(resena.meta.titulo)}</div>
          ${resena.meta.autor ? `<div class="lista-autor">${escaparHTML(resena.meta.autor)}</div>` : ''}
        </div>
        <div class="lista-meta">
          <div class="lista-hojas">${mostrarHojas(resena.puntuacion)}</div>
          <div class="lista-score">${resena.puntuacion}/10</div>
          <div class="lista-fecha">${formatearFecha(resena.fecha)}</div>
        </div>
      </div>`;
  },
};

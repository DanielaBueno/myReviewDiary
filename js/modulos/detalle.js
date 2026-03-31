/**
 * detalle.js
 * Vista de detalle completo de una reseña.
 * Muestra todos los campos nuevos: fechas, etiquetas, ISBN, reparto, sinopsis, etc.
 */

const Detalle = {

  abrir(idResena) {
    EstadoApp.resenaSeleccionada   = EstadoApp.resenas.find(r => r.id === idResena);
    EstadoApp.confirmarEliminacion = false;
    if (EstadoApp.resenaSeleccionada) mostrarVista('detalle');
  },

  renderizar() {
    const resena     = EstadoApp.resenaSeleccionada;
    const tipo       = obtenerTipo(resena.tipo);
    const cfg        = CONFIGURACION_FORMULARIO[resena.tipo];
    const formulario = resena.formulario;
    const meta       = resena.meta;

    const infoSerie = meta.serie
      ? meta.serie
      : (meta.fandom ? `Fandom: ${meta.fandom}` : (meta.plataforma ? `📍 ${meta.plataforma}` : ''));

    const portadaHTML = meta.portada
      ? `<img src="${escaparHTML(meta.portada)}" class="detalle-portada" onerror="this.style.display='none'">`
      : `<div class="detalle-portada-ph">${tipo.emoji}</div>`;

    const generosHTML = (meta.generos || []).length
      ? `<div class="meta-etiquetas" style="margin-top:.4rem">
           ${meta.generos.map(g => `<span class="meta-etiqueta">${escaparHTML(g)}</span>`).join('')}
         </div>`
      : '';

    const seccionEspecifica = Detalle._construirSeccionEspecifica(resena, cfg);
    const itemsGustó        = (formulario.gustó   || []).filter(Boolean);
    const itemsNoGustó      = (formulario.noGustó || []).filter(Boolean);
    const evaluacionHTML    = cfg.evaluaciones.map(ev => `
      <div class="detalle-fila">
        <span class="detalle-fila-etiqueta">${escaparHTML(ev.etiqueta)}</span>
        <span class="detalle-fila-valor">${escaparHTML(formulario.evaluaciones?.[ev.clave] || '—')}</span>
      </div>`).join('');

    const fechasHTML   = Detalle._construirFechasHTML(formulario, resena.fecha);
    const etiquetasHTML = Detalle._construirEtiquetasHTML(formulario.etiquetas || {});
    const infoExtraHTML = Detalle._construirInfoExtraHTML(meta);

    document.getElementById('contenido-detalle').innerHTML = `
      <button class="btn-fantasma pequeno" id="btn-volver-historial">← volver</button>

      <div class="detalle-hero">
        ${portadaHTML}
        <div style="flex:1">
          <span class="etiqueta-tipo" style="background:${tipo.color}">${tipo.emoji} ${tipo.etiqueta}</span>
          <div class="detalle-titulo">${escaparHTML(meta.titulo)}</div>
          ${meta.autor    ? `<div class="detalle-subtitulo">${escaparHTML(meta.autor)}</div>`     : ''}
          ${infoSerie     ? `<div class="detalle-extra">${escaparHTML(infoSerie)}</div>`          : ''}
          ${meta.anio     ? `<div class="detalle-extra">📅 ${escaparHTML(meta.anio)}</div>`      : ''}
          ${meta.isbn     ? `<div class="detalle-extra">📖 ISBN: ${escaparHTML(meta.isbn)}</div>` : ''}
          ${generosHTML}
          <div style="margin-top:.6rem;font-size:1rem;letter-spacing:1px">
            ${mostrarHojas(resena.puntuacion)}
            <span style="font-family:Nunito,sans-serif;font-size:.9rem;color:var(--color-musgo);font-weight:600;margin-left:.4rem">
              ${resena.puntuacion}/10
            </span>
          </div>
          ${fechasHTML}
        </div>
      </div>

      ${meta.sinopsis ? `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">📝 Sinopsis</div>
          <div class="detalle-texto-libre">${escaparHTML(meta.sinopsis)}</div>
        </div>` : ''}

      ${infoExtraHTML}
      ${seccionEspecifica}

      ${etiquetasHTML ? `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">🏷️ Etiquetas</div>
          ${etiquetasHTML}
        </div>` : ''}

      <div class="detalle-seccion">
        <div class="detalle-seccion-titulo">💭 Opinión rápida</div>
        <div class="detalle-fila">
          <span class="detalle-fila-etiqueta">${escaparHTML(cfg.releer.pregunta)}</span>
          <span class="detalle-fila-valor">${escaparHTML(formulario.releer || '—')}</span>
        </div>
        <div class="detalle-fila">
          <span class="detalle-fila-etiqueta">${escaparHTML(cfg.recomendar.pregunta)}</span>
          <span class="detalle-fila-valor">${escaparHTML(formulario.recomendar || '—')}</span>
        </div>
      </div>

      ${itemsGustó.length ? `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">🌸 ${escaparHTML(cfg.etiquetaGustó)}</div>
          <ul class="detalle-lista-puntos">${itemsGustó.map(i => `<li>${escaparHTML(i)}</li>`).join('')}</ul>
        </div>` : ''}

      ${itemsNoGustó.length ? `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">🍂 ${escaparHTML(cfg.etiquetaNoGustó)}</div>
          <ul class="detalle-lista-puntos negativos">${itemsNoGustó.map(i => `<li>${escaparHTML(i)}</li>`).join('')}</ul>
        </div>` : ''}

      <div class="detalle-seccion">
        <div class="detalle-seccion-titulo">📊 Evaluación objetiva</div>
        ${evaluacionHTML}
      </div>

      ${formulario.momento ? `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">🌙 ${escaparHTML(cfg.etiquetaMomento)}</div>
          <div style="font-size:.9rem;font-style:italic">${escaparHTML(formulario.momento)}</div>
        </div>` : ''}

      ${formulario.notas ? `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">✍️ ${escaparHTML(cfg.etiquetaNotas)}</div>
          <div class="detalle-texto-libre">${escaparHTML(formulario.notas)}</div>
        </div>` : ''}

      <div class="detalle-acciones">
        <button class="btn-fantasma" id="btn-copiar-resena">📋 copiar</button>
        <button class="btn-fantasma" id="btn-editar-resena">✏️ editar</button>
        <div id="zona-eliminar">${Detalle._construirBotonEliminar()}</div>
      </div>`;

    Detalle._agregarListeners();
  },

  // ── Helpers de secciones ──────────────────────────────────────

  _construirFechasHTML(formulario, fechaResena) {
    const partes = [];
    if (formulario.fechaInicio) partes.push(`📖 inicio: ${formatearFecha(formulario.fechaInicio)}`);
    if (formulario.fechaFin)    partes.push(`✅ fin: ${formatearFecha(formulario.fechaFin)}`);
    const textoFechas = partes.length
      ? partes.join('  ·  ')
      : `reseñado el ${formatearFecha(fechaResena)}`;
    return `<div class="detalle-fecha">${textoFechas}</div>`;
  },

  _construirEtiquetasHTML(etiquetas) {
    // etiquetas es ahora un arreglo plano de strings (nuevo formato)
    // Compatible con formato antiguo (objeto) por si hay reseñas guardadas antes
    const lista = Array.isArray(etiquetas)
      ? etiquetas
      : Object.values(etiquetas).flat().filter(v => typeof v === 'string' && v);

    return Chips.construirVistaDetalle(lista);
  },

  _construirInfoExtraHTML(meta) {
    const filas = [
      meta.reparto    && ['Reparto',       meta.reparto],
      meta.productora && ['Productora',    meta.productora],
      meta.pais       && ['País de origen',meta.pais],
    ].filter(Boolean);

    if (!filas.length) return '';
    return `
      <div class="detalle-seccion">
        <div class="detalle-seccion-titulo">🎬 Información adicional</div>
        ${filas.map(([etq, val]) => `
          <div class="detalle-fila">
            <span class="detalle-fila-etiqueta">${escaparHTML(etq)}</span>
            <span class="detalle-fila-valor">${escaparHTML(val)}</span>
          </div>`).join('')}
      </div>`;
  },

  _construirSeccionEspecifica(resena, cfg) {
    const formulario = resena.formulario;
    if (resena.tipo === 'fanfic') {
      const filas = [
        ['Fandom',     formulario.fandom],
        ['Ship',       formulario.ship],
        ['Canon / AU', formulario.canon],
        ['Longitud',   formulario.longitud],
        ['Estado',     formulario.estado],
        ['Plataforma', formulario.plataforma],
      ].filter(([, v]) => v);
      if (!filas.length) return '';
      const urlHTML = resena.meta.urlFuente
        ? `<a href="${escaparHTML(resena.meta.urlFuente)}" target="_blank"
              style="font-family:Nunito,sans-serif;font-size:.8rem;color:var(--color-salvia)">🔗 leer fanfic</a>` : '';
      return `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">📌 Datos del fanfic</div>
          ${filas.map(([e, v]) => `
            <div class="detalle-fila">
              <span class="detalle-fila-etiqueta">${escaparHTML(e)}</span>
              <span class="detalle-fila-valor">${escaparHTML(v)}</span>
            </div>`).join('')}
          ${urlHTML}
        </div>`;
    }
    if (resena.tipo === 'webcomic') {
      const filas = [
        ['Plataforma', formulario.plataforma || resena.meta.plataforma],
        ['Estado',     formulario.estadoWebcomic],
        ['Géneros',    (resena.meta.generos || []).join(', ')],
      ].filter(([, v]) => v);
      const urlHTML = resena.meta.urlFuente
        ? `<a href="${escaparHTML(resena.meta.urlFuente)}" target="_blank"
              style="font-family:Nunito,sans-serif;font-size:.8rem;color:var(--color-salvia)">🔗 leer webcomic</a>` : '';
      return `
        <div class="detalle-seccion">
          <div class="detalle-seccion-titulo">🌐 Datos del webcomic</div>
          ${filas.map(([e, v]) => `
            <div class="detalle-fila">
              <span class="detalle-fila-etiqueta">${escaparHTML(e)}</span>
              <span class="detalle-fila-valor">${escaparHTML(v)}</span>
            </div>`).join('')}
          ${urlHTML}
        </div>`;
    }
    return '';
  },

  // ── Eliminar ──────────────────────────────────────────────────

  _construirBotonEliminar() {
    return EstadoApp.confirmarEliminacion
      ? `<div class="fila-confirmar-eliminar">
           <span>¿segura?</span>
           <button class="btn-peligro" id="btn-confirmar-eliminar">sí</button>
           <button class="btn-fantasma pequeno" id="btn-cancelar-eliminar">no</button>
         </div>`
      : `<button class="btn-peligro" id="btn-eliminar-resena">🗑 eliminar</button>`;
  },

  _vincularListenersEliminar() {
    document.getElementById('btn-eliminar-resena')?.addEventListener('click', () => {
      EstadoApp.confirmarEliminacion = true;
      document.getElementById('zona-eliminar').innerHTML = Detalle._construirBotonEliminar();
      Detalle._vincularListenersEliminar();
    });
    document.getElementById('btn-confirmar-eliminar')?.addEventListener('click', () => Detalle.eliminar());
    document.getElementById('btn-cancelar-eliminar')?.addEventListener('click', () => {
      EstadoApp.confirmarEliminacion = false;
      document.getElementById('zona-eliminar').innerHTML = Detalle._construirBotonEliminar();
      Detalle._vincularListenersEliminar();
    });
  },

  eliminar() {
    EstadoApp.resenas = EstadoApp.resenas.filter(r => r.id !== EstadoApp.resenaSeleccionada.id);
    Almacenamiento.guardarResenas(EstadoApp.resenas);
    EstadoApp.resenaSeleccionada = null;
    mostrarVista('historial');
    mostrarToast('Reseña eliminada 🍂');
  },

  editar() {
    EstadoApp.datosEdicion = EstadoApp.resenaSeleccionada;
    mostrarVista('formulario');
  },

  _agregarListeners() {
    document.getElementById('btn-volver-historial').addEventListener('click', () => mostrarVista('historial'));
    document.getElementById('btn-copiar-resena').addEventListener('click',   () => Detalle.copiar());
    document.getElementById('btn-editar-resena').addEventListener('click',   () => Detalle.editar());
    Detalle._vincularListenersEliminar();
  },

  // ── Copiar ────────────────────────────────────────────────────

  async copiar() {
    const resena     = EstadoApp.resenaSeleccionada;
    const formulario = resena.formulario;
    const cfg        = CONFIGURACION_FORMULARIO[resena.tipo];
    const tipo       = obtenerTipo(resena.tipo);

    // Etiquetas: nuevo formato es arreglo plano; formato antiguo era objeto por categoría
    const etiquetas = formulario.etiquetas || [];
    const etiquetasTexto = Array.isArray(etiquetas)
      ? etiquetas
      : Object.values(etiquetas).flat().filter(v => typeof v === 'string' && v);

    const lineas = [
      `${tipo.emoji} ${resena.meta.titulo}`,
      resena.meta.autor  ? `✍️ ${resena.meta.autor}` : '',
      resena.meta.anio   ? `📅 ${resena.meta.anio}`  : '',
      resena.meta.isbn   ? `📖 ISBN: ${resena.meta.isbn}` : '',
      `⭐ ${resena.puntuacion}/10  ${mostrarHojas(resena.puntuacion)}`,
      formulario.fechaInicio ? `📖 Inicio: ${formatearFecha(formulario.fechaInicio)}` : '',
      formulario.fechaFin    ? `✅ Fin: ${formatearFecha(formulario.fechaFin)}`        : '',
      etiquetasTexto.length  ? `🏷️ ${etiquetasTexto.join(' · ')}` : '',
      '',
      formulario.releer     ? `${cfg.releer.pregunta} ${formulario.releer}`         : '',
      formulario.recomendar ? `${cfg.recomendar.pregunta} ${formulario.recomendar}` : '',
      '',
      (formulario.gustó   || []).filter(Boolean).length
        ? `🌸 ${cfg.etiquetaGustó}:\n${formulario.gustó.filter(Boolean).map(l => `  • ${l}`).join('\n')}` : '',
      (formulario.noGustó || []).filter(Boolean).length
        ? `🍂 ${cfg.etiquetaNoGustó}:\n${formulario.noGustó.filter(Boolean).map(l => `  • ${l}`).join('\n')}` : '',
      '',
      `📊 Evaluación:\n${cfg.evaluaciones.map(ev => `  ${ev.etiqueta}: ${formulario.evaluaciones?.[ev.clave] || '—'}`).join('\n')}`,
      formulario.momento ? `\n🌙 ${cfg.etiquetaMomento}: ${formulario.momento}` : '',
      formulario.notas   ? `\n✍️ ${cfg.etiquetaNotas}:\n${formulario.notas}`    : '',
      `\nReseñado el ${formatearFecha(resena.fecha)}`,
    ].filter(Boolean).join('\n');

    await navigator.clipboard.writeText(lineas);
    mostrarToast('Copiado al portapapeles 🌿');
  },
};

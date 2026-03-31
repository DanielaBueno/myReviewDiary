/**
 * formulario.js
 * Gestiona el formulario de nueva/editar reseña.
 * Incluye: paso 1 (búsqueda/manual), paso 2 (evaluación completa).
 *
 * Nuevas funcionalidades:
 *  - Campos tipo textarea y fecha en panel manual
 *  - Fechas de inicio y finalización (input date, opcionales)
 *  - Sistema de etiquetas por categorías (chips + texto libre)
 *  - Sinopsis en todos los tipos
 *  - ISBN en libros/cómics
 *  - Reparto, productora, país en películas/series
 */

const Formulario = {

  // ── Inicialización ────────────────────────────────────────────

  inicializar() {
    EstadoApp.metaActual         = EstadoApp.datosEdicion ? EstadoApp.datosEdicion.meta : null;
    EstadoApp.resultadosBusqueda = [];

    document.getElementById('formulario-titulo').textContent =
      EstadoApp.datosEdicion ? '✏️ Editar reseña' : '🌱 Nueva reseña';

    EstadoApp.tipoSeleccionado = EstadoApp.datosEdicion
      ? EstadoApp.datosEdicion.tipo
      : 'libro';

    Formulario._renderizarPestanas();

    if (EstadoApp.datosEdicion && EstadoApp.metaActual) {
      Formulario.mostrarPaso(2);
    } else {
      Formulario.mostrarPaso(1);
    }
  },

  // ── Pestañas de tipo ──────────────────────────────────────────

  _renderizarPestanas() {
    const contenedor = document.getElementById('pestanas-tipo');
    contenedor.innerHTML = TIPOS_CONTENIDO.map(tipo => {
      const activo = EstadoApp.tipoSeleccionado === tipo.id;
      const estilo = activo ? `background:${tipo.color};border-color:${tipo.color};color:#fff;` : '';
      return `<button class="pestana-tipo" style="${estilo}" data-tipo="${tipo.id}">${tipo.emoji} ${tipo.etiqueta}</button>`;
    }).join('');

    contenedor.querySelectorAll('.pestana-tipo').forEach(boton => {
      boton.addEventListener('click', () => {
        EstadoApp.tipoSeleccionado = boton.dataset.tipo;
        Formulario._renderizarPestanas();
        Formulario._renderizarPaso1();
      });
    });
  },

  // ── Paso 1 ────────────────────────────────────────────────────

  mostrarPaso(numeroPaso) {
    document.getElementById('formulario-paso1').classList.toggle('oculto', numeroPaso !== 1);
    document.getElementById('formulario-paso2').classList.toggle('oculto', numeroPaso !== 2);
    if (numeroPaso === 1) Formulario._renderizarPaso1();
    if (numeroPaso === 2) { Formulario._renderizarTarjetaMeta(); Formulario._renderizarEvaluacion(); }
  },

  _renderizarPaso1() {
    const tiposConUrl   = ['fanfic', 'webcomic'];
    const esConUrl      = tiposConUrl.includes(EstadoApp.tipoSeleccionado);
    const nombresTipo   = { libro: 'libro', pelicula: 'película', serie: 'serie', comic: 'cómic o manga' };
    const cajaBusqueda  = document.getElementById('contenido-busqueda');

    if (esConUrl) {
      const esWebcomic = EstadoApp.tipoSeleccionado === 'webcomic';
      cajaBusqueda.innerHTML = `
        <label class="etiqueta-campo">URL del ${esWebcomic ? 'webcomic (Webtoon, Lezhin, Tapas...)' : 'fanfic (AO3, Wattpad, FF.net...)'}</label>
        <div class="fila-busqueda">
          <input class="input-campo" id="input-busqueda"
                 placeholder="${esWebcomic ? 'https://www.webtoons.com/...' : 'https://archiveofourown.org/works/...'}">
          <button class="btn-primario" id="btn-buscar">obtener</button>
        </div>
        <p class="nota-busqueda">💡 Se intentará extraer el título automáticamente.</p>`;
    } else {
      cajaBusqueda.innerHTML = `
        <label class="etiqueta-campo">¿Qué ${nombresTipo[EstadoApp.tipoSeleccionado] || 'contenido'} quieres reseñar?</label>
        <div class="fila-busqueda">
          <input class="input-campo" id="input-busqueda" placeholder="Escribe el título...">
          <button class="btn-primario" id="btn-buscar">buscar</button>
        </div>
        <p class="nota-busqueda">${['libro', 'comic'].includes(EstadoApp.tipoSeleccionado) ? '📚 Open Library' : '🎬 The Movie Database (TMDB)'}</p>`;
    }

    document.getElementById('btn-buscar').addEventListener('click', () => Busqueda.ejecutar());
    document.getElementById('resultados-busqueda').classList.add('oculto');
    document.getElementById('lista-resultados').innerHTML = '';

    document.getElementById('panel-manual-titulo').textContent = esConUrl
      ? '✏️ O ingresa manualmente:'
      : '✏️ ¿No encontraste lo que buscas? Ingrésalo manualmente:';

    Formulario._renderizarCamposManuales(
      'campos-manuales',
      CAMPOS_META[EstadoApp.tipoSeleccionado] || CAMPOS_META.libro,
      {}
    );

    if (EstadoApp.datosEdicion?.meta) Formulario._prellenarCamposManuales(EstadoApp.datosEdicion.meta);
    document.getElementById('btn-usar-manual').addEventListener('click', Formulario.usarDatosManuales);
  },

  // ── Campos manuales (soporta texto, textarea y fecha) ─────────

  _renderizarCamposManuales(idContenedor, campos, valores) {
    const contenedor = document.getElementById(idContenedor);
    if (!contenedor) return;

    contenedor.innerHTML = `
      <div class="grilla-manual">
        ${campos.map(campo => {
          const claseAncho = campo.anchoCompleto ? 'campo-manual ancho-completo' : 'campo-manual';
          const inputHTML  = Formulario._inputParaCampo(campo, valores, idContenedor);
          return `
            <div class="${claseAncho}">
              <label class="etiqueta-campo">${escaparHTML(campo.etiqueta)}${campo.opcional ? ' <span style="font-size:.72rem;opacity:.6">(opcional)</span>' : ''}</label>
              ${inputHTML}
            </div>`;
        }).join('')}
      </div>`;
  },

  _inputParaCampo(campo, valores, prefijo) {
    const idElemento = `campo-${prefijo}-${campo.id}`;

    if (campo.tipo === 'textarea') {
      const valor = valores[campo.id] || '';
      return `<textarea class="textarea-campo" id="${idElemento}" rows="2"
                placeholder="${escaparHTML(campo.placeholder || '')}"
                style="resize:vertical;min-height:60px">${escaparHTML(valor)}</textarea>`;
    }

    if (campo.tipo === 'fecha') {
      const valor = valores[campo.id] || '';
      return Fecha.construirCampoTriple(idElemento, valor);
    }

    // Texto por defecto
    let valor = '';
    if (campo.id === 'generos' && valores.generos) valor = valores.generos.join(', ');
    else if (campo.id === 'url') valor = valores.urlFuente || valores.url || '';
    else valor = valores[campo.id] || '';

    return `<input type="text" class="input-campo-completo" id="${idElemento}"
              placeholder="${escaparHTML(campo.placeholder || '')}"
              value="${escaparHTML(valor)}">`;
  },

  _prellenarCamposManuales(meta) {
    const campos = CAMPOS_META[EstadoApp.tipoSeleccionado] || [];
    campos.forEach(campo => {
      const el = document.getElementById(`campo-campos-manuales-${campo.id}`);
      if (!el) return;
      if (campo.id === 'generos') el.value = (meta.generos || []).join(', ');
      else if (campo.id === 'url') el.value = meta.urlFuente || meta.url || '';
      else el.value = meta[campo.id] || '';
    });
  },

  _recolectarCamposManuales(prefijoContenedor) {
    const campos    = CAMPOS_META[EstadoApp.tipoSeleccionado] || [];
    const resultado = {};
    campos.forEach(campo => {
      const el    = document.getElementById(`campo-${prefijoContenedor}-${campo.id}`);
      const valor = el ? el.value.trim() : '';
      if (campo.id === 'generos')   resultado.generos   = parsearGeneros(valor);
      else if (campo.id === 'url')  resultado.urlFuente = valor;
      else                          resultado[campo.id] = valor;
    });
    return resultado;
  },

  usarDatosManuales() {
    const datos = Formulario._recolectarCamposManuales('campos-manuales');
    if (!datos.titulo) { mostrarToast('El título es obligatorio 🌾'); return; }
    EstadoApp.metaActual = {
      titulo:     datos.titulo,
      autor:      datos.autor      || '',
      anio:       datos.anio       || '',
      serie:      datos.serie      || '',
      generos:    datos.generos    || [],
      portada:    null,
      urlFuente:  datos.urlFuente  || document.getElementById('input-busqueda')?.value.trim() || '',
      fandom:     datos.fandom     || '',
      ship:       datos.ship       || '',
      plataforma: datos.plataforma || '',
      isbn:       datos.isbn       || '',
      reparto:    datos.reparto    || '',
      productora: datos.productora || '',
      pais:       datos.pais       || '',
      sinopsis:   datos.sinopsis   || '',
    };
    Formulario.mostrarPaso(2);
  },

  seleccionarResultado(indice) {
    const r = EstadoApp.resultadosBusqueda[indice];
    EstadoApp.metaActual = {
      titulo: r.titulo, autor: r.autor || '', serie: r.serie || '',
      anio: r.anio || '', generos: r.generos || [],
      portada: r.portada || null, urlFuente: r.urlFuente || '',
    };
    document.getElementById('resultados-busqueda').classList.add('oculto');
    Formulario.mostrarPaso(2);
  },

  prellenarCamposExtraidos(extraido) {
    const campos = CAMPOS_META[EstadoApp.tipoSeleccionado] || [];
    campos.forEach(campo => {
      const el = document.getElementById(`campo-campos-manuales-${campo.id}`);
      if (!el) return;
      if (campo.id === 'titulo'     && extraido.titulo)     el.value = extraido.titulo;
      if (campo.id === 'autor'      && extraido.autor)      el.value = extraido.autor;
      if (campo.id === 'plataforma' && extraido.plataforma) el.value = extraido.plataforma;
    });
  },

  // ── Paso 2: tarjeta de meta ───────────────────────────────────

  _renderizarTarjetaMeta() {
    if (!EstadoApp.metaActual) return;
    const tipo     = obtenerTipo(EstadoApp.tipoSeleccionado);
    const meta     = EstadoApp.metaActual;
    const serie    = meta.serie
      ? meta.serie
      : (meta.fandom ? `Fandom: ${meta.fandom}` : (meta.plataforma ? `📍 ${meta.plataforma}` : ''));
    const infoExtra = [meta.autor, meta.anio].filter(Boolean).join(' · ');
    const portadaHTML = meta.portada
      ? `<img src="${escaparHTML(meta.portada)}" class="meta-portada" onerror="this.style.display='none'">`
      : `<div class="meta-portada-ph">${tipo.emoji}</div>`;
    const generosHTML = (meta.generos || []).length
      ? `<div class="meta-etiquetas">${meta.generos.map(g => `<span class="meta-etiqueta">${escaparHTML(g)}</span>`).join('')}</div>`
      : '';

    document.getElementById('tarjeta-meta').innerHTML = `
      ${portadaHTML}
      <div style="flex:1">
        <div style="margin-bottom:.25rem">
          <span class="etiqueta-tipo" style="background:${tipo.color}">${tipo.emoji} ${tipo.etiqueta}</span>
        </div>
        <div class="meta-titulo">${escaparHTML(meta.titulo)}</div>
        ${infoExtra ? `<div class="meta-fila-info">${escaparHTML(infoExtra)}</div>` : ''}
        ${serie     ? `<div class="meta-fila-info">${escaparHTML(serie)}</div>` : ''}
        ${generosHTML}
        <div class="meta-acciones">
          <button class="btn-fantasma pequeno" id="btn-cambiar-meta">← cambiar</button>
          <button class="btn-fantasma pequeno" id="btn-editar-meta">✏️ editar datos</button>
        </div>
      </div>`;

    document.getElementById('btn-cambiar-meta').addEventListener('click', () => Formulario.mostrarPaso(1));
    document.getElementById('btn-editar-meta').addEventListener('click', Formulario._abrirEdicionMeta);
    document.getElementById('panel-editar-meta').classList.add('oculto');
  },

  _abrirEdicionMeta() {
    document.getElementById('panel-editar-meta').classList.remove('oculto');
    Formulario._renderizarCamposManuales(
      'campos-editar-meta',
      CAMPOS_META[EstadoApp.tipoSeleccionado] || [],
      EstadoApp.metaActual
    );
  },

  guardarEdicionMeta() {
    const datos = Formulario._recolectarCamposManuales('campos-editar-meta');
    Object.assign(EstadoApp.metaActual, datos);
    Formulario._renderizarTarjetaMeta();
    mostrarToast('Datos actualizados 🌿');
  },

  cancelarEdicionMeta() {
    document.getElementById('panel-editar-meta').classList.add('oculto');
  },

  // ── Paso 2: formulario de evaluación ─────────────────────────

  _renderizarEvaluacion() {
    const cfg       = CONFIGURACION_FORMULARIO[EstadoApp.tipoSeleccionado];
    const ed        = EstadoApp.datosEdicion ? EstadoApp.datosEdicion.formulario : {};
    const puntuacion = ed.puntuacion != null ? ed.puntuacion : 5;
    const listaGustó   = (ed.gustó   && ed.gustó.length)   ? ed.gustó   : [''];
    const listaNoGustó = (ed.noGustó && ed.noGustó.length) ? ed.noGustó : [''];

    const criterios = CRITERIOS_CALCULO[EstadoApp.tipoSeleccionado] || CRITERIOS_CALCULO.libro;
    const totalPeso = criterios.reduce((s, c) => s + c.peso, 0);
    const slidersCalc = criterios.map(c => {
      const pct = Math.round(c.peso / totalPeso * 100);
      return `
        <div class="calc-criterio">
          <span class="calc-etiqueta">${escaparHTML(c.etiqueta)}</span>
          <span class="calc-peso">${pct}%</span>
          <input type="range" min="0" max="10" step="0.5" value="5" class="calc-slider" id="calc-${c.clave}">
          <span class="calc-valor" id="calc-val-${c.clave}">5</span>
        </div>`;
    }).join('');

    const seccionExtra   = Formulario._construirSeccionExtra(cfg, ed);
    const evaluacionHTML = cfg.evaluaciones.map(ev => `
      <div class="fila-evaluacion">
        <span class="etiqueta-evaluacion">${escaparHTML(ev.etiqueta)}</span>
        <div class="grupo-radio">${Formulario._opcionesRadio(`eval-${ev.clave}`, ev.opciones, ed.evaluaciones?.[ev.clave] || '')}</div>
      </div>`).join('');

    document.getElementById('campos-evaluacion').innerHTML = `

      <!-- FECHAS DE LECTURA/VISIONADO -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">📅 Fechas</div>
        <div class="grilla-manual" style="margin-top:.25rem">
          <div class="campo-manual">
            <label class="etiqueta-campo">Fecha de inicio <span style="font-size:.72rem;opacity:.6">(opcional)</span></label>
            ${Fecha.construirCampoTriple('f-inicio', ed.fechaInicio || '')}
          </div>
          <div class="campo-manual">
            <label class="etiqueta-campo">Fecha de finalización <span style="font-size:.72rem;opacity:.6">(opcional)</span></label>
            ${Fecha.construirCampoTriple('f-fin', ed.fechaFin || '')}
          </div>
        </div>
      </div>

      <!-- PUNTUACIÓN -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">⭐ Calificación</div>
        <div class="fila-puntuacion">
          <span class="puntuacion-hojas" id="display-hojas">${mostrarHojas(puntuacion)}</span>
          <span class="puntuacion-numero" id="display-puntuacion">${puntuacion} / 10</span>
          <input type="range" min="0" max="10" step="0.5" value="${puntuacion}"
                 class="slider-puntuacion" id="slider-puntuacion">
        </div>
        <div style="margin-top:.75rem;display:flex;align-items:center;gap:.6rem;flex-wrap:wrap">
          <button class="btn-calcular" id="btn-abrir-calc">🧮 ayudarme a calcular</button>
          <span style="font-family:Nunito,sans-serif;font-size:.74rem;color:var(--color-texto-suave)">resultado como sugerencia</span>
        </div>
        <div class="panel-calculadora oculto" id="panel-calculadora">
          <div class="calc-titulo">🧮 Ponle nota a cada criterio (0–10)</div>
          ${slidersCalc}
          <div class="calc-resultado">
            <div class="calc-resultado-numero" id="resultado-calc">5.0</div>
            <div>
              <div style="font-family:Nunito,sans-serif;font-size:.82rem;color:var(--color-musgo);font-weight:600">puntuación sugerida / 10</div>
              <div style="font-family:Nunito,sans-serif;font-size:.75rem;color:var(--color-texto-suave)">según tus prioridades</div>
            </div>
            <button class="btn-usar-puntuacion" id="btn-usar-calc">usar esta →</button>
          </div>
        </div>
      </div>

      ${seccionExtra}

      <!-- ETIQUETAS -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">🏷️ Etiquetas</div>
        ${Chips.construirSelector(EstadoApp.tipoSeleccionado, ed.etiquetas || [])}
      </div>

      <!-- OPINIÓN RÁPIDA -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">💭 Opinión rápida</div>
        <div style="display:flex;flex-direction:column;gap:.85rem">
          <div>
            <label class="etiqueta-campo" style="margin-bottom:.45rem">${escaparHTML(cfg.releer.pregunta)}</label>
            <div class="grupo-radio">${Formulario._opcionesRadio('f-releer', cfg.releer.opciones, ed.releer || '')}</div>
          </div>
          <div>
            <label class="etiqueta-campo" style="margin-bottom:.45rem">${escaparHTML(cfg.recomendar.pregunta)}</label>
            <div class="grupo-radio">${Formulario._opcionesRadio('f-recomendar', cfg.recomendar.opciones, ed.recomendar || '')}</div>
          </div>
        </div>
      </div>

      <!-- ME GUSTÓ -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">🌸 ${escaparHTML(cfg.etiquetaGustó)}</div>
        <div class="lista-puntos" id="lista-gusto">
          ${listaGustó.map((v, i) => Formulario._filaLista('gusto', i, v, cfg.placeholderGustó)).join('')}
        </div>
        <div class="fila-agregar"><button class="btn-agregar" data-lista="gusto">+ agregar punto</button></div>
      </div>

      <!-- NO ME GUSTÓ -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">🍂 ${escaparHTML(cfg.etiquetaNoGustó)}</div>
        <div class="lista-puntos" id="lista-no-gusto">
          ${listaNoGustó.map((v, i) => Formulario._filaLista('no-gusto', i, v, cfg.placeholderNoGustó)).join('')}
        </div>
        <div class="fila-agregar"><button class="btn-agregar" data-lista="no-gusto">+ agregar punto</button></div>
      </div>

      <!-- EVALUACIÓN OBJETIVA -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">📊 Evaluación objetiva</div>
        <div class="grilla-evaluacion">${evaluacionHTML}</div>
      </div>

      <!-- MOMENTO IDEAL -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">🌙 ${escaparHTML(cfg.etiquetaMomento)}</div>
        <input type="text" class="input-campo-completo" id="f-momento"
               placeholder="${escaparHTML(cfg.placeholderMomento)}"
               value="${escaparHTML(ed.momento || '')}">
      </div>

      <!-- NOTAS -->
      <div class="seccion-formulario">
        <div class="seccion-formulario-titulo">✍️ ${escaparHTML(cfg.etiquetaNotas)}</div>
        <textarea class="textarea-campo" id="f-notas" rows="5"
                  placeholder="${escaparHTML(cfg.placeholderNotas)}">${escaparHTML(ed.notas || '')}</textarea>
      </div>`;

    Formulario._agregarListeners();
  },

  // ── Sección extra por tipo ────────────────────────────────────

  _construirSeccionExtra(cfg, ed) {
    const meta = EstadoApp.metaActual || {};

    if (EstadoApp.tipoSeleccionado === 'fanfic') {
      return `
        <div class="seccion-formulario">
          <div class="seccion-formulario-titulo">📌 Datos del fanfic</div>
          <div style="display:flex;flex-direction:column;gap:.65rem">
            <div><label class="etiqueta-campo">Fandom</label>
              <input type="text" class="input-campo-completo" id="ff-fandom"
                     value="${escaparHTML(meta.fandom || ed.fandom || '')}" placeholder="Harry Potter, BNHA..."></div>
            <div><label class="etiqueta-campo">Ship / Pareja principal</label>
              <input type="text" class="input-campo-completo" id="ff-ship"
                     value="${escaparHTML(meta.ship || ed.ship || '')}" placeholder="Dramione, Stucky..."></div>
            <div><label class="etiqueta-campo">Canon o AU</label>
              <div class="grupo-radio">${Formulario._opcionesRadio('ff-canon', ['Canon', 'Canon divergent', 'AU (Universo Alternativo)', 'Crossover'], ed.canon || '')}</div></div>
            <div><label class="etiqueta-campo">Longitud</label>
              <div class="grupo-radio">${Formulario._opcionesRadio('ff-longitud', ['One-shot', 'Historia corta', 'Historia larga', 'En progreso (capítulos)'], ed.longitud || '')}</div></div>
            <div><label class="etiqueta-campo">Estado</label>
              <div class="grupo-radio">${Formulario._opcionesRadio('ff-estado', ['Completo', 'En progreso', 'Abandonado'], ed.estado || '')}</div></div>
            <div><label class="etiqueta-campo">Plataforma</label>
              <div class="grupo-radio">${Formulario._opcionesRadio('ff-plataforma', ['AO3', 'Wattpad', 'FanFiction.net', 'Otra'], ed.plataforma || '')}</div></div>
          </div>
        </div>`;
    }

    if (EstadoApp.tipoSeleccionado === 'webcomic') {
      return `
        <div class="seccion-formulario">
          <div class="seccion-formulario-titulo">🌐 Datos del webcomic</div>
          <div style="display:flex;flex-direction:column;gap:.65rem">
            <div><label class="etiqueta-campo">Plataforma</label>
              <div class="grupo-radio">${Formulario._opcionesRadio('wc-plataforma', ['Webtoon', 'Lezhin', 'Tapas', 'MangaDex', 'Otra'], meta.plataforma || ed.plataforma || '')}</div></div>
            <div><label class="etiqueta-campo">Estado</label>
              <div class="grupo-radio">${Formulario._opcionesRadio('wc-estado', ['En curso', 'Completado', 'Hiatus', 'Cancelado'], ed.estadoWebcomic || '')}</div></div>
          </div>
        </div>`;
    }

    return '';
  },

  // ── Componentes de formulario ─────────────────────────────────

  _opcionesRadio(nombre, opciones, valorActual) {
    return opciones.map(opcion => {
      const idOpcion = `radio-${nombre}-${opcion.replace(/[^a-zA-Z0-9]/g, '_')}`;
      return `
        <div class="opcion-radio">
          <input type="radio" name="${nombre}" id="${idOpcion}"
                 value="${escaparHTML(opcion)}"${valorActual === opcion ? ' checked' : ''}>
          <label for="${idOpcion}">${escaparHTML(opcion)}</label>
        </div>`;
    }).join('');
  },

  _filaLista(nombreLista, indice, valor, placeholder) {
    return `
      <div class="fila-punto" id="${nombreLista}-fila-${indice}">
        <span class="punto-deco">🌿</span>
        <input type="text" class="input-punto"
               placeholder="${escaparHTML(placeholder)}"
               value="${escaparHTML(valor)}"
               id="${nombreLista}-${indice}">
        <button class="btn-quitar-punto" data-lista="${nombreLista}" data-indice="${indice}">✕</button>
      </div>`;
  },

  agregarPunto(nombreLista) {
    const cfg       = CONFIGURACION_FORMULARIO[EstadoApp.tipoSeleccionado];
    const ph        = nombreLista === 'gusto' ? cfg.placeholderGustó : cfg.placeholderNoGustó;
    const contenedor = document.getElementById(`lista-${nombreLista}`);
    const indice    = contenedor.children.length;
    const div       = document.createElement('div');
    div.innerHTML   = Formulario._filaLista(nombreLista, indice, '', ph);
    const fila      = div.firstElementChild;
    contenedor.appendChild(fila);
    fila.querySelector('.btn-quitar-punto').addEventListener('click', e => {
      Formulario.quitarPunto(e.currentTarget.dataset.lista, Number(e.currentTarget.dataset.indice));
    });
    document.getElementById(`${nombreLista}-${indice}`)?.focus();
  },

  quitarPunto(nombreLista, indice) {
    const contenedor = document.getElementById(`lista-${nombreLista}`);
    if (contenedor.children.length <= 1) {
      const inp = document.getElementById(`${nombreLista}-${indice}`);
      if (inp) inp.value = '';
      return;
    }
    document.getElementById(`${nombreLista}-fila-${indice}`)?.remove();
    Array.from(contenedor.children).forEach((fila, i) => {
      fila.id = `${nombreLista}-fila-${i}`;
      const inp  = fila.querySelector('input');
      const btn  = fila.querySelector('button');
      if (inp) inp.id = `${nombreLista}-${i}`;
      if (btn) btn.dataset.indice = i;
    });
  },

  // ── Listeners ────────────────────────────────────────────────

  _agregarListeners() {
    // Slider puntuación
    document.getElementById('slider-puntuacion')?.addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      document.getElementById('display-hojas').textContent      = mostrarHojas(v);
      document.getElementById('display-puntuacion').textContent = `${v} / 10`;
    });

    // Calculadora
    document.getElementById('btn-abrir-calc').addEventListener('click', () => {
      document.getElementById('panel-calculadora').classList.toggle('oculto');
    });
    document.getElementById('panel-calculadora').querySelectorAll('.calc-slider').forEach(sl => {
      sl.addEventListener('input', Formulario._actualizarCalculadora);
    });
    document.getElementById('btn-usar-calc').addEventListener('click', Formulario._aplicarPuntuacionCalc);

    // Agregar/quitar puntos
    document.querySelectorAll('.btn-agregar[data-lista]').forEach(btn => {
      btn.addEventListener('click', () => Formulario.agregarPunto(btn.dataset.lista));
    });
    document.querySelectorAll('.btn-quitar-punto').forEach(btn => {
      btn.addEventListener('click', e => {
        Formulario.quitarPunto(e.currentTarget.dataset.lista, Number(e.currentTarget.dataset.indice));
      });
    });

    // Chips de etiquetas (sistema AO3)
    Chips.vincularListeners();

    // Meta edit panel buttons
    document.getElementById('btn-guardar-meta')?.addEventListener('click', Formulario.guardarEdicionMeta);
    document.getElementById('btn-cancelar-meta')?.addEventListener('click', Formulario.cancelarEdicionMeta);
  },

  _actualizarCalculadora() {
    const criterios = CRITERIOS_CALCULO[EstadoApp.tipoSeleccionado] || CRITERIOS_CALCULO.libro;
    const totalPeso = criterios.reduce((s, c) => s + c.peso, 0);
    let ponderado   = 0;
    criterios.forEach(c => {
      const sl  = document.getElementById(`calc-${c.clave}`);
      const lbl = document.getElementById(`calc-val-${c.clave}`);
      const v   = sl ? parseFloat(sl.value) : 5;
      if (lbl) lbl.textContent = v;
      ponderado += v * (c.peso / totalPeso);
    });
    const resultado = Math.round(ponderado * 2) / 2;
    const elRes  = document.getElementById('resultado-calc');
    const btnUsar = document.getElementById('btn-usar-calc');
    if (elRes)  elRes.textContent      = resultado.toFixed(1);
    if (btnUsar) btnUsar.dataset.puntuacion = resultado;
  },

  _aplicarPuntuacionCalc() {
    const btn        = document.getElementById('btn-usar-calc');
    const puntuacion = parseFloat(btn?.dataset.puntuacion || 5);
    const slider     = document.getElementById('slider-puntuacion');
    if (slider) slider.value = puntuacion;
    document.getElementById('display-hojas').textContent      = mostrarHojas(puntuacion);
    document.getElementById('display-puntuacion').textContent = `${puntuacion} / 10`;
    document.getElementById('panel-calculadora').classList.add('oculto');
    mostrarToast(`Puntuación ${puntuacion}/10 aplicada 🌿`);
  },

  // ── Recolección final ─────────────────────────────────────────

  _recolectarListaPuntos(idLista) {
    return Array.from(document.querySelectorAll(`#lista-${idLista} .input-punto`))
      .map(i => i.value.trim()).filter(Boolean);
  },

  _recolectarRadio(nombre) {
    return document.querySelector(`input[name="${nombre}"]:checked`)?.value || '';
  },

  _recolectarEvaluaciones() {
    const res = {};
    (CONFIGURACION_FORMULARIO[EstadoApp.tipoSeleccionado].evaluaciones || []).forEach(ev => {
      res[ev.clave] = Formulario._recolectarRadio(`eval-${ev.clave}`);
    });
    return res;
  },

  guardar() {
    if (!EstadoApp.metaActual?.titulo?.trim()) {
      mostrarToast('Primero ingresa un título 🌾');
      return;
    }

    const slider     = document.getElementById('slider-puntuacion');
    const puntuacion = slider ? parseFloat(slider.value) : 5;

    const datosFormulario = {
      puntuacion,
      fechaInicio:  Fecha.recolectarISO('f-inicio') || '',
      fechaFin:     Fecha.recolectarISO('f-fin')    || '',
      releer:       Formulario._recolectarRadio('f-releer'),
      recomendar:   Formulario._recolectarRadio('f-recomendar'),
      etiquetas:    Chips.recolectar(),
      gustó:        Formulario._recolectarListaPuntos('gusto'),
      noGustó:      Formulario._recolectarListaPuntos('no-gusto'),
      evaluaciones: Formulario._recolectarEvaluaciones(),
      momento:      document.getElementById('f-momento')?.value.trim() || '',
      notas:        document.getElementById('f-notas')?.value.trim()   || '',
    };

    if (EstadoApp.tipoSeleccionado === 'fanfic') {
      datosFormulario.fandom     = document.getElementById('ff-fandom')?.value.trim()  || EstadoApp.metaActual?.fandom || '';
      datosFormulario.ship       = document.getElementById('ff-ship')?.value.trim()    || EstadoApp.metaActual?.ship   || '';
      datosFormulario.canon      = Formulario._recolectarRadio('ff-canon');
      datosFormulario.longitud   = Formulario._recolectarRadio('ff-longitud');
      datosFormulario.estado     = Formulario._recolectarRadio('ff-estado');
      datosFormulario.plataforma = Formulario._recolectarRadio('ff-plataforma');
    }

    if (EstadoApp.tipoSeleccionado === 'webcomic') {
      datosFormulario.plataforma     = Formulario._recolectarRadio('wc-plataforma') || EstadoApp.metaActual?.plataforma || '';
      datosFormulario.estadoWebcomic = Formulario._recolectarRadio('wc-estado');
    }

    const resena = {
      id:         EstadoApp.datosEdicion ? EstadoApp.datosEdicion.id : generarId(),
      tipo:       EstadoApp.tipoSeleccionado,
      meta:       { ...EstadoApp.metaActual },
      puntuacion,
      formulario: datosFormulario,
      fecha:      EstadoApp.datosEdicion ? EstadoApp.datosEdicion.fecha : new Date().toISOString(),
    };

    EstadoApp.resenas = EstadoApp.datosEdicion
      ? EstadoApp.resenas.map(r => r.id === resena.id ? resena : r)
      : [resena, ...EstadoApp.resenas];

    Almacenamiento.guardarResenas(EstadoApp.resenas);
    EstadoApp.datosEdicion = null;
    mostrarToast('Reseña guardada 🌿✨');
    mostrarVista('historial');
  },
};

/**
 * busqueda.js
 * Responsabilidad: comunicarse con APIs externas para buscar metadatos.
 * APIs usadas: Open Library, The Movie Database (TMDB), proxy allorigins (URL scraping).
 */

const CLAVE_TMDB = '1f54bd990f1cdfb230adb312546d765d';

const Busqueda = {

  /**
   * Punto de entrada principal según el tipo de contenido seleccionado.
   */
  async ejecutar() {
    const tiposConUrl = ['fanfic', 'webcomic'];

    if (tiposConUrl.includes(EstadoApp.tipoSeleccionado)) {
      await Busqueda._extraerDesdeURL();
    } else {
      await Busqueda._buscarPorTitulo();
    }
  },

  /**
   * Busca por título en OpenLibrary o TMDB según el tipo.
   */
  async _buscarPorTitulo() {
    const inputBusqueda = document.getElementById('input-busqueda');
    const consulta = inputBusqueda?.value.trim() ?? '';

    if (!consulta) {
      mostrarToast('Escribe un título para buscar 🌿');
      return;
    }

    const esLibro = ['libro', 'comic'].includes(EstadoApp.tipoSeleccionado);
    mostrarCarga(true, esLibro ? 'buscando en Open Library...' : 'buscando en TMDB...');
    document.getElementById('btn-buscar').disabled = true;
    document.getElementById('resultados-busqueda').classList.add('oculto');
    EstadoApp.resultadosBusqueda = [];

    try {
      if (esLibro) {
        EstadoApp.resultadosBusqueda = await Busqueda._consultarOpenLibrary(consulta);
      } else {
        EstadoApp.resultadosBusqueda = await Busqueda._consultarTMDB(consulta);
      }
    } catch (error) {
      console.error('Error en búsqueda:', error);
    } finally {
      mostrarCarga(false);
      document.getElementById('btn-buscar').disabled = false;
    }

    if (!EstadoApp.resultadosBusqueda.length) {
      mostrarToast('Sin resultados. Usa los campos manuales 🌿');
      return;
    }

    // Si hay un único resultado, lo selecciona automáticamente
    if (EstadoApp.resultadosBusqueda.length === 1) {
      Formulario.seleccionarResultado(0);
      return;
    }

    Busqueda.renderizarResultados();
  },

  /**
   * Consulta la API de Open Library.
   * @param {string} consulta
   * @returns {Promise<Array>}
   */
  async _consultarOpenLibrary(consulta) {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(consulta)}&limit=7&fields=key,title,author_name,first_publish_year,cover_i,subject,series`;
    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    return (datos.docs || []).slice(0, 6).map(doc => ({
      titulo:      doc.title || '',
      autor:       (doc.author_name || []).slice(0, 2).join(', '),
      serie:       (doc.series || [])[0] || '',
      anio:        String(doc.first_publish_year || ''),
      generos:     (doc.subject || []).slice(0, 4),
      portada:     doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
      urlFuente:   doc.key ? `https://openlibrary.org${doc.key}` : '',
    })).filter(r => r.titulo);
  },

  /**
   * Consulta la API de The Movie Database (TMDB).
   * @param {string} consulta
   * @returns {Promise<Array>}
   */
  async _consultarTMDB(consulta) {
    const subtipo = EstadoApp.tipoSeleccionado === 'serie' ? 'tv' : 'movie';
    const url = `https://api.themoviedb.org/3/search/${subtipo}?api_key=${CLAVE_TMDB}&query=${encodeURIComponent(consulta)}&language=es-ES&page=1`;
    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    return (datos.results || []).slice(0, 6).map(item => ({
      titulo:    item.title || item.name || '',
      autor:     '',
      serie:     '',
      anio:      (item.release_date || item.first_air_date || '').slice(0, 4),
      generos:   [],
      portada:   item.poster_path ? `https://image.tmdb.org/t/p/w185${item.poster_path}` : null,
      urlFuente: '',
    })).filter(r => r.titulo);
  },

  /**
   * Extrae metadatos desde una URL (fanfics y webcomics).
   */
  async _extraerDesdeURL() {
    const inputBusqueda = document.getElementById('input-busqueda');
    const urlIngresada = inputBusqueda?.value.trim() ?? '';

    if (!urlIngresada) {
      mostrarToast('Pega una URL o completa los campos manuales 🌿');
      return;
    }

    mostrarCarga(true, 'extrayendo información...');
    document.getElementById('btn-buscar').disabled = true;

    const extraido = { titulo: '', autor: '', plataforma: detectarPlataforma(urlIngresada) };

    try {
      const urlProxy = `https://api.allorigins.win/get?url=${encodeURIComponent(urlIngresada)}`;
      const respuesta = await fetch(urlProxy, { signal: AbortSignal.timeout(8000) });
      const datos = await respuesta.json();
      const html = datos.contents || '';

      const coincidenciaTitulo  = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title>([^|<\-]+)/i);
      const coincidenciaAutor   = html.match(/class="[^"]*author[^"]*"[^>]*>([\s\S]*?)<\/[^>]+>/i);
      const coincidenciaWebcomic = html.match(/class="[^"]*subj[^"]*"[^>]*>([\s\S]*?)<\/[^>]+>/i);

      if (coincidenciaWebcomic) {
        extraido.titulo = coincidenciaWebcomic[1].replace(/<[^>]+>/g, '').trim();
      } else if (coincidenciaTitulo) {
        extraido.titulo = coincidenciaTitulo[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ');
      }

      if (coincidenciaAutor) {
        extraido.autor = coincidenciaAutor[1].replace(/<[^>]+>/g, '').trim();
      }
    } catch {
      console.log('No se pudo obtener datos del proxy.');
    } finally {
      mostrarCarga(false);
      document.getElementById('btn-buscar').disabled = false;
    }

    // Pre-llenar campos manuales con lo extraído
    Formulario.prellenarCamposExtraidos(extraido);

    mostrarToast(
      extraido.titulo
        ? 'Datos extraídos. Revisa y completa los campos 🌿'
        : 'No se pudo extraer info. Completa los campos manualmente 🌿'
    );
  },

  /**
   * Renderiza la lista de resultados de búsqueda en el DOM.
   */
  renderizarResultados() {
    const contenedor = document.getElementById('resultados-busqueda');
    const lista = document.getElementById('lista-resultados');
    const tipo = obtenerTipo(EstadoApp.tipoSeleccionado);

    contenedor.classList.remove('oculto');
    lista.innerHTML = EstadoApp.resultadosBusqueda.map((resultado, indice) => {
      const subtitulo = [resultado.anio, resultado.serie, (resultado.generos || []).slice(0, 2).join(', ')]
        .filter(Boolean).join(' · ');

      const portadaHTML = resultado.portada
        ? `<img src="${escaparHTML(resultado.portada)}" class="resultado-portada" onerror="this.style.display='none'">`
        : `<div class="resultado-portada-ph">${tipo.emoji}</div>`;

      return `
        <div class="resultado-busqueda" data-indice="${indice}">
          ${portadaHTML}
          <div>
            <div class="resultado-titulo">${escaparHTML(resultado.titulo)}</div>
            ${resultado.autor ? `<div class="resultado-autor">${escaparHTML(resultado.autor)}</div>` : ''}
            ${subtitulo ? `<div class="resultado-meta">${escaparHTML(subtitulo)}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    // Eventos de clic delegados (evita manejadores inline)
    lista.querySelectorAll('.resultado-busqueda').forEach(elemento => {
      elemento.addEventListener('click', () => {
        Formulario.seleccionarResultado(Number(elemento.dataset.indice));
      });
    });
  },
};

/**
 * estadisticas.js
 * Responsabilidad: calcular y renderizar estadísticas de las reseñas.
 *
 * Secciones:
 *   - Resumen general
 *   - Autores más leídos/vistos
 *   - Géneros más frecuentes
 *   - Ships y fandoms (fanfics)
 *   - Etiquetas más usadas
 *   - Palabras leídas estimadas (libros y fanfics)
 */

const Estadisticas = {

  renderizar() {
    const contenedor = document.getElementById('contenido-estadisticas');
    const resenas    = EstadoApp.resenas;

    if (!resenas.length) {
      contenedor.innerHTML = `<div class="estado-vacio">🌾 aún no hay reseñas para generar estadísticas...</div>`;
      return;
    }

    contenedor.innerHTML = `
      ${Estadisticas._seccionResumen(resenas)}
      ${Estadisticas._seccionPorTipo(resenas)}
      ${Estadisticas._seccionAutores(resenas)}
      ${Estadisticas._seccionGeneros(resenas)}
      ${Estadisticas._seccionEtiquetas(resenas)}
      ${Estadisticas._seccionFanfics(resenas)}
      ${Estadisticas._seccionPalabras(resenas)}
    `;
  },

  // ── Helpers generales ────────────────────────────────────────

  /**
   * Cuenta frecuencia de elementos en un arreglo y devuelve ranking ordenado.
   * @param {string[]} lista
   * @param {number} limite
   * @returns {{ valor: string, conteo: number }[]}
   */
  _ranking(lista, limite = 8) {
    const conteo = {};
    lista.filter(Boolean).forEach(item => {
      const clave = item.trim();
      if (clave) conteo[clave] = (conteo[clave] || 0) + 1;
    });
    return Object.entries(conteo)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limite)
      .map(([valor, cantidad]) => ({ valor, cantidad }));
  },

  _barraProgreso(conteo, maximo) {
    const pct = maximo > 0 ? Math.round((conteo / maximo) * 100) : 0;
    return `<div class="barra-stat-track"><div class="barra-stat-fill" style="width:${pct}%"></div></div>`;
  },

  _filaRanking(item, maximo, emoji = '') {
    return `
      <div class="fila-ranking">
        <span class="ranking-valor">${emoji ? emoji + ' ' : ''}${escaparHTML(item.valor)}</span>
        ${Estadisticas._barraProgreso(item.cantidad, maximo)}
        <span class="ranking-conteo">${item.cantidad}</span>
      </div>`;
  },

  _tarjetaStat(titulo, contenido) {
    return `
      <div class="tarjeta-stat">
        <div class="tarjeta-stat-titulo">${titulo}</div>
        ${contenido}
      </div>`;
  },

  // ── Secciones ────────────────────────────────────────────────

  _seccionResumen(resenas) {
    const total     = resenas.length;
    const promedio  = (resenas.reduce((s, r) => s + r.puntuacion, 0) / total).toFixed(1);
    const mejores   = [...resenas].sort((a, b) => b.puntuacion - a.puntuacion).slice(0, 3);
    const tiempoTotal = Estadisticas._calcularTiempoLectura(resenas);

    const mejoresHTML = mejores.map(r => {
      const tipo = obtenerTipo(r.tipo);
      return `<div class="resumen-top-item">
        <span>${tipo.emoji} ${escaparHTML(r.meta.titulo)}</span>
        <span class="resumen-top-score">${r.puntuacion}/10</span>
      </div>`;
    }).join('');

    return `
      <div class="stats-grilla-resumen">
        ${Estadisticas._tarjetaStat('📚 Total reseñas', `<div class="stat-numero-grande">${total}</div>`)}
        ${Estadisticas._tarjetaStat('🍃 Promedio general', `<div class="stat-numero-grande">${promedio}<span style="font-size:1rem">/10</span></div>`)}
        ${tiempoTotal ? Estadisticas._tarjetaStat('📖 Palabras estimadas leídas', `<div class="stat-numero-grande">${tiempoTotal}</div>`) : ''}
      </div>
      ${mejores.length ? Estadisticas._tarjetaStat('🏆 Mejor puntuadas', mejoresHTML) : ''}
    `;
  },

  _seccionPorTipo(resenas) {
    const porTipo = TIPOS_CONTENIDO.map(tipo => {
      const cantidad = resenas.filter(r => r.tipo === tipo.id).length;
      return { tipo, cantidad };
    }).filter(t => t.cantidad > 0)
      .sort((a, b) => b.cantidad - a.cantidad);

    if (!porTipo.length) return '';
    const maximo = porTipo[0].cantidad;

    const filas = porTipo.map(({ tipo, cantidad }) => `
      <div class="fila-ranking">
        <span class="ranking-valor">${tipo.emoji} ${tipo.etiqueta}</span>
        ${Estadisticas._barraProgreso(cantidad, maximo)}
        <span class="ranking-conteo">${cantidad}</span>
      </div>`).join('');

    return Estadisticas._tarjetaStat('📂 Por tipo de contenido', filas);
  },

  _seccionAutores(resenas) {
    const autores = resenas
      .map(r => r.meta.autor)
      .filter(Boolean)
      .flatMap(a => a.split(',').map(s => s.trim()));

    const ranking = Estadisticas._ranking(autores);
    if (!ranking.length) return '';
    const maximo  = ranking[0].cantidad;

    return Estadisticas._tarjetaStat(
      '✍️ Autores más leídos / vistos',
      ranking.map(item => Estadisticas._filaRanking(item, maximo)).join('')
    );
  },

  _seccionGeneros(resenas) {
    const generos = resenas.flatMap(r => r.meta.generos || []);
    const ranking = Estadisticas._ranking(generos);
    if (!ranking.length) return '';
    const maximo  = ranking[0].cantidad;

    return Estadisticas._tarjetaStat(
      '🎭 Géneros más frecuentes',
      ranking.map(item => Estadisticas._filaRanking(item, maximo)).join('')
    );
  },

  _seccionEtiquetas(resenas) {
    const todasEtiquetas = resenas.flatMap(r => {
      const e = r.formulario?.etiquetas || [];
      return Array.isArray(e) ? e : Object.values(e).flat().filter(v => typeof v === 'string');
    });

    const ranking = Estadisticas._ranking(todasEtiquetas);
    if (!ranking.length) return '';
    const maximo  = ranking[0].cantidad;

    return Estadisticas._tarjetaStat(
      '🏷️ Etiquetas más usadas',
      ranking.map(item => Estadisticas._filaRanking(item, maximo, '')).join('')
    );
  },

  _seccionFanfics(resenas) {
    const fanfics = resenas.filter(r => r.tipo === 'fanfic');
    if (!fanfics.length) return '';

    const fandoms = fanfics.map(r => r.formulario?.fandom || r.meta?.fandom).filter(Boolean);
    const ships   = fanfics.map(r => r.formulario?.ship   || r.meta?.ship).filter(Boolean);

    const rankingFandoms = Estadisticas._ranking(fandoms);
    const rankingShips   = Estadisticas._ranking(ships, 6);

    const maxFandom = rankingFandoms[0]?.cantidad || 1;
    const maxShip   = rankingShips[0]?.cantidad   || 1;

    const bloques = [];
    if (rankingFandoms.length) {
      bloques.push(`
        <div style="margin-bottom:.85rem">
          <div class="grupo-etiquetas-titulo" style="margin-bottom:.5rem">Fandoms más leídos</div>
          ${rankingFandoms.map(item => Estadisticas._filaRanking(item, maxFandom, '📖')).join('')}
        </div>`);
    }
    if (rankingShips.length) {
      bloques.push(`
        <div>
          <div class="grupo-etiquetas-titulo" style="margin-bottom:.5rem">Ships más leídas</div>
          ${rankingShips.map(item => Estadisticas._filaRanking(item, maxShip, '💞')).join('')}
        </div>`);
    }

    return bloques.length ? Estadisticas._tarjetaStat('✍️ Universo fanfic', bloques.join('')) : '';
  },

  _seccionPalabras(resenas) {
    // Estimación: libros ~80k palabras, fanfics según longitud declarada
    const PALABRAS_LIBRO     = 80000;
    const PALABRAS_FANFIC    = { 'One-shot': 5000, 'Historia corta': 20000, 'Historia larga': 80000, 'En progreso (capítulos)': 50000 };

    let totalEstimado = 0;
    const detalles = [];

    resenas.forEach(r => {
      if (r.tipo === 'libro' || r.tipo === 'comic') {
        totalEstimado += PALABRAS_LIBRO;
        detalles.push({ titulo: r.meta.titulo, palabras: PALABRAS_LIBRO });
      }
      if (r.tipo === 'fanfic') {
        const longitud = r.formulario?.longitud || '';
        const palabras = PALABRAS_FANFIC[longitud] || 10000;
        totalEstimado += palabras;
        detalles.push({ titulo: r.meta.titulo, palabras });
      }
    });

    if (!totalEstimado) return '';

    const formateado = totalEstimado >= 1000000
      ? `${(totalEstimado / 1000000).toFixed(1)}M`
      : `${Math.round(totalEstimado / 1000)}k`;

    const top = [...detalles].sort((a, b) => b.palabras - a.palabras).slice(0, 4);
    const maxPalabras = top[0]?.palabras || 1;

    const topHTML = top.map(item => `
      <div class="fila-ranking">
        <span class="ranking-valor">${escaparHTML(item.titulo)}</span>
        ${Estadisticas._barraProgreso(item.palabras, maxPalabras)}
        <span class="ranking-conteo">${Math.round(item.palabras / 1000)}k</span>
      </div>`).join('');

    return Estadisticas._tarjetaStat(
      `📖 Palabras leídas estimadas — <span style="color:var(--color-musgo)">${formateado}</span>`,
      `<p style="font-family:Nunito,sans-serif;font-size:.74rem;color:var(--color-texto-suave);margin-bottom:.75rem">Estimación basada en longitud promedio por tipo.</p>${topHTML}`
    );
  },

  _calcularTiempoLectura(resenas) {
    const libros  = resenas.filter(r => r.tipo === 'libro' || r.tipo === 'comic').length;
    const fanfics = resenas.filter(r => r.tipo === 'fanfic').length;
    if (!libros && !fanfics) return null;
    const total = libros * 80000 + fanfics * 30000;
    return total >= 1000000
      ? `${(total / 1000000).toFixed(1)}M palabras`
      : `${Math.round(total / 1000)}k palabras`;
  },
};

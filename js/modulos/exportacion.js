/**
 * exportacion.js
 * Responsabilidad: generar y descargar las reseñas en distintos formatos.
 * Cada formato tiene su propia función de construcción (SRP).
 */

const Exportacion = {

  exportarJSON() {
    if (!EstadoApp.resenas.length) {
      mostrarToast('No hay reseñas 🌾');
      return;
    }
    descargarArchivo('mis-resenas.json', JSON.stringify(EstadoApp.resenas, null, 2), 'application/json');
    mostrarToast('JSON exportado 📦');
  },

  exportarCSV() {
    if (!EstadoApp.resenas.length) {
      mostrarToast('No hay reseñas 🌾');
      return;
    }

    const encabezados = [
      'Tipo', 'Título', 'Autor', 'Serie/Fandom', 'Año', 'Géneros',
      'Puntuación', '¿Volvería?', '¿Recomendaría?', 'Me gustó',
      'No me gustó', 'Evaluaciones', 'Momento ideal', 'Notas', 'Fecha', 'URL',
    ];

    const celdaCSV = valor => `"${String(valor || '').replace(/"/g, '""')}"`;

    const filas = EstadoApp.resenas.map(resena => {
      const tipo       = obtenerTipo(resena.tipo);
      const formulario = resena.formulario;

      return [
        tipo?.etiqueta || '',
        resena.meta.titulo,
        resena.meta.autor      || '',
        resena.meta.serie      || formulario.fandom    || formulario.plataforma || '',
        resena.meta.anio       || '',
        (resena.meta.generos   || []).join(', '),
        resena.puntuacion,
        formulario.releer      || '',
        formulario.recomendar  || '',
        (formulario.gustó      || []).filter(Boolean).join(' | '),
        (formulario.noGustó    || []).filter(Boolean).join(' | '),
        Object.entries(formulario.evaluaciones || {}).map(([k, v]) => `${k}: ${v}`).join(' | '),
        formulario.momento     || '',
        formulario.notas       || '',
        formatearFecha(resena.fecha),
        resena.meta.urlFuente  || '',
      ].map(celdaCSV).join(',');
    });

    const contenido = [
      encabezados.map(h => `"${h}"`).join(','),
      ...filas,
    ].join('\n');

    descargarArchivo('mis-resenas.csv', contenido, 'text/csv');
    mostrarToast('CSV exportado 📊');
  },

  exportarMarkdown() {
    if (!EstadoApp.resenas.length) {
      mostrarToast('No hay reseñas 🌾');
      return;
    }

    const fechaExportacion = new Date().toLocaleDateString('es-CO', {
      day: 'numeric', month: 'long', year: 'numeric',
    });

    let contenido = `# 🌿 Mi Diario de Reseñas\n\n> Exportado el ${fechaExportacion}\n> Total: ${EstadoApp.resenas.length} reseñas\n\n---\n\n`;

    [...EstadoApp.resenas]
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
      .forEach(resena => {
        contenido += Exportacion._construirBloqueMarkdown(resena);
      });

    descargarArchivo('mis-resenas.md', contenido, 'text/markdown');
    mostrarToast('Markdown exportado 📝');
  },

  _construirBloqueMarkdown(resena) {
    const tipo          = obtenerTipo(resena.tipo);
    const formulario    = resena.formulario;
    const configuracion = CONFIGURACION_FORMULARIO[resena.tipo];
    let bloque = `## ${tipo.emoji} ${resena.meta.titulo}\n\n`;

    if (resena.meta.autor)      bloque += `**Autor:** ${resena.meta.autor}  \n`;
    if (resena.meta.anio)       bloque += `**Año:** ${resena.meta.anio}  \n`;
    if (resena.meta.serie)      bloque += `**Serie:** ${resena.meta.serie}  \n`;
    if (formulario.fandom)      bloque += `**Fandom:** ${formulario.fandom}  \n`;
    if (formulario.plataforma || resena.meta.plataforma) {
      bloque += `**Plataforma:** ${formulario.plataforma || resena.meta.plataforma}  \n`;
    }
    if ((resena.meta.generos || []).length) bloque += `**Géneros:** ${resena.meta.generos.join(', ')}  \n`;
    if (resena.meta.urlFuente)  bloque += `**URL:** ${resena.meta.urlFuente}  \n`;

    bloque += `\n**⭐ Puntuación:** ${resena.puntuacion}/10 ${mostrarHojas(resena.puntuacion)}\n\n`;

    if (formulario.releer)    bloque += `**${configuracion.releer.pregunta}** ${formulario.releer}  \n`;
    if (formulario.recomendar) bloque += `**${configuracion.recomendar.pregunta}** ${formulario.recomendar}  \n`;
    if (formulario.ship)      bloque += `**Ship:** ${formulario.ship}  \n`;
    if (formulario.canon)     bloque += `**AU/Canon:** ${formulario.canon}  \n`;
    if (formulario.longitud)  bloque += `**Longitud:** ${formulario.longitud}  \n`;
    if (formulario.estado || formulario.estadoWebcomic) {
      bloque += `**Estado:** ${formulario.estado || formulario.estadoWebcomic}  \n`;
    }

    bloque += '\n';

    const gustó   = (formulario.gustó   || []).filter(Boolean);
    const noGustó = (formulario.noGustó || []).filter(Boolean);

    if (gustó.length) {
      bloque += `### 🌸 ${configuracion.etiquetaGustó}\n\n`;
      gustó.forEach(item => { bloque += `- ${item}\n`; });
      bloque += '\n';
    }

    if (noGustó.length) {
      bloque += `### 🍂 ${configuracion.etiquetaNoGustó}\n\n`;
      noGustó.forEach(item => { bloque += `- ${item}\n`; });
      bloque += '\n';
    }

    bloque += '### 📊 Evaluación objetiva\n\n';
    configuracion.evaluaciones.forEach(ev => {
      bloque += `- **${ev.etiqueta}:** ${(formulario.evaluaciones?.[ev.clave]) || '—'}\n`;
    });
    bloque += '\n';

    if (formulario.momento) bloque += `### 🌙 ${configuracion.etiquetaMomento}\n\n${formulario.momento}\n\n`;
    if (formulario.notas)   bloque += `### ✍️ ${configuracion.etiquetaNotas}\n\n${formulario.notas}\n\n`;

    bloque += `*Reseñado el ${formatearFecha(resena.fecha)}*\n\n---\n\n`;
    return bloque;
  },
};

/**
 * etiquetas.js
 * Chips/tags predefinidos seleccionables por tipo de contenido.
 * Inspirados en el sistema de etiquetas de AO3.
 *
 * Cada categoría agrupa tags relacionados para facilitar la selección.
 * El usuario puede seleccionar varios chips a la vez (selección múltiple).
 */

const ETIQUETAS_POR_TIPO = {

  fanfic: [
    {
      categoria: '💫 Tono / Género',
      tags: ['Angst', 'Fluff', 'Humor', 'Crack fic', 'Dark fic', 'Horror', 'Smut', 'Slow burn', 'Hurt/Comfort', 'Found family', 'Whump', 'Comfort without hurt'],
    },
    {
      categoria: '📖 Estructura',
      tags: ['One-shot', 'Multi-capítulo', 'Serie', 'Drabble', 'Podfic', 'Epistolar'],
    },
    {
      categoria: '💞 Relaciones',
      tags: ['M/M', 'F/F', 'F/M', 'Gen', 'Poly', 'Pining', 'Enemies to lovers', 'Friends to lovers', 'Fake dating', 'Soulmates'],
    },
    {
      categoria: '🌐 Universo',
      tags: ['Canon compliant', 'Canon divergent', 'Post-canon', 'Pre-canon', 'AU — Coffee shop', 'AU — Universidad', 'AU — Todo humano', 'AU — Alfa/Omega', 'Fix-it fic', 'Fusion fic'],
    },
    {
      categoria: '⚠️ Advertencias',
      tags: ['Major character death', 'No happy ending', 'Bittersweet ending', 'Happy ending', 'Cliffhanger', 'Slow start'],
    },
  ],

  webcomic: [
    {
      categoria: '🎨 Estilo visual',
      tags: ['Full color', 'Blanco y negro', 'Acuarela', 'Pixel art', 'Estilo manga', 'Estilo webtoon', 'Arte detallado', 'Arte minimalista'],
    },
    {
      categoria: '📖 Formato',
      tags: ['Tiras cómicas', 'Página completa', 'Scroll vertical', 'Capítulos largos', 'Updates frecuentes'],
    },
    {
      categoria: '💫 Tono',
      tags: ['Slice of life', 'Romántico', 'Dark', 'Cómico', 'Filosófico', 'Emotivo', 'Acción', 'Misterioso'],
    },
  ],

  libro: [
    {
      categoria: '💫 Atmósfera',
      tags: ['Oscuro', 'Esperanzador', 'Melancólico', 'Ligero', 'Intenso', 'Reflexivo', 'Adictivo', 'Perturbador'],
    },
    {
      categoria: '📖 Estilo narrativo',
      tags: ['Prosa poética', 'Narrativa directa', 'Múltiples POV', 'Primera persona', 'No lineal', 'Epistolar'],
    },
    {
      categoria: '❤️ Elementos',
      tags: ['Romance central', 'Sin romance', 'Found family', 'Villain complejo', 'Giro inesperado', 'Final abierto'],
    },
  ],

  pelicula: [
    {
      categoria: '🎬 Estilo visual',
      tags: ['Fotografía espectacular', 'Minimalista', 'Colorida', 'Oscura', 'Animación', 'Sin CGI', 'CGI intenso'],
    },
    {
      categoria: '💫 Tono',
      tags: ['Feel-good', 'Desgarradora', 'Tensa', 'Divertida', 'Inquietante', 'Épica', 'Surrealista'],
    },
    {
      categoria: '🎭 Qué destacar',
      tags: ['Actuaciones increíbles', 'BSO memorable', 'Final impactante', 'Rewatch obligatorio', 'Solo una vez'],
    },
  ],

  serie: [
    {
      categoria: '💫 Tono',
      tags: ['Feel-good', 'Dark', 'Tensa', 'Cómica', 'Adictiva', 'Pausada pero profunda'],
    },
    {
      categoria: '📺 Formato',
      tags: ['Episodios largos', 'Episodios cortos', 'Temporada única', 'Saga larga', 'Antología', 'Mini serie'],
    },
    {
      categoria: '❤️ Elementos',
      tags: ['Ensemble cast', 'Character development', 'Worldbuilding', 'Final satisfactorio', 'Dejó con hambre', 'Cancelada sin cierre'],
    },
  ],

  comic: [
    {
      categoria: '🎨 Arte',
      tags: ['Arte icónico', 'Full color', 'Blanco y negro', 'Estilo europeo', 'Estilo americano', 'Estilo manga'],
    },
    {
      categoria: '💫 Tono',
      tags: ['Oscuro', 'Aventurero', 'Emocional', 'Humorístico', 'Filosófico', 'Familiar'],
    },
    {
      categoria: '📖 Elementos',
      tags: ['Arco completo', 'Historia abierta', 'Adaptación', 'Obra independiente', 'Crossover'],
    },
  ],
};

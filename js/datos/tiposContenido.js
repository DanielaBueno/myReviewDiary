/**
 * tiposContenido.js
 * Define los tipos de contenido que se pueden reseñar.
 * Centralizar aquí permite agregar nuevos tipos sin tocar el resto del código.
 */

const TIPOS_CONTENIDO = [
  { id: 'libro',    etiqueta: 'Libro',        emoji: '📚', color: '#7a9e7e' },
  { id: 'pelicula', etiqueta: 'Película',      emoji: '🎬', color: '#b07d62' },
  { id: 'serie',    etiqueta: 'Serie',         emoji: '📺', color: '#7b8fa1' },
  { id: 'comic',    etiqueta: 'Cómic/Manga',   emoji: '🎨', color: '#a87dab' },
  { id: 'fanfic',   etiqueta: 'Fanfic',        emoji: '✍️', color: '#c47fa0' },
  { id: 'webcomic', etiqueta: 'Webcomic',      emoji: '🌐', color: '#5b8fc9' },
];

/**
 * Devuelve el objeto de tipo de contenido dado su id.
 * @param {string} idTipo
 * @returns {object|undefined}
 */
function obtenerTipo(idTipo) {
  return TIPOS_CONTENIDO.find(tipo => tipo.id === idTipo);
}

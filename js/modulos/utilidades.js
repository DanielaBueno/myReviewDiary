/**
 * utilidades.js
 * Funciones puras de uso general.
 * No dependen de estado global ni manipulan el DOM.
 */

/**
 * Escapa caracteres HTML para prevenir XSS al insertar contenido dinámico.
 * @param {*} valor
 * @returns {string}
 */
function escaparHTML(valor) {
  return String(valor || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Formatea una fecha ISO al formato legible en español colombiano.
 * @param {string} fechaISO
 * @returns {string} Ej: "15 de marzo de 2025"
 */
function formatearFecha(fechaISO) {
  return new Date(fechaISO).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Genera la representación visual de la puntuación con emojis de hojas.
 * Escala de 0 a 10: 🍃 hoja completa (2pts), 🌱 media hoja (1pt), 🌾 vacía.
 * @param {number} puntuacion
 * @returns {string}
 */
function mostrarHojas(puntuacion) {
  const hojasCompletas = Math.floor(puntuacion / 2);
  const mediaHoja     = puntuacion % 2 >= 1 ? 1 : 0;
  const hojasVacias   = 5 - hojasCompletas - mediaHoja;

  return '🍃'.repeat(hojasCompletas) + (mediaHoja ? '🌱' : '') + '🌾'.repeat(hojasVacias);
}

/**
 * Genera un ID único basado en la marca de tiempo.
 * @returns {string}
 */
function generarId() {
  return Date.now().toString();
}

/**
 * Convierte una cadena de géneros separados por coma en un arreglo limpio.
 * @param {string} cadenaGeneros Ej: "Fantasía, Romance, Drama"
 * @returns {string[]}
 */
function parsearGeneros(cadenaGeneros) {
  return cadenaGeneros
    ? cadenaGeneros.split(',').map(g => g.trim()).filter(Boolean)
    : [];
}

/**
 * Determina la plataforma de un fanfic/webcomic a partir de su URL.
 * @param {string} url
 * @returns {string} Nombre de la plataforma o cadena vacía.
 */
function detectarPlataforma(url) {
  const mapaPlataformas = [
    { patron: ['webtoon'],                    nombre: 'Webtoon'         },
    { patron: ['lezhin'],                     nombre: 'Lezhin'          },
    { patron: ['tapas'],                      nombre: 'Tapas'           },
    { patron: ['ao3', 'archiveofourown'],     nombre: 'AO3'             },
    { patron: ['wattpad'],                    nombre: 'Wattpad'         },
    { patron: ['fanfiction'],                 nombre: 'FanFiction.net'  },
  ];

  const urlMinusculas = url.toLowerCase();

  for (const { patron, nombre } of mapaPlataformas) {
    if (patron.some(p => urlMinusculas.includes(p))) {
      return nombre;
    }
  }
  return '';
}

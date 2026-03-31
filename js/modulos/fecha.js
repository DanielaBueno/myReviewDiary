/**
 * fecha.js
 * Utilidades para el campo de fecha triple (día / mes / año).
 *
 * Genera el HTML del campo, recolecta sus valores y los convierte
 * a ISO 8601 para almacenamiento. Sin dependencias externas.
 */

const Fecha = {

  /**
   * Genera el HTML de un campo de fecha compuesto por tres inputs.
   * @param {string} idBase - Prefijo para los IDs de los inputs (ej: 'fecha-lectura')
   * @param {string} [valorISO] - Fecha ISO 8601 para prellenar (ej: '2024-03-15')
   * @returns {string} HTML del campo triple
   */
  construirCampoTriple(idBase, valorISO = '') {
    let dia = '', mes = '', anio = '';

    if (valorISO) {
      const partes = valorISO.split('-');
      anio = partes[0] || '';
      mes  = partes[1] || '';
      dia  = partes[2]?.slice(0, 2) || ''; // Quitar la parte de tiempo si existe
    }

    return `
      <div class="campo-fecha-triple">
        <input
          type="number" min="1" max="31"
          class="input-campo-completo input-fecha-parte input-fecha-dia"
          id="${idBase}-dia"
          placeholder="DD"
          value="${dia}"
          inputmode="numeric"
        >
        <span class="separador-fecha">/</span>
        <input
          type="number" min="1" max="12"
          class="input-campo-completo input-fecha-parte input-fecha-mes"
          id="${idBase}-mes"
          placeholder="MM"
          value="${mes}"
          inputmode="numeric"
        >
        <span class="separador-fecha">/</span>
        <input
          type="number" min="1900" max="2100"
          class="input-campo-completo input-fecha-parte input-fecha-anio"
          id="${idBase}-anio"
          placeholder="AAAA"
          value="${anio}"
          inputmode="numeric"
        >
      </div>
    `;
  },

  /**
   * Lee los tres inputs y devuelve una fecha ISO o null si está incompleta.
   * @param {string} idBase
   * @returns {string|null} Fecha ISO 8601 (ej: '2024-03-15') o null
   */
  recolectarISO(idBase) {
    const dia  = document.getElementById(`${idBase}-dia`)?.value?.trim();
    const mes  = document.getElementById(`${idBase}-mes`)?.value?.trim();
    const anio = document.getElementById(`${idBase}-anio`)?.value?.trim();

    if (!dia || !mes || !anio || anio.length < 4) return null;

    const diaNum  = parseInt(dia, 10);
    const mesNum  = parseInt(mes, 10);
    const anioNum = parseInt(anio, 10);

    if (isNaN(diaNum) || isNaN(mesNum) || isNaN(anioNum)) return null;
    if (diaNum < 1 || diaNum > 31 || mesNum < 1 || mesNum > 12) return null;

    // Formato: AAAA-MM-DD con padding
    return `${anioNum}-${String(mesNum).padStart(2, '0')}-${String(diaNum).padStart(2, '0')}`;
  },

  /**
   * Avanza el foco al siguiente campo cuando se completa el actual.
   * Útil para UX: escribe "15" en día → salta a mes automáticamente.
   * @param {HTMLInputElement} input
   * @param {number} longitudMaxima
   * @param {string} idSiguiente
   */
  avanzarFoco(input, longitudMaxima, idSiguiente) {
    if (input.value.length >= longitudMaxima) {
      document.getElementById(idSiguiente)?.focus();
    }
  },
};

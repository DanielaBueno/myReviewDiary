/**
 * almacenamiento.js
 * Responsabilidad única: persistir y recuperar las reseñas en localStorage.
 * Aislar esta lógica facilita migrar a otro mecanismo (IndexedDB, API) en el futuro.
 */

const CLAVE_ALMACENAMIENTO = 'resenas-v3';

const Almacenamiento = {
  /**
   * Carga las reseñas guardadas.
   * @returns {Array} Lista de reseñas o arreglo vacío si no hay datos.
   */
  cargarResenas() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACENAMIENTO);
      return datos ? JSON.parse(datos) : [];
    } catch {
      console.warn('No se pudieron cargar las reseñas desde localStorage.');
      return [];
    }
  },

  /**
   * Guarda el arreglo de reseñas en localStorage.
   * @param {Array} resenas
   */
  guardarResenas(resenas) {
    try {
      localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(resenas));
    } catch {
      console.warn('No se pudieron guardar las reseñas en localStorage.');
    }
  },
};

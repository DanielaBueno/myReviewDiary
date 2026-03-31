/**
 * chips.js
 * Componente de selección múltiple de etiquetas estilo AO3.
 *
 * Genera los grupos de chips interactivos, gestiona el estado
 * de selección y permite añadir chips personalizados.
 */

const Chips = {

  /**
   * Genera el HTML completo del selector de chips para un tipo de contenido.
   * @param {string} tipo - ID del tipo de contenido (ej: 'fanfic')
   * @param {string[]} seleccionados - Tags ya seleccionados (para prellenar en edición)
   * @returns {string} HTML listo para insertar
   */
  construirSelector(tipo, seleccionados = []) {
    const grupos = ETIQUETAS_POR_TIPO[tipo];
    if (!grupos || !grupos.length) return '';

    const gruposHTML = grupos.map((grupo, indicGrupo) => `
      <div class="grupo-etiquetas">
        <div class="grupo-etiquetas-titulo">${grupo.categoria}</div>
        <div class="chips-grupo" id="chips-grupo-${indicGrupo}">
          ${grupo.tags.map(tag => `
            <button
              type="button"
              class="chip${seleccionados.includes(tag) ? ' seleccionado' : ''}"
              data-tag="${tag}"
            >${tag}</button>
          `).join('')}
        </div>
      </div>
    `).join('');

    return `
      <div class="seccion-etiquetas" id="contenedor-chips">
        ${gruposHTML}
        <div class="grupo-etiquetas">
          <div class="grupo-etiquetas-titulo">✨ Etiqueta personalizada</div>
          <div class="chip-personalizado-fila">
            <input
              type="text"
              class="input-chip-nuevo"
              id="input-chip-personalizado"
              placeholder="Escribe una etiqueta..."
              maxlength="40"
            >
            <button type="button" class="btn-agregar-chip" id="btn-agregar-chip-nuevo">+ agregar</button>
          </div>
          <div class="chips-grupo" id="chips-personalizados" style="margin-top:.35rem"></div>
        </div>
      </div>
    `;
  },

  /**
   * Agrega los event listeners después de que el HTML se insertó en el DOM.
   * Debe llamarse una vez que el selector ya está visible.
   */
  vincularListeners() {
    // Toggle de chips predefinidos
    document.querySelectorAll('#contenedor-chips .chip').forEach(chip => {
      chip.addEventListener('click', () => chip.classList.toggle('seleccionado'));
    });

    // Agregar chip personalizado con botón
    document.getElementById('btn-agregar-chip-nuevo')?.addEventListener('click', () => {
      Chips._agregarChipPersonalizado();
    });

    // Agregar chip personalizado con Enter
    document.getElementById('input-chip-personalizado')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        Chips._agregarChipPersonalizado();
      }
    });
  },

  _agregarChipPersonalizado() {
    const input    = document.getElementById('input-chip-personalizado');
    const etiqueta = input?.value.trim();
    if (!etiqueta) return;

    const contenedor = document.getElementById('chips-personalizados');
    const chip = document.createElement('button');
    chip.type      = 'button';
    chip.className = 'chip seleccionado';
    chip.dataset.tag = etiqueta;
    chip.textContent = etiqueta;
    chip.addEventListener('click', () => chip.classList.toggle('seleccionado'));

    contenedor.appendChild(chip);
    if (input) input.value = '';
    input?.focus();
  },

  /**
   * Recolecta todos los chips marcados como seleccionados.
   * @returns {string[]} Arreglo de etiquetas seleccionadas
   */
  recolectar() {
    return Array.from(
      document.querySelectorAll('#contenedor-chips .chip.seleccionado')
    ).map(chip => chip.dataset.tag).filter(Boolean);
  },

  /**
   * Genera el HTML de los chips en modo solo lectura (para la vista detalle).
   * @param {string[]} etiquetas
   * @returns {string}
   */
  construirVistaDetalle(etiquetas) {
    if (!etiquetas || !etiquetas.length) return '';
    return etiquetas.map(tag => `
      <span class="chip chip-solo-lectura">${escaparHTML(tag)}</span>
    `).join('');
  },
};

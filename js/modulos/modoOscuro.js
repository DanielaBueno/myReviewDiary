/**
 * modoOscuro.js
 * Gestiona el modo oscuro de la aplicación.
 *
 * Comportamiento:
 *   - Por defecto respeta prefers-color-scheme del sistema operativo.
 *   - El usuario puede forzar modo oscuro o modo claro con el botón.
 *   - La preferencia del usuario se persiste en localStorage.
 *   - Ciclo del botón: Sistema → Forzar oscuro → Forzar claro → Sistema...
 */

const ModoOscuro = {

  CLAVE_PREFERENCIA: 'preferencia-modo',

  MODOS: {
    SISTEMA: 'sistema',
    OSCURO:  'oscuro',
    CLARO:   'claro',
  },

  ICONOS: {
    sistema: '🌓', // mitad/mitad = siguiendo al sistema
    oscuro:  '🌙',
    claro:   '☀️',
  },

  TITULOS: {
    sistema: 'Modo: automático (toca para forzar oscuro)',
    oscuro:  'Modo: oscuro (toca para forzar claro)',
    claro:   'Modo: claro (toca para volver a automático)',
  },

  inicializar() {
    const preferencia = localStorage.getItem(ModoOscuro.CLAVE_PREFERENCIA) || ModoOscuro.MODOS.SISTEMA;
    ModoOscuro._aplicarModo(preferencia);

    document.getElementById('btn-modo-oscuro')?.addEventListener('click', ModoOscuro.alternar);
  },

  alternar() {
    const preferencia = localStorage.getItem(ModoOscuro.CLAVE_PREFERENCIA) || ModoOscuro.MODOS.SISTEMA;

    // Ciclo: sistema → oscuro → claro → sistema
    const siguiente = {
      [ModoOscuro.MODOS.SISTEMA]: ModoOscuro.MODOS.OSCURO,
      [ModoOscuro.MODOS.OSCURO]:  ModoOscuro.MODOS.CLARO,
      [ModoOscuro.MODOS.CLARO]:   ModoOscuro.MODOS.SISTEMA,
    }[preferencia] ?? ModoOscuro.MODOS.SISTEMA;

    localStorage.setItem(ModoOscuro.CLAVE_PREFERENCIA, siguiente);
    ModoOscuro._aplicarModo(siguiente);
  },

  _aplicarModo(preferencia) {
    const html = document.documentElement;
    const boton = document.getElementById('btn-modo-oscuro');

    // Limpiar clases de modo anteriores
    html.classList.remove('modo-oscuro', 'modo-claro');

    if (preferencia === ModoOscuro.MODOS.OSCURO) {
      html.classList.add('modo-oscuro');
    } else if (preferencia === ModoOscuro.MODOS.CLARO) {
      html.classList.add('modo-claro');
    }
    // En modo 'sistema' no se agrega clase: el CSS usa @media prefers-color-scheme

    if (boton) {
      boton.textContent = ModoOscuro.ICONOS[preferencia] ?? '🌓';
      boton.title       = ModoOscuro.TITULOS[preferencia] ?? '';
    }
  },
};

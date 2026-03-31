/**
 * criteriosCalculo.js
 * Criterios ponderados para la calculadora de puntuación.
 * El peso define la importancia relativa; el porcentaje se calcula dinámicamente.
 *
 * Películas y series incluyen criterios técnicos adicionales:
 * fotografía, música y vestuario (punto 9 de mejoras).
 */

const CRITERIOS_CALCULO = {
  libro: [
    { clave: 'emocional',    etiqueta: 'Impacto emocional',    peso: 6 },
    { clave: 'historia',     etiqueta: 'Historia / Trama',     peso: 5 },
    { clave: 'personajes',   etiqueta: 'Personajes',            peso: 4 },
    { clave: 'originalidad', etiqueta: 'Originalidad',          peso: 3 },
    { clave: 'escritura',    etiqueta: 'Escritura',             peso: 2 },
    { clave: 'ritmo',        etiqueta: 'Ritmo',                 peso: 1 },
  ],
  pelicula: [
    { clave: 'emocional',    etiqueta: 'Impacto emocional',    peso: 6 },
    { clave: 'historia',     etiqueta: 'Historia / Guión',     peso: 5 },
    { clave: 'personajes',   etiqueta: 'Actuaciones',          peso: 4 },
    { clave: 'originalidad', etiqueta: 'Originalidad',         peso: 3 },
    { clave: 'fotografia',   etiqueta: 'Fotografía / Dirección', peso: 3 },
    { clave: 'musica',       etiqueta: 'Música / BSO',         peso: 2 },
    { clave: 'vestuario',    etiqueta: 'Vestuario / Diseño',   peso: 1 },
    { clave: 'ritmo',        etiqueta: 'Ritmo narrativo',      peso: 1 },
  ],
  serie: [
    { clave: 'emocional',    etiqueta: 'Impacto emocional',    peso: 6 },
    { clave: 'historia',     etiqueta: 'Historia / Trama',     peso: 5 },
    { clave: 'personajes',   etiqueta: 'Personajes',           peso: 4 },
    { clave: 'originalidad', etiqueta: 'Originalidad',         peso: 3 },
    { clave: 'fotografia',   etiqueta: 'Fotografía / Dirección', peso: 3 },
    { clave: 'musica',       etiqueta: 'Música / BSO',         peso: 2 },
    { clave: 'vestuario',    etiqueta: 'Vestuario / Diseño',   peso: 1 },
    { clave: 'ritmo',        etiqueta: 'Ritmo / Enganche',     peso: 1 },
  ],
  comic: [
    { clave: 'emocional',    etiqueta: 'Impacto emocional',    peso: 6 },
    { clave: 'historia',     etiqueta: 'Historia / Guión',     peso: 5 },
    { clave: 'personajes',   etiqueta: 'Personajes',           peso: 4 },
    { clave: 'originalidad', etiqueta: 'Originalidad',         peso: 3 },
    { clave: 'arte',         etiqueta: 'Arte / Diseño visual', peso: 2 },
    { clave: 'ritmo',        etiqueta: 'Ritmo narrativo',      peso: 1 },
  ],
  fanfic: [
    { clave: 'emocional',    etiqueta: 'Impacto emocional',         peso: 6 },
    { clave: 'historia',     etiqueta: 'Historia / Trama',          peso: 5 },
    { clave: 'personajes',   etiqueta: 'Personajes / Voces',        peso: 4 },
    { clave: 'originalidad', etiqueta: 'Originalidad / Creatividad',peso: 3 },
    { clave: 'escritura',    etiqueta: 'Escritura / Estilo',        peso: 2 },
    { clave: 'ritmo',        etiqueta: 'Ritmo / Pacing',            peso: 1 },
  ],
  webcomic: [
    { clave: 'emocional',    etiqueta: 'Impacto emocional',    peso: 6 },
    { clave: 'historia',     etiqueta: 'Historia / Trama',     peso: 5 },
    { clave: 'personajes',   etiqueta: 'Personajes',           peso: 4 },
    { clave: 'originalidad', etiqueta: 'Originalidad',         peso: 3 },
    { clave: 'arte',         etiqueta: 'Arte / Estilo visual', peso: 2 },
    { clave: 'ritmo',        etiqueta: 'Frecuencia / Pacing',  peso: 1 },
  ],
};

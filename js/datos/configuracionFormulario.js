/**
 * configuracionFormulario.js
 * Configuración del formulario de evaluación por tipo de contenido.
 * Las evaluaciones de película y serie ahora incluyen fotografía, música y vestuario.
 */

const CONFIGURACION_FORMULARIO = {
  libro: {
    releer:             { pregunta: '¿Lo volvería a leer?',  opciones: ['Sí', 'No', 'Tal vez'] },
    recomendar:         { pregunta: '¿Lo recomendaría?',     opciones: ['Sí', 'No', 'Depende de...'] },
    etiquetaGustó:      'Qué me gustó del libro',
    placeholderGustó:   'Un punto positivo...',
    etiquetaNoGustó:    'Qué no me gustó',
    placeholderNoGustó: 'Un punto negativo...',
    evaluaciones: [
      { clave: 'ritmo',        etiqueta: 'Ritmo',                    opciones: ['Lento', 'Medio', 'Rápido'] },
      { clave: 'personajes',   etiqueta: 'Profundidad de personajes', opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'originalidad', etiqueta: 'Originalidad',             opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'escritura',    etiqueta: 'Calidad de escritura',     opciones: ['Básica', 'Buena', 'Excelente'] },
    ],
    etiquetaMomento:    'Momento ideal para leerlo',
    placeholderMomento: '"Cuando quiera algo ligero", "Para reflexionar"...',
    etiquetaNotas:      'Notas para mi yo del futuro',
    placeholderNotas:   'Frases memorables, estado de ánimo, detalles...',
  },

  pelicula: {
    releer:             { pregunta: '¿La volvería a ver?',   opciones: ['Sí', 'No', 'Tal vez'] },
    recomendar:         { pregunta: '¿La recomendaría?',     opciones: ['Sí', 'No', 'Depende de...'] },
    etiquetaGustó:      'Qué me gustó',
    placeholderGustó:   'Actuación, fotografía, guión...',
    etiquetaNoGustó:    'Qué no me gustó',
    placeholderNoGustó: 'Lo que me sacó de la historia...',
    evaluaciones: [
      { clave: 'ritmo',        etiqueta: 'Ritmo narrativo',           opciones: ['Lento', 'Medio', 'Ágil'] },
      { clave: 'personajes',   etiqueta: 'Profundidad de personajes', opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'originalidad', etiqueta: 'Originalidad',              opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'fotografia',   etiqueta: 'Fotografía / Dirección',   opciones: ['Regular', 'Buena', 'Excelente'] },
      { clave: 'musica',       etiqueta: 'Música / BSO',             opciones: ['Regular', 'Buena', 'Excelente'] },
      { clave: 'vestuario',    etiqueta: 'Vestuario / Diseño',       opciones: ['Regular', 'Bueno', 'Destacado'] },
    ],
    etiquetaMomento:    'Momento ideal para verla',
    placeholderMomento: '"Para ver en familia", "Una noche sola"...',
    etiquetaNotas:      'Notas para mi yo del futuro',
    placeholderNotas:   'Escena favorita, frases, cómo te sentiste...',
  },

  serie: {
    releer:             { pregunta: '¿La volvería a ver?',   opciones: ['Sí', 'No', 'Tal vez'] },
    recomendar:         { pregunta: '¿La recomendaría?',     opciones: ['Sí', 'No', 'Depende de...'] },
    etiquetaGustó:      'Qué me gustó de la serie',
    placeholderGustó:   'Personajes, trama, atmósfera...',
    etiquetaNoGustó:    'Qué no me gustó',
    placeholderNoGustó: 'Lo que me frustró...',
    evaluaciones: [
      { clave: 'ritmo',        etiqueta: 'Ritmo / Enganche',          opciones: ['Lento', 'Medio', 'Adictivo'] },
      { clave: 'personajes',   etiqueta: 'Profundidad de personajes', opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'originalidad', etiqueta: 'Originalidad',              opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'fotografia',   etiqueta: 'Fotografía / Dirección',   opciones: ['Regular', 'Buena', 'Excelente'] },
      { clave: 'musica',       etiqueta: 'Música / BSO',             opciones: ['Regular', 'Buena', 'Excelente'] },
      { clave: 'vestuario',    etiqueta: 'Vestuario / Diseño',       opciones: ['Regular', 'Bueno', 'Destacado'] },
      { clave: 'final',        etiqueta: 'Final de temporada',       opciones: ['Decepcionante', 'Bueno', 'Impactante'] },
    ],
    etiquetaMomento:    'Momento ideal para verla',
    placeholderMomento: '"Un fin de semana entero", "Un episodio antes de dormir"...',
    etiquetaNotas:      'Notas para mi yo del futuro',
    placeholderNotas:   'Personaje favorito, episodio memorable...',
  },

  comic: {
    releer:             { pregunta: '¿Lo volvería a leer?',  opciones: ['Sí', 'No', 'Tal vez'] },
    recomendar:         { pregunta: '¿Lo recomendaría?',     opciones: ['Sí', 'No', 'Depende de...'] },
    etiquetaGustó:      'Qué me gustó',
    placeholderGustó:   'Arte, colores, narrativa...',
    etiquetaNoGustó:    'Qué no me gustó',
    placeholderNoGustó: 'Lo que no me convenció...',
    evaluaciones: [
      { clave: 'ritmo',        etiqueta: 'Ritmo narrativo',  opciones: ['Lento', 'Medio', 'Ágil'] },
      { clave: 'arte',         etiqueta: 'Calidad del arte', opciones: ['Regular', 'Buena', 'Excepcional'] },
      { clave: 'originalidad', etiqueta: 'Originalidad',    opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'guion',        etiqueta: 'Guión / Historia', opciones: ['Básica', 'Buena', 'Excelente'] },
    ],
    etiquetaMomento:    'Momento ideal para leerlo',
    placeholderMomento: '"Tarde lluviosa", "Para desconectar"...',
    etiquetaNotas:      'Notas para mi yo del futuro',
    placeholderNotas:   'Arco favorito, personaje memorable...',
  },

  fanfic: {
    releer:             { pregunta: '¿Lo volvería a leer?',  opciones: ['Sí', 'No', 'Tal vez'] },
    recomendar:         { pregunta: '¿Lo recomendaría?',     opciones: ['Sí', 'No', 'Solo a fans del fandom'] },
    etiquetaGustó:      'Qué me gustó',
    placeholderGustó:   'Lo que más me atrapó...',
    etiquetaNoGustó:    'Qué no me gustó',
    placeholderNoGustó: 'Lo que no funcionó...',
    evaluaciones: [
      { clave: 'ritmo',        etiqueta: 'Ritmo / Pacing',           opciones: ['Lento', 'Medio', 'Ágil'] },
      { clave: 'personajes',   etiqueta: 'Fidelidad a personajes',   opciones: ['OOC', 'Aceptable', 'Spot-on'] },
      { clave: 'originalidad', etiqueta: 'Creatividad / Premisa',    opciones: ['Clisé', 'Interesante', 'Original'] },
      { clave: 'escritura',    etiqueta: 'Calidad de escritura',     opciones: ['Básica', 'Buena', 'Excelente'] },
    ],
    etiquetaMomento:    'Momento ideal para leerlo',
    placeholderMomento: '"Cuando extrañe el fandom", "Para una tarde de viernes"...',
    etiquetaNotas:      'Notas para mi yo del futuro',
    placeholderNotas:   'Capítulo favorito, ships, frases que te marcaron...',
  },

  webcomic: {
    releer:             { pregunta: '¿Lo volvería a leer?',  opciones: ['Sí', 'No', 'Tal vez'] },
    recomendar:         { pregunta: '¿Lo recomendaría?',     opciones: ['Sí', 'No', 'Depende del gusto'] },
    etiquetaGustó:      'Qué me gustó',
    placeholderGustó:   'Arte, historia, personajes...',
    etiquetaNoGustó:    'Qué no me gustó',
    placeholderNoGustó: 'Lo que no me convenció...',
    evaluaciones: [
      { clave: 'ritmo',        etiqueta: 'Ritmo de la historia',      opciones: ['Lento', 'Medio', 'Ágil'] },
      { clave: 'arte',         etiqueta: 'Calidad del arte',          opciones: ['Regular', 'Buena', 'Excepcional'] },
      { clave: 'personajes',   etiqueta: 'Profundidad de personajes', opciones: ['Baja', 'Media', 'Alta'] },
      { clave: 'originalidad', etiqueta: 'Originalidad',              opciones: ['Baja', 'Media', 'Alta'] },
    ],
    etiquetaMomento:    'Momento ideal para leerlo',
    placeholderMomento: '"Para leer por episodios", "Un maratón de fin de semana"...',
    etiquetaNotas:      'Notas para mi yo del futuro',
    placeholderNotas:   'Capítulo favorito, momentos memorables, personajes...',
  },
};

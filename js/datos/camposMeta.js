/**
 * camposMeta.js
 * Define qué campos de metadatos se muestran en el panel manual/edición
 * dependiendo del tipo de contenido seleccionado.
 *
 * Tipos de campo:
 *   texto     - input text normal (por defecto)
 *   fecha     - input type="date" (día, mes, año nativos del navegador)
 *   textarea  - área de texto para sinopsis
 *
 * Propiedades:
 *   id            - clave usada en el objeto de metadatos
 *   etiqueta      - texto visible en el label
 *   placeholder   - texto de ayuda
 *   anchoCompleto - ocupa las dos columnas de la grilla
 *   tipo          - 'texto' | 'fecha' | 'textarea'
 *   opcional      - true = no se valida como requerido
 */

const CAMPOS_META = {
  libro: [
    { id: 'titulo',    etiqueta: 'Título',             placeholder: '',                      anchoCompleto: true  },
    { id: 'autor',     etiqueta: 'Autor/a',             placeholder: ''                                          },
    { id: 'anio',      etiqueta: 'Año',                 placeholder: '2023'                                      },
    { id: 'serie',     etiqueta: 'Serie / Saga',        placeholder: 'Nombre de la saga...'                      },
    { id: 'isbn',      etiqueta: 'ISBN',                placeholder: '978-...',               opcional: true      },
    { id: 'generos',   etiqueta: 'Géneros (coma)',      placeholder: 'Fantasía, Romance...',  anchoCompleto: true  },
    { id: 'sinopsis',  etiqueta: 'Sinopsis',            placeholder: 'Breve descripción...', anchoCompleto: true, tipo: 'textarea', opcional: true },
  ],
  pelicula: [
    { id: 'titulo',      etiqueta: 'Título',             placeholder: '',                    anchoCompleto: true  },
    { id: 'autor',       etiqueta: 'Director/a',         placeholder: ''                                         },
    { id: 'anio',        etiqueta: 'Año',                placeholder: '2023'                                     },
    { id: 'reparto',     etiqueta: 'Reparto',            placeholder: 'Actor 1, Actriz 2...', anchoCompleto: true, opcional: true },
    { id: 'productora',  etiqueta: 'Productora',         placeholder: 'Ej: A24, Netflix...',  opcional: true      },
    { id: 'pais',        etiqueta: 'País de origen',     placeholder: 'Ej: Corea del Sur',    opcional: true      },
    { id: 'generos',     etiqueta: 'Géneros (coma)',     placeholder: 'Acción, Drama...',     anchoCompleto: true  },
    { id: 'sinopsis',    etiqueta: 'Sinopsis',           placeholder: 'Breve descripción...', anchoCompleto: true, tipo: 'textarea', opcional: true },
  ],
  serie: [
    { id: 'titulo',      etiqueta: 'Título',             placeholder: '',                    anchoCompleto: true  },
    { id: 'autor',       etiqueta: 'Creador/a',          placeholder: ''                                         },
    { id: 'anio',        etiqueta: 'Año inicio',         placeholder: '2023'                                     },
    { id: 'reparto',     etiqueta: 'Reparto principal',  placeholder: 'Actor 1, Actriz 2...', anchoCompleto: true, opcional: true },
    { id: 'productora',  etiqueta: 'Productora',         placeholder: 'Ej: HBO, Netflix...',  opcional: true      },
    { id: 'pais',        etiqueta: 'País de origen',     placeholder: 'Ej: Corea del Sur',    opcional: true      },
    { id: 'generos',     etiqueta: 'Géneros (coma)',     placeholder: 'Drama, Ciencia Ficción...', anchoCompleto: true },
    { id: 'sinopsis',    etiqueta: 'Sinopsis',           placeholder: 'Breve descripción...', anchoCompleto: true, tipo: 'textarea', opcional: true },
  ],
  comic: [
    { id: 'titulo',    etiqueta: 'Título',             placeholder: '',                      anchoCompleto: true  },
    { id: 'autor',     etiqueta: 'Autor/a',             placeholder: ''                                          },
    { id: 'anio',      etiqueta: 'Año',                 placeholder: '2023'                                      },
    { id: 'serie',     etiqueta: 'Serie / Saga',        placeholder: ''                                          },
    { id: 'isbn',      etiqueta: 'ISBN',                placeholder: '978-...',               opcional: true      },
    { id: 'generos',   etiqueta: 'Géneros (coma)',      placeholder: 'Aventura, Superhéroes...', anchoCompleto: true },
    { id: 'sinopsis',  etiqueta: 'Sinopsis',            placeholder: 'Breve descripción...', anchoCompleto: true, tipo: 'textarea', opcional: true },
  ],
  fanfic: [
    { id: 'titulo',    etiqueta: 'Título',             placeholder: '',                      anchoCompleto: true  },
    { id: 'autor',     etiqueta: 'Autor/a',             placeholder: ''                                          },
    { id: 'fandom',    etiqueta: 'Fandom',              placeholder: 'Harry Potter, BNHA...'                     },
    { id: 'ship',      etiqueta: 'Ship principal',      placeholder: 'Ej: Dramione'                              },
    { id: 'url',       etiqueta: 'URL',                 placeholder: 'https://...',           anchoCompleto: true  },
    { id: 'sinopsis',  etiqueta: 'Sinopsis / Premisa',  placeholder: 'De qué trata...', anchoCompleto: true, tipo: 'textarea', opcional: true },
  ],
  webcomic: [
    { id: 'titulo',     etiqueta: 'Título',             placeholder: '',                      anchoCompleto: true  },
    { id: 'autor',      etiqueta: 'Autor/a',            placeholder: ''                                           },
    { id: 'anio',       etiqueta: 'Año inicio',         placeholder: '2023'                                       },
    { id: 'plataforma', etiqueta: 'Plataforma',         placeholder: 'Webtoon, Lezhin...'                         },
    { id: 'generos',    etiqueta: 'Géneros (coma)',     placeholder: 'Romance, Fantasía...',  anchoCompleto: true  },
    { id: 'url',        etiqueta: 'URL',                placeholder: 'https://...',           anchoCompleto: true  },
    { id: 'sinopsis',   etiqueta: 'Sinopsis',           placeholder: 'Breve descripción...', anchoCompleto: true, tipo: 'textarea', opcional: true },
  ],
};

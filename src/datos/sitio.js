// Menú, fotos y textos generales.

export const paginas = [
  { id: 'libros', nombre: 'Libros' },
  { id: 'adaptaciones', nombre: 'Adaptaciones' },
  { id: 'ilustrados', nombre: 'Ilustrados' },
  { id: 'biografia', nombre: 'Biografía' },
  { id: 'contacto', nombre: 'Contacto' },
];

// Fotos con licencia libre de Wikimedia Commons. Las licencias CC BY y CC BY-SA piden nombrar
// al autor y la licencia: eso está en el pie del sitio (ver `creditos`).
// Se cargan directo desde Wikimedia; para la versión final conviene bajarlas a /public.
const commons = (archivo, ancho) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${archivo}/${ancho}px-${archivo.split('/').pop()}`;

export const fotos = {
  feria: {
    src: commons('e/e5/Mariana_Enr%C3%ADquez_en_la_Feria_Internacional_del_Libro_de_Buenos_Aires.jpg', 1280),
    alt: 'Mariana Enriquez sonríe con los labios pintados de rojo, sobre fondo oscuro.',
    autor: 'Ministerio de Cultura de la Nación',
    licencia: 'CC BY-SA 2.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Mariana_Enr%C3%ADquez_en_la_Feria_Internacional_del_Libro_de_Buenos_Aires.jpg',
    lugar: 'Feria Internacional del Libro de Buenos Aires, 2022',
  },
  calaveras: {
    src: commons('9/90/Mariana_Enriquez_2011.jpg', 960),
    alt: 'Mariana Enriquez en 2011, con un pañuelo estampado con calaveras.',
    autor: 'Víctor Santa María',
    licencia: 'CC BY 2.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Mariana_Enriquez_2011.jpg',
    lugar: '2011',
  },
  pensativa: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Mariana_Enr%C3%ADquez_%282019%29.jpg',
    alt: 'Mariana Enriquez con la mano en el mentón, en una charla de 2019.',
    autor: 'Jindřich Nosek (NoJin)',
    licencia: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Mariana_Enr%C3%ADquez_(2019).jpg',
    lugar: 'Praga, 2019',
  },
};

export const creditos = Object.values(fotos);

// Cita de prensa: una sola, corta, con fuente. Hay más en las fichas de Anagrama.
export const cita = {
  texto: 'Mariana Enriquez es una escritora fascinante que exige ser leída.',
  autor: 'Dave Eggers',
};

// Falta el dato real: correo de la agencia literaria y de prensa.
export const contacto = {
  agencia: null,
  prensa: null,
};

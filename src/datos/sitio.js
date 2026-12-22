// Menú, fotos y textos generales.

export const paginas = [
  { id: 'libros', nombre: 'Libros' },
  { id: 'leer', nombre: 'Leer' },
  { id: 'adaptaciones', nombre: 'Adaptaciones' },
  { id: 'ilustrados', nombre: 'Ilustrados' },
  { id: 'biografia', nombre: 'Biografía' },
  { id: 'contacto', nombre: 'Contacto' },
];

// Lo que muestra el inicio, que es un adelanto: el resto está en la página de cada tema.
export const inicio = {
  destacado: 'nunca-cruces-ese-umbral',
  estante: [
    'un-lugar-soleado-para-gente-sombria',
    'nuestra-parte-de-noche',
    'las-cosas-que-perdimos-en-el-fuego',
    'los-peligros-de-fumar-en-la-cama',
  ],
  ilustrado: 'el-ano-de-la-rata',
};

// Fotos con licencia libre de Wikimedia Commons, bajadas a public/img/fotos. Las licencias
// CC BY y CC BY-SA piden nombrar al autor y la licencia: eso está en el pie (ver `creditos`).
const foto = (archivo) => `${import.meta.env.BASE_URL}img/fotos/${archivo}`;

export const fotos = {
  // Recortada (solo ella) y con el fondo lila del teatro pasado a negro, para la fotocopia.
  montevideo: {
    src: foto('mariana-montevideo-2024.jpg'),
    alt: 'Mariana Enriquez mira a cámara, con el pelo gris y los labios pintados de rojo.',
    autor: 'Pablo La Rosa, Intendencia de Montevideo',
    licencia: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Declaracion_de_Visitante_Ilustre_de_Montevideo_a_Mariana_Enriquez_-_20240916dicimouyplr0246-202.jpg',
    lugar: 'Teatro Solís, Montevideo, 2024',
  },
  calaveras: {
    src: foto('mariana-2011.jpg'),
    alt: 'Mariana Enriquez en 2011, con un pañuelo estampado con calaveras.',
    autor: 'Víctor Santa María',
    licencia: 'CC BY 2.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Mariana_Enriquez_2011.jpg',
    lugar: '2011',
  },
  pensativa: {
    src: foto('mariana-praga-2019.jpg'),
    alt: 'Mariana Enriquez con la mano en el mentón, en una charla de 2019.',
    autor: 'Jindřich Nosek (NoJin)',
    licencia: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Mariana_Enr%C3%ADquez_(2019).jpg',
    lugar: 'Praga, 2019',
  },
};

// Solo las que se ven hoy en el sitio. Si vuelve la de 2011 (la de las calaveras, que iba en la biografía del
// inicio) o la de Montevideo, hay que sumarla acá.
export const creditos = [fotos.pensativa];

// Retratos de puntos (ver RetratoPuntos.jsx). Salen de las imágenes que mandó el cliente; cada
// archivo guarda la luz clara arriba y la roja abajo, y el navegador los vuelve a hacer puntos.
// Falta saber quién sacó las dos fotos originales y pedir permiso antes de publicarlas.
const puntos = (archivo) => `${import.meta.env.BASE_URL}img/puntos/${archivo}`;

export const retratos = {
  pentagrama: {
    mapa: puntos('pentagrama.webp'),
    alt: 'Retrato de puntos de Mariana Enriquez: mira de frente, seria, con un pentagrama colgado del cuello y dos paneles rojos detrás.',
  },
  rulos: {
    mapa: puntos('rulos.webp'),
    alt: 'Retrato de puntos de Mariana Enriquez con el pelo enrulado y suelto, el mentón levantado y una cadena al cuello.',
  },
};

// Cita de prensa: una sola, corta, con fuente. Hay más en las fichas de Anagrama.
export const cita = {
  texto: 'Mariana Enriquez es una escritora fascinante que exige ser leída.',
  autor: 'Dave Eggers',
};

// La agencia sale de fuentes públicas: la entrevista a Casanovas & Lynch en Los Angeles Review of
// Books (2020) y los créditos de derechos de sus ediciones extranjeras. PROVISORIO: confirmarla con
// ella y pedir los correos de la agencia y de prensa.
export const contacto = {
  agencia: {
    nombre: 'Casanovas & Lynch',
    lugar: 'Barcelona',
    web: 'https://www.casanovaslynch.com/',
    correo: null,
  },
  prensa: null,
};

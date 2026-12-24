// Obra de Mariana Enriquez. Fuentes: fichas de Anagrama, Penguin Random House, Páginas de Espuma,
// Libros del Zorro Rojo y Wikipedia (diciembre de 2026). Las sinopsis son propias.
//
// tipo: novela · cuentos · nouvelle · cronica · ensayo · ilustrado · grafica
// tapa: imagen en public/img/tapas/<slug>.jpg; si falta, el sitio dibuja una tapa tipográfica.
// Bajadas de Anagrama, Penguin Random House, Open Library y Páginas de Espuma (cubiertas para
// prensa). Antes de publicar conviene confirmar el permiso con las editoriales.
// medidas: ancho y alto de la tapa en píxeles, para guardarle el lugar mientras carga.
// La lista del celular usa una versión de 240 px de ancho, en public/img/tapas/chicas/<slug>.webp;
// si falta, se usa la grande.

const local = (slug) => `${import.meta.env.BASE_URL}img/tapas/${slug}.jpg`;
export const tapaChica = ({ slug }) => `${import.meta.env.BASE_URL}img/tapas/chicas/${slug}.webp`;
const fichaAnagrama = (ruta) => `https://www.anagrama-ed.es/libro/${ruta}`;

export const TIPOS = {
  novela: { singular: 'Novela', plural: 'Novelas' },
  cuentos: { singular: 'Cuentos', plural: 'Cuentos' },
  nouvelle: { singular: 'Nouvelle', plural: 'Nouvelles' },
  cronica: { singular: 'Crónica', plural: 'Crónicas' },
  ensayo: { singular: 'Ensayo', plural: 'Ensayos' },
  ilustrado: { singular: 'Ilustrado', plural: 'Ilustrados' },
  grafica: { singular: 'Novela gráfica', plural: 'Novelas gráficas' },
};

export const libros = [
  {
    slug: 'nunca-cruces-ese-umbral',
    titulo: 'Nunca cruces ese umbral',
    anio: 2026,
    fecha: 'marzo de 2026',
    tipo: 'ilustrado',
    editorial: 'Anagrama (Intervenciones)',
    ilustrador: 'Santiago Caruso',
    tapa: local('nunca-cruces-ese-umbral'),
    medidas: [719, 509],
    apaisada: true,
    paginas: 112,
    sinopsis: [
      'Tres cuentos de lugares que no hay que pisar, con dibujos de Santiago Caruso. Unos chicos se obsesionan con una casa abandonada, un hombre ve cosas imposibles en un palacio en ruinas y una huésped siente que algo la espera en un viejo hotel frente al mar.',
    ],
    cuentos: ['Los himnos de las hienas', 'La casa de Adela', 'El mirador'],
    enlace: fichaAnagrama('intervenciones/nunca-cruces-ese-umbral/9788433949165/IN_3'),
  },
  {
    slug: 'conversacion-con-la-oscuridad',
    titulo: 'Conversación con la oscuridad',
    anio: 2026,
    tipo: 'ensayo',
    editorial: 'Páginas de Espuma',
    tapa: local('conversacion-con-la-oscuridad'),
    medidas: [720, 1106],
    paginas: 272,
    enlace: 'https://paginasdeespuma.com/libro/conversacion-con-la-oscuridad/',
    sinopsis: [
      'Un ensayo sobre el miedo y sobre su propia escritura: el gótico, el horror corporal, los fantasmas y la idea de un terror latinoamericano que nace de los traumas históricos y políticos de la región.',
      'La acompañan Lovecraft, Stephen King, Shirley Jackson y Silvina Ocampo.',
    ],
  },
  {
    slug: 'un-lugar-soleado-para-gente-sombria',
    titulo: 'Un lugar soleado para gente sombría',
    anio: 2024,
    tipo: 'cuentos',
    editorial: 'Anagrama',
    tapa: local('un-lugar-soleado-para-gente-sombria'),
    medidas: [719, 1130],
    sinopsis: [
      'Doce cuentos de horror. Una mujer convive con los fantasmas de un barrio periférico de Buenos Aires, entre ellos el de su madre. Una periodista investiga la muerte de una chica en un hotel de Los Ángeles. Unos chicos de ojos negros persiguen a los voluntarios de un comedor.',
      'Ganó el World Fantasy Award a la mejor colección en 2025, y de sus páginas salió la serie Mis muertos tristes.',
    ],
    cuentos: ['Mis muertos tristes', 'Julie', 'Un lugar soleado para gente sombría', 'Ojos negros', 'Metamorfosis', 'Cementerio de heladeras'],
    cuentosParcial: true,
    premios: ['World Fantasy Award a la mejor colección (2025)'],
    ingles: { titulo: 'A Sunny Place for Shady People', anio: 2024 },
    adaptacion: 'mis-muertos-tristes',
    enlace: fichaAnagrama('narrativas-hispanicas/un-lugar-soleado-para-gente-sombria/9788433922861/NH_735'),
  },
  {
    slug: 'las-cosas-que-perdimos-en-el-fuego-novela-grafica',
    titulo: 'Las cosas que perdimos en el fuego',
    subtitulo: 'Novela gráfica',
    anio: 2024,
    tipo: 'grafica',
    editorial: 'Salamandra Graphic',
    ilustrador: 'Lucas Nine',
    tapa: local('las-cosas-que-perdimos-en-el-fuego-novela-grafica'),
    medidas: [322, 450],
    paginas: 104,
    sinopsis: [
      'Lucas Nine adapta cuatro cuentos del libro de 2016 en una novela gráfica a todo color, con fotografías reales metidas dentro del dibujo.',
      'En inglés salió en octubre de 2026 por Hogarth como Things We Lost in the Fire: Four Graphic Stories.',
    ],
    ingles: { titulo: 'Things We Lost in the Fire: Four Graphic Stories', anio: 2026 },
    enlace: 'https://www.penguinrandomhouse.com/books/779144/',
  },
  {
    slug: 'el-ano-de-la-rata',
    titulo: 'El año de la rata',
    anio: 2021,
    tipo: 'ilustrado',
    editorial: 'Libros del Zorro Rojo',
    ilustrador: 'Dr. Alderete',
    tapa: local('el-ano-de-la-rata'),
    medidas: [378, 500],
    paginas: 160,
    sinopsis: [
      'Una crónica a dos voces del año de la pandemia. Dr. Alderete dibujó primero y ella escribió después: casi sesenta textos breves sobre noventa imágenes en magenta, verde y negro.',
    ],
  },
  {
    slug: 'el-otro-lado',
    titulo: 'El otro lado',
    subtitulo: 'Retratos, fetichismos, confesiones',
    anio: 2020,
    tipo: 'cronica',
    editorial: 'Anagrama (edición de Leila Guerriero)',
    tapa: local('el-otro-lado'),
    medidas: [720, 1128],
    sinopsis: [
      'Su periodismo reunido: perfiles de los escritores y músicos que la marcaron, de Mary Shelley y Lovecraft a Bowie, Nick Cave y los Manic Street Preachers, y textos personales sobre sus comienzos, el deseo y la decisión de no ser madre.',
    ],
    enlace: fichaAnagrama('cronicas/el-otro-lado/9788433926302/CR_126'),
  },
  {
    slug: 'nuestra-parte-de-noche',
    titulo: 'Nuestra parte de noche',
    anio: 2019,
    tipo: 'novela',
    editorial: 'Anagrama',
    tapa: local('nuestra-parte-de-noche'),
    medidas: [720, 1131],
    paginas: 672,
    sinopsis: [
      'Durante la dictadura, un padre y un hijo cruzan la Argentina en auto rumbo a Misiones. Juan es médium de la Orden, una sociedad secreta que invoca a la Oscuridad para alcanzar la vida eterna, y sabe que Gaspar heredó su don.',
      'La novela va del Londres psicodélico de los sesenta a los primeros años del sida en Buenos Aires, y mezcla el horror sobrenatural con el de los desaparecidos.',
    ],
    premios: ['Premio Herralde de Novela (2019)', 'Premio de la Crítica (2019)', 'Grand Prix de l’Imaginaire (2022)'],
    ingles: { titulo: 'Our Share of Night', anio: 2023 },
    enlace: fichaAnagrama('narrativas-hispanicas/nuestra-parte-de-noche/9788433998859/NH_636'),
  },
  {
    slug: 'ese-verano-a-oscuras',
    titulo: 'Ese verano a oscuras',
    anio: 2019,
    tipo: 'ilustrado',
    editorial: 'Páginas de Espuma',
    ilustrador: 'Helia Toledo',
    tapa: local('ese-verano-a-oscuras'),
    medidas: [720, 800],
    paginas: 72,
    sinopsis: [
      'El verano de 1989: calor, cortes de luz e hiperinflación. Dos amigas adolescentes se obsesionan con los asesinos en serie. Un cuento largo, en fragmentos, acompañado por las ilustraciones de Helia Toledo.',
    ],
    enlace: 'https://paginasdeespuma.com/libro/ese-verano-a-oscuras/',
  },
  {
    slug: 'la-hermana-menor',
    titulo: 'La hermana menor',
    subtitulo: 'Un retrato de Silvina Ocampo',
    anio: 2014,
    tipo: 'cronica',
    editorial: 'Ediciones UDP y Anagrama',
    tapa: local('la-hermana-menor'),
    medidas: [720, 1127],
    sinopsis: [
      'Un retrato de Silvina Ocampo, la hermana menor de Victoria, la mujer de Bioy Casares, la amiga de Borges, y la autora de algunos de los cuentos más crueles de la literatura argentina.',
    ],
    enlace: fichaAnagrama('biblioteca-de-la-memoria/la-hermana-menor/9788433908063/BM_36'),
  },
  {
    slug: 'alguien-camina-sobre-tu-tumba',
    titulo: 'Alguien camina sobre tu tumba',
    subtitulo: 'Mis viajes a cementerios',
    anio: 2013,
    tipo: 'cronica',
    editorial: 'Galerna y Anagrama',
    tapa: local('alguien-camina-sobre-tu-tumba'),
    medidas: [719, 1132],
    sinopsis: [
      'Crónicas de sus visitas a cementerios de cuatro continentes: tumbas célebres, leyendas locales, flores de plástico y recuerdos de familia.',
    ],
    ingles: { titulo: 'Somebody Is Walking on Your Grave', anio: 2025 },
    enlace: fichaAnagrama('narrativas-hispanicas/alguien-camina-sobre-tu-tumba/9788433999238/NH_670'),
  },
  {
    slug: 'este-es-el-mar',
    titulo: 'Éste es el mar',
    anio: 2017,
    tipo: 'novela',
    editorial: 'Literatura Random House',
    tapa: null,
    sinopsis: [
      'Una novela sobre el fanatismo: criaturas que se alimentan de la devoción de las chicas por una banda de rock, Fallen, y por su cantante, James.',
    ],
  },
  {
    slug: 'las-cosas-que-perdimos-en-el-fuego',
    titulo: 'Las cosas que perdimos en el fuego',
    anio: 2016,
    tipo: 'cuentos',
    editorial: 'Anagrama',
    tapa: local('las-cosas-que-perdimos-en-el-fuego'),
    medidas: [719, 1130],
    sinopsis: [
      'Doce cuentos en los que el horror sale de la vida diaria: un chico que duerme en la calle en Constitución, una casa que se traga a una nena, un río negro de basura que devuelve lo que le tiraron, mujeres que se prenden fuego.',
      'Es el libro que la hizo conocida en el mundo.',
    ],
    cuentos: [
      'El chico sucio', 'La Hostería', 'Los años intoxicados', 'La casa de Adela',
      'Pablito clavó un clavito', 'Tela de araña', 'Fin de curso', 'Nada de carne sobre nosotras',
      'El patio del vecino', 'Bajo el agua negra', 'Verde rojo anaranjado', 'Las cosas que perdimos en el fuego',
    ],
    premios: ['Premi Ciutat de Barcelona (2017)'],
    ingles: { titulo: 'Things We Lost in the Fire', anio: 2017 },
    enlace: fichaAnagrama('narrativas-hispanicas/las-cosas-que-perdimos-en-el-fuego/9788433998064/NH_559'),
  },
  {
    slug: 'chicos-que-vuelven',
    titulo: 'Chicos que vuelven',
    anio: 2010,
    tipo: 'nouvelle',
    editorial: 'Eduvim',
    tapa: null,
    sinopsis: [
      'Mechi trabaja en una oficina que archiva los casos de chicos perdidos en Buenos Aires. Un día los chicos empiezan a volver, iguales al día en que se fueron.',
    ],
  },
  {
    slug: 'los-peligros-de-fumar-en-la-cama',
    titulo: 'Los peligros de fumar en la cama',
    anio: 2009,
    tipo: 'cuentos',
    editorial: 'Emecé y Anagrama',
    tapa: local('los-peligros-de-fumar-en-la-cama'),
    medidas: [719, 1131],
    sinopsis: [
      'Su primer libro de cuentos: una angelita desenterrada que sigue a la narradora, chicas que juegan a la ouija con los desaparecidos, un carrito que trae la mala suerte a un barrio entero.',
      'En inglés fue finalista del International Booker en 2021, y dos de sus cuentos son la base de la película La virgen de la tosquera.',
    ],
    cuentos: [
      'El desentierro de la angelita', 'Rambla triste', 'La virgen de la tosquera', 'El carrito', 'El aljibe',
      'El mirador', 'Carne', 'Ni cumpleaños ni bautismos', 'Cuando hablábamos con los muertos',
      'Los peligros de fumar en la cama',
    ],
    cuentosParcial: true,
    premios: ['Finalista del International Booker (2021), en la traducción de Megan McDowell'],
    ingles: { titulo: 'The Dangers of Smoking in Bed', anio: 2021 },
    adaptacion: 'la-virgen-de-la-tosquera',
    enlace: fichaAnagrama('narrativas-hispanicas/los-peligros-de-fumar-en-la-cama/9788433998248/NH_580'),
  },
  {
    slug: 'como-desaparecer-completamente',
    titulo: 'Cómo desaparecer completamente',
    anio: 2004,
    tipo: 'novela',
    editorial: 'Emecé y Anagrama',
    tapa: local('como-desaparecer-completamente'),
    medidas: [719, 1130],
    sinopsis: [
      'Matías tiene dieciséis años y vive en un suburbio después de la crisis. Su hermano se fue a Barcelona y le dejó unos diarios llenos de Kurt Cobain, Nick Cave y Suede. Un paquete de cocaína le abre una salida que lo hunde todavía más.',
    ],
    enlace: fichaAnagrama('narrativas-hispanicas/como-desaparecer-completamente/9788433946720/NH_766'),
  },
  {
    slug: 'bajar-es-lo-peor',
    titulo: 'Bajar es lo peor',
    anio: 1995,
    tipo: 'novela',
    editorial: 'Espasa Calpe y Anagrama',
    tapa: local('bajar-es-lo-peor'),
    medidas: [719, 1130],
    sinopsis: [
      'Su primera novela, escrita a los diecinueve años. Facundo, Narval y Carolina en el Buenos Aires nocturno de los noventa: drogas, pesadillas y un amor que se parece a una condena.',
      'Tiene algo de historia de vampiros, aunque no aparezca ninguno. Estuvo años sin reeditarse y se volvió un libro de culto.',
    ],
    adaptacion: 'bajar-es-lo-peor',
    enlace: fichaAnagrama('narrativas-hispanicas/bajar-es-lo-peor/9788433999429/NH_689'),
  },
];

// Títulos menores que solo aparecen en la obra completa, sin ficha propia.
export const otrosTitulos = [
  { titulo: 'Archipiélago', anio: 2025, tipo: 'ensayo', editorial: 'Ampersand' },
  { titulo: 'Porque demasiado no es suficiente. Mi historia de amor con Suede', anio: 2023, tipo: 'cronica', editorial: 'Montacerdos' },
];

export const libroPorSlug = (slug) => libros.find((l) => l.slug === slug);

// Para la estantería y los filtros: de más nuevo a más viejo.
export const porAnio = [...libros].sort((a, b) => b.anio - a.anio);

// Lo que otros hicieron con sus cuentos: cine, series y dibujos.
// Fuentes: Netflix (sala de prensa, 9/9/2026), Sundance, Sitges, Anagrama, Penguin Random House,
// Páginas de Espuma y Libros del Zorro Rojo.

export const adaptaciones = [
  {
    slug: 'mis-muertos-tristes',
    titulo: 'Mis muertos tristes',
    anio: 2026,
    formato: 'Miniserie, 4 episodios',
    donde: 'Netflix',
    estreno: 'En Netflix desde el 24 de septiembre de 2026. Estreno mundial en la Sección Oficial del 74.º Festival de San Sebastián.',
    direccion: 'Pablo Larraín',
    guion: 'Mariana Enriquez, Guillermo Calderón, Anastasia Ayazi y Pablo Larraín',
    elenco: ['Mercedes Morán', 'Dolores Fonzi', 'Alejandra Flechner', 'Carolina Alvarez', 'Carlos Portaluppi', 'Germán de Silva', 'Luz Jiménez'],
    produccion: 'Fábula',
    basada: ['Mis muertos tristes', 'Julie', 'Un lugar soleado para gente sombría', 'Cuando hablábamos con los muertos'],
    sinopsis:
      'Ema, una médica recién jubilada, puede ver a los muertos. Cuando llega su sobrina Julie y matan a tres adolescentes en Piedrabuena, los fantasmas que ella cargaba sola empiezan a aparecerse en todo el barrio.',
    resumen: 'Ema, una médica recién jubilada, puede ver a los muertos. Los fantasmas que cargaba sola empiezan a aparecerse en todo el barrio.',
    youtube: '2IEsP8uhUBY',
    enlace: 'https://www.netflix.com/search?q=Mis%20muertos%20tristes',
    libro: 'un-lugar-soleado-para-gente-sombria',
  },
  {
    slug: 'la-virgen-de-la-tosquera',
    titulo: 'La virgen de la tosquera',
    anio: 2025,
    formato: 'Largometraje, 96 minutos',
    donde: 'Cine',
    estreno: 'Competencia oficial de Sundance 2025. Premio a la mejor fotografía en Sitges.',
    direccion: 'Laura Casabé',
    elenco: ['Dolores Oliverio', 'Luisa Merelas', 'Fernanda Echevarría'],
    produccion: 'Coproducción de Argentina, España y México',
    basada: ['La virgen de la tosquera', 'El carrito'],
    sinopsis:
      'Un verano de calor en el conurbano: unas amigas adolescentes, los celos, el deseo y la tosquera, una cantera inundada.',
    libro: 'los-peligros-de-fumar-en-la-cama',
  },
  {
    slug: 'bajar-es-lo-peor',
    titulo: 'Bajar es lo peor',
    anio: 2002,
    formato: 'Largometraje',
    donde: 'Cine',
    estreno: 'Estrenada en la Argentina en 2002.',
    novela: true, // sale de la novela entera, no de cuentos
    sinopsis: 'La versión de cine de su primera novela, siete años después de publicada.',
    libro: 'bajar-es-lo-peor',
  },
];

// Las cuatro ediciones dibujadas. `paleta` son los colores que más pesan en cada tapa,
// medidos sobre la imagen (agrupamiento de colores, de mayor a menor superficie).
export const ilustrados = [
  {
    ilustrador: 'Santiago Caruso',
    libro: 'nunca-cruces-ese-umbral',
    anio: 2026,
    estilo: 'Pintura y grabado de tradición simbolista: madera vieja, hierro, umbrales. Un grotesco que se emparenta con el Bosco.',
    paleta: ['#221f19', '#3d3937', '#5e5450', '#766b66', '#8d9097', '#fbf398'],
  },
  {
    ilustrador: 'Lucas Nine',
    libro: 'las-cosas-que-perdimos-en-el-fuego-novela-grafica',
    anio: 2024,
    estilo: 'Novela gráfica a todo color: hollín, óxido y un rojo de brasa, con fotografías reales pegadas dentro del dibujo.',
    paleta: ['#1e1a16', '#42291c', '#464342', '#868c93', '#e3e3e4', '#ac0e18'],
  },
  {
    ilustrador: 'Dr. Alderete',
    libro: 'el-ano-de-la-rata',
    anio: 2021,
    estilo: 'Pop de historieta vieja en magenta, verde y negro. Las imágenes llegaron primero: ella escribió a partir de ellas.',
    paleta: ['#e7e2ed', '#f64abb', '#29232a', '#6c4963', '#09bc77', '#9f99a2'],
  },
  {
    ilustrador: 'Helia Toledo',
    libro: 'ese-verano-a-oscuras',
    anio: 2019,
    estilo: 'Una tapa en tonos tierra, como una foto vieja del verano del 89: dos chicas fumando, sentadas en el cordón de la vereda.',
    paleta: ['#e6e4d6', '#95745e', '#a98c71', '#795d51', '#bfae97', '#423c3a'],
  },
];

// Los que llevan `principal` son los más importantes. Se mostraban en el inicio; hoy no se usa.
export const premios = [
  { anio: 2025, nombre: 'World Fantasy Award', detalle: 'Mejor colección, por A Sunny Place for Shady People', principal: true },
  { anio: 2024, nombre: 'Premio Iberoamericano de Letras José Donoso', detalle: 'Universidad de Talca, Chile' },
  { anio: 2024, nombre: 'Konex de Platino', detalle: 'Cuento, 2019–2023' },
  { anio: 2022, nombre: 'Grand Prix de l’Imaginaire', detalle: 'Mejor novela extranjera, por Notre part de nuit' },
  { anio: 2021, nombre: 'International Booker, finalista', detalle: 'The Dangers of Smoking in Bed, traducción de Megan McDowell', principal: true },
  { anio: 2019, nombre: 'Premio Herralde de Novela', detalle: 'Nuestra parte de noche', principal: true },
  { anio: 2019, nombre: 'Premio de la Crítica', detalle: 'Narrativa en castellano, por Nuestra parte de noche' },
  { anio: 2017, nombre: 'Premi Ciutat de Barcelona', detalle: 'Literatura en lengua castellana, por Las cosas que perdimos en el fuego' },
];

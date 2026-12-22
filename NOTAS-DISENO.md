# Mariana Enriquez: notas de diseño

Sitio en React + Vite, con páginas por hash (`#/libros`, `#/libros/nuestra-parte-de-noche`, `#/biografia`).
Para verlo: `npm run dev` dentro de la carpeta (o la configuración `mariana-enriquez` de `webs/.claude/launch.json`, puerto 5370).

## De dónde sale la estética

Dos cosas que le gustan a ella: **Slayer** y las **ediciones ilustradas** de sus libros. El sitio es una **remera de banda
de thrash** fotocopiada para un **fanzine**, la escena punk en la que ella se formó en La Plata.

- **El nombre en fraktur** (UnifrakturMaguntia): la letra gótica de las remeras de metal, en la portada, el encabezado,
  el pie y el favicon. Reemplazó a un logotipo dibujado a mano (con cuchillas, estilo thrash) que no gustó; ese
  componente quedó en el historial de git (`src/componentes/Logotipo.jsx`). La otra opción que se probó fue Bodoni Moda
  itálica, más literaria; se cambia en `--nombre`, en `src/styles.css`.
- **Retratos de puntos** (`src/componentes/RetratoPuntos.jsx`): salen de las imágenes puntillistas que mandó el cliente.
  El del pentagrama está en la portada y el de los rulos, al lado de la cita. No son una imagen: son decenas de miles de
  **puntos sueltos**, cada uno con su lugar.
  - Al pasar el puntero, los puntos se empujan, **chocan entre sí** (se pasan la velocidad, como bolas de billar) y
    vuelven a su lugar en unos tres segundos. Un clic o un toque abre un hueco. En el celular funciona con el dedo y no
    traba el desplazamiento.
  - Al cargar, la luz de la fotocopiadora baja y los puntos van cayendo detrás.
  - Detrás de ella no pasa nada. Se probaron una silueta que cruzaba y un demonio que se asomaba: no gustaron.
  - Con «reducir movimiento» quedan quietos.
  - El cálculo está en `src/puntos/simulacion.js` (solo mueve los puntos despiertos) y la conversión de imagen a puntos,
    en `src/puntos/muestreo.js`. Cada archivo de `public/img/puntos/` guarda la luz clara en la mitad de arriba y la
    roja en la de abajo; de las imágenes originales se sacaron los textos y la barra del programa que las hizo.
- **Presencias** (`src/componentes/Presencia.jsx`, dibujos en `src/puntos/`): detalles chicos, de los mismos puntos, en el
  borde de los contenedores. Tienen que **inquietar, no dar ternura**, y **no dicen de dónde vienen**. Son de dos tipos,
  polillas y velas. Antes se probaron y se sacaron siluetas de espectros, cuervos (muy de Edgar Allan Poe) y dedos que
  agarraban los bordes: **sus cuentos no son de monstruos**.
  - **Polillas** (`polillas.js`): negras, con las alas abiertas. Si las tocan se van a los tumbos hasta salir de la
    pantalla y vuelven a posarse al rato. En «Corte de luz» van tres hacia la linterna. En las
    tapas van al costado (`costado`), para no tapar el nombre. Están en *El año de la rata*,
    *Un lugar soleado para gente sombría* y el pie.
  - **Velas** (`velas.js`): rojas y chorreadas, como las de los altares de la ruta. Se apagan con un hilo de humo y más
    tarde se prenden solas. Están junto a la cita del inicio, *La virgen de la tosquera*, dos libros de cuentos y la
    página perdida.
  - En el celular hay una sola polilla por lugar, más chica. Con «reducir movimiento» no se animan.
  - Son adorno: no las leen los lectores de pantalla ni tapan enlaces.
  - Para sumar una: `<Presencia tipo="velas" x={80} />` dentro de un elemento con la clase `con-presencia`.
- **Fotos de la biografía en fotocopia** (`src/componentes/Xerox.jsx`): se procesan en el navegador, en blanco y negro
  con tramado de Atkinson, como un fanzine.
- **Portada como remera:** el nombre arriba, la cara debajo y el texto al pie. En pantallas apaisadas el nombre va en un
  renglón, para que entren la cara entera y el pentagrama.

| Color | Uso |
| --- | --- |
| Tinta `#000` | fondo: la remera negra |
| Hueso `#ece6da` | texto y nombre, como la tinta de serigrafía blanca |
| Labial `#d0142c` | único acento: paneles de los retratos, años de premios, foco del teclado, comillas de la cita |
| Sangre `#92101f` | rojo oscuro para superficies |
| Papel `#d3cfc6` y tóner `#0d0c0b` | la biografía, impresa como hoja de fanzine con grano y bordes manchados |

- Tipografía: **UnifrakturMaguntia** para el nombre, **Grenze Gotisch** (gótica más legible) para los títulos y
  **Grenze** para el texto, de la misma familia, legible en párrafos largos.
- Distinto de los otros sitios de `webs/`: es el único negro, con gótica y fotos procesadas.

## Las ediciones ilustradas

La sección «Sus cuentos, dibujados» tiene un panel por ilustrador. Cada panel usa **los colores de su tapa, medidos
sobre la imagen** (agrupamiento de colores, de mayor a menor superficie), y la tira de muestras lo deja a la vista:

- Santiago Caruso, *Nunca cruces ese umbral* (2026): madera, hierro y el amarillo del título.
- Lucas Nine, *Las cosas que perdimos en el fuego. Novela gráfica* (2024): hollín, óxido y rojo de brasa.
- Dr. Alderete, *El año de la rata* (2021): magenta, verde y negro.
- Helia Toledo, *Ese verano a oscuras* (2019): tonos tierra.

## Referencias a su obra en el sitio

- **«Corte de luz»** (botón del encabezado): apaga la página y deja una linterna que sigue el cursor, por los apagones
  del verano del 89 de *Ese verano a oscuras*. El sitio no lo explica, a pedido. Se cierra con «Que vuelva la luz» o Escape.
- El botón de la portada que baja a los libros dice **«Bajar es lo peor»**, el título de su primera novela.
- La página que no existe (404) se llama **«Esta página se perdió»**, por *Chicos que vuelven*. Tampoco lo
  nombra, a pedido.
- **Las presencias** rozan sus cuentos sin decirlo: los altares de santos paganos y los bichos que entran con los
  apagones. En las fichas, ver `presencias` en `src/paginas/Libro.jsx`.
- Los textos nombran a sus personajes y cuentos: Juan y Gaspar (*Nuestra parte de noche*), Ema y Julie
  (*Mis muertos tristes*), «La casa de Adela».

## Qué se tomó de cada referencia

- **Stephen King:** la tapa nítida sobre la misma tapa desenfocada de fondo (libro destacado y fichas), la lista completa
  de obras con filtros por tipo y un apartado propio para su universo (acá, los ilustrados y las adaptaciones).
- **Adam Nevill:** las tapas como protagonistas y una cita de prensa breve. Del rojo oscuro sale el tono sangre.
- **Paul Tremblay:** el retrato en blanco y negro con presencia en la portada.

## Páginas

1. **Inicio:** un pantallazo. De cada tema muestra una sola cosa y un botón a su página: un libro destacado y cuatro
   tapas, la serie con su tráiler, un ilustrador, la cita y el contacto. La biografía y los premios se sacaron para
   achicarlo: están en su página, que está en el menú.
2. **Libros:** toda la obra por año, como el dorso de una remera de gira. Al pasar por un título se ve su tapa al lado;
   en el celular, cada renglón lleva su tapa chica.
   Abajo, las ediciones en inglés traducidas por Megan McDowell.
3. **Ficha de cada libro:** tapa, sinopsis propia, cuentos, ficha (editorial, ilustrador, páginas, edición en inglés,
   premios, adaptación), enlace a la editorial y anterior/siguiente.
4. **Adaptaciones:** *Mis muertos tristes* (Netflix, Pablo Larraín, 2026) con tráiler, *La virgen de la tosquera*
   (Laura Casabé, 2025) y *Bajar es lo peor* (2002). El tráiler de YouTube se carga recién al tocarlo.
5. **Ilustrados**, **Biografía** (larga, en cuatro partes) y **Contacto**.
6. **Leer a oscuras** (`#/leer`): al entrar se corta la luz y solo se lee lo que alumbra la linterna, que no se puede
   apagar. Sin polillas ni velas, y sin el botón «Corte de luz». La linterna sigue al mouse; en el celular va adonde
   se toca, un poco más arriba del dedo, y queda quieta mientras el texto se desliza. Con el teclado va al foco.
   Hoy tiene un texto de prueba: falta elegir el fragmento y tener el permiso de la autora o de la editorial. Está en
   el menú como «Leer» y también se llega desde la ficha de *Nuestra parte de noche*.

## Dónde se cambia cada cosa

- `src/datos/libros.js`: libros, sinopsis, cuentos, tapas y premios por libro.
- `src/datos/obra-ajena.js`: adaptaciones, ilustradores (con sus paletas) y premios.
- `src/datos/sitio.js`: qué libros y qué ilustrador se ven en el inicio (`inicio`), menú, fotos con sus créditos, retratos de puntos, cita y contacto.
- `src/paginas/Biografia.jsx`: el texto de la biografía larga.
- `src/datos/lectura.js`: el texto de «Leer a oscuras», de qué libro es y el botón de su ficha.

## Imágenes (en `public/img/`)

- **Fotos de Mariana** (`fotos/`): Wikimedia Commons, con licencias libres y crédito en el pie.
  - `mariana-2011.jpg`: Víctor Santa María, CC BY 2.0. Iba en la biografía corta del inicio; sin uso hoy y fuera del
    pie.
  - `mariana-praga-2019.jpg` (biografía larga): Jindřich Nosek, CC BY-SA 4.0.
  - Sin uso hoy, de las pruebas de portada: `mariana-montevideo-2024.jpg` (Pablo La Rosa, Intendencia de Montevideo,
    CC BY-SA 4.0; si vuelve, hay que sumarla a `creditos`), `mariana-pentagrama.jpg`, `mariana-la-nacion-2020.jpg`,
    `mariana-malla.jpg` y `mariana-rulos.jpg`.
- **Retratos de puntos** (`puntos/`): hechos por el cliente sobre dos fotos de las que falta el crédito y el permiso.
- **Tapas** (`tapas/<slug del libro>.jpg`): de Anagrama, Penguin Random House, Open Library y las cubiertas para prensa
  de Páginas de Espuma. Para cambiar una, se reemplaza el archivo con el mismo nombre.
- **Tráiler:** la imagen sigue saliendo de YouTube, igual que el video.

Si una tapa falta, el sitio dibuja una tapa tipográfica en su lugar (hoy, *Éste es el mar* y *Chicos que vuelven*).
En la página de autora de Páginas de Espuma hay un retrato profesional de 2023 (Sebastián Freire); no tiene licencia
libre, pero se podría pedir para la portada.

## Falta de Mariana (o de su agencia)

- Correo de la agencia literaria y de prensa (`sitio.js`; mientras falte, el sitio muestra el aviso).
- Dominio (si va a GitHub Pages, la base ya está en `vite.config.js`).
- Permiso para usar las tapas e ilustraciones, y fotos propias en alta con crédito.
- Quién sacó las fotos del pentagrama y de los rulos, y permiso para usarlas (la del pentagrama parece de la misma sesión
  que la tapa de *La Nación* de enero de 2020).
- Tapas de *Éste es el mar* y *Chicos que vuelven*.
- Índice completo de *Un lugar soleado para gente sombría* y *Los peligros de fumar en la cama* (hoy figuran algunos
  cuentos).
- Director de la película *Bajar es lo peor* (2002), que no pude confirmar.
- Si quiere, más citas de prensa y presentaciones próximas.

# Mariana Enriquez: notas de diseño

Sitio en React + Vite, con páginas por hash (`#/libros`, `#/libros/nuestra-parte-de-noche`, `#/biografia`).
Para verlo: `npm run dev` dentro de la carpeta (o la configuración `mariana-enriquez` de `webs/.claude/launch.json`, puerto 5370).

## De dónde sale la estética

Dos cosas que le gustan a ella: **Slayer** y las **ediciones ilustradas** de sus libros. El sitio es una **remera de banda
de thrash** fotocopiada para un **fanzine**, la escena punk en la que ella se formó en La Plata.

- **Logotipo propio** (`src/componentes/Logotipo.jsx`): letras angulosas dibujadas en SVG con dos cuchillas que salen
  de la M y de la Z, como los logos de thrash de los ochenta. No copia el de Slayer: solo toma el género. Detrás lleva
  una copia roja corrida (impresión serigráfica mal registrada) y un filtro que le saca tinta como a una remera lavada.
- **Retrato en fotocopia** (`src/componentes/Xerox.jsx`): la foto se procesa en el navegador. Pasa a blanco y negro con
  tramado de puntos (Atkinson), como un fanzine. Solo el **rojo de su labial** sobrevive a la fotocopia. Es su rasgo
  más reconocible y de ahí sale el único color de acento del sitio.
- **Portada como remera:** el nombre arriba, la cara debajo y el texto al pie. Al cargar, el nombre se estampa y el
  retrato entra como en el vidrio de la fotocopiadora, con la luz del escáner bajando. Es la única animación que no
  dispara la persona, y no corre si el sistema tiene activado «reducir movimiento».

| Color | Uso |
| --- | --- |
| Tinta `#000` | fondo: la remera negra |
| Hueso `#ece6da` | texto y logotipo, como la tinta de serigrafía blanca |
| Labial `#d0142c` | único acento: sombra del logotipo, años de premios, foco del teclado, comillas de la cita |
| Sangre `#92101f` | rojo oscuro para superficies |
| Papel `#d3cfc6` y tóner `#0d0c0b` | la biografía, impresa como hoja de fanzine con grano y bordes manchados |

- Tipografía: **Grenze Gotisch** (gótica para títulos, la letra de las portadas de metal) y **Grenze** para el texto, de la
  misma familia, legible en párrafos largos.
- Distinto de los otros sitios de `webs/`: es el único negro, con gótica, logotipo dibujado y fotos procesadas.

## Las ediciones ilustradas

La sección «Sus cuentos, dibujados» tiene un panel por ilustrador. Cada panel usa **los colores de su tapa, medidos
sobre la imagen** (agrupamiento de colores, de mayor a menor superficie), y la tira de muestras lo deja a la vista:

- Santiago Caruso, *Nunca cruces ese umbral* (2026): madera, hierro y el amarillo del título.
- Lucas Nine, *Las cosas que perdimos en el fuego. Novela gráfica* (2024): hollín, óxido y rojo de brasa.
- Dr. Alderete, *El año de la rata* (2021): magenta, verde y negro.
- Helia Toledo, *Ese verano a oscuras* (2019): sepia.

## Referencias a su obra en el sitio

- **«Corte de luz»** (botón del encabezado): apaga la página y deja una linterna que sigue el cursor, por los apagones
  del verano del 89 de *Ese verano a oscuras*. Se cierra con «Que vuelva la luz» o Escape.
- El botón de la portada que baja a los libros dice **«Bajar es lo peor»**, el título de su primera novela.
- La página que no existe (404) se llama **«Esta página se perdió»**, por *Chicos que vuelven*.
- Los textos nombran a sus personajes y cuentos: Juan y Gaspar (*Nuestra parte de noche*), Ema y Julie
  (*Mis muertos tristes*), «La casa de Adela».

## Qué se tomó de cada referencia

- **Stephen King:** la tapa nítida sobre la misma tapa desenfocada de fondo (libro destacado y fichas), la lista completa
  de obras con filtros por tipo y un apartado propio para su universo (acá, los ilustrados y las adaptaciones).
- **Adam Nevill:** las tapas como protagonistas y una cita de prensa breve. Del rojo oscuro sale el tono sangre.
- **Paul Tremblay:** el retrato en blanco y negro con presencia en la portada.

## Páginas

1. **Inicio:** portada, libros (destacado + estante con filtros), adaptaciones, ilustrados, biografía corta, premios,
   cita y contacto.
2. **Libros:** toda la obra por año, como el dorso de una remera de gira. Al pasar por un título se ve su tapa al lado.
   Abajo, las ediciones en inglés traducidas por Megan McDowell.
3. **Ficha de cada libro:** tapa, sinopsis propia, cuentos, ficha (editorial, ilustrador, páginas, edición en inglés,
   premios, adaptación), enlace a la editorial y anterior/siguiente.
4. **Adaptaciones:** *Mis muertos tristes* (Netflix, Pablo Larraín, 2026) con tráiler, *La virgen de la tosquera*
   (Laura Casabé, 2025) y *Bajar es lo peor* (2002). El tráiler de YouTube se carga recién al tocarlo.
5. **Ilustrados**, **Biografía** (larga, en cuatro partes) y **Contacto**.

## Dónde se cambia cada cosa

- `src/datos/libros.js`: libros, sinopsis, cuentos, tapas y premios por libro.
- `src/datos/obra-ajena.js`: adaptaciones, ilustradores (con sus paletas) y premios.
- `src/datos/sitio.js`: menú, fotos con sus créditos, cita y contacto.
- `src/paginas/Biografia.jsx`: el texto de la biografía larga.

## Imágenes (hoy se cargan desde afuera)

Ninguna imagen está en el proyecto todavía: se cargan desde su origen.

- **Fotos de Mariana:** Wikimedia Commons, con licencias libres y crédito en el pie
  (Ministerio de Cultura de la Nación, CC BY-SA 2.0; Víctor Santa María, CC BY 2.0; Jindřich Nosek, CC BY-SA 4.0).
- **Tapas:** Anagrama (`cms.anagrama-ed.es`), Penguin Random House y Open Library.
- **Tráiler:** imagen de YouTube.

Para publicar conviene bajarlas a `public/img/`. Si una tapa no carga, el sitio dibuja una tapa tipográfica en su lugar
(hoy pasa con *Conversación con la oscuridad*, *Éste es el mar* y *Chicos que vuelven*, que no tienen tapa cargada).

## Falta de Mariana (o de su agencia)

- Correo de la agencia literaria y de prensa (`sitio.js`; mientras falte, el sitio muestra el aviso).
- Dominio (si va a GitHub Pages, la base ya está en `vite.config.js`).
- Permiso para usar las tapas e ilustraciones, y fotos propias en alta con crédito.
- Tapas de *Conversación con la oscuridad*, *Éste es el mar* y *Chicos que vuelven*.
- Índice completo de *Un lugar soleado para gente sombría* y *Los peligros de fumar en la cama* (hoy figuran algunos
  cuentos).
- Director de la película *Bajar es lo peor* (2002), que no pude confirmar.
- Si quiere, más citas de prensa y presentaciones próximas.

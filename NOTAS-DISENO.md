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
  - Cada retrato baja su mapa y siembra sus puntos recién cuando se acerca a la pantalla: el de la cita no le suma
    peso ni trabajo a la carga del inicio.
  - El movimiento está en `src/puntos/simulacion.js` (solo mueve los puntos despiertos) y la conversión de imagen a puntos,
    en `src/puntos/muestreo.js`. Esa conversión es pesada y va en un hilo aparte (`sembrar.js` y `siembra.js`): cuando se
    hacía en la página, trababa el desplazamiento un tercio de segundo al acercarse a la cita. Cada archivo de `public/img/puntos/` guarda la luz clara en la mitad de arriba y la
    roja en la de abajo; de las imágenes originales se sacaron los textos y la barra del programa que las hizo.
- **Presencias** (`src/componentes/Presencia.jsx`, dibujos en `src/puntos/`): detalles chicos, de los mismos puntos, en el
  borde de los contenedores. Tienen que **inquietar, no dar ternura**, y **no dicen de dónde vienen**. Son de dos tipos,
  polillas y velas. Antes se probaron y se sacaron siluetas de espectros, cuervos (muy de Edgar Allan Poe) y dedos que
  agarraban los bordes: **sus cuentos no son de monstruos**.
  - **Polillas** (`polillas.js`): negras, con las alas abiertas. Si las tocan se van a los tumbos hasta salir por un
    costado de la página, y vuelven a posarse entre 11 y 19 segundos después de que dejan de verse. En «Corte de luz» van
    tres hacia la linterna. En las tapas van al costado (`costado`), para no tapar el nombre. Están en *El año de la rata*,
    *Un lugar soleado para gente sombría* y el pie.
  - **Vuelan sobre la página, no sobre la pantalla:** si se desplaza la página mientras una se va o vuelve, la polilla
    se va con ella, como si anduviera por el cuarto (capa `.cielo-pagina`, del alto de la página). Antes quedaban
    quietas en la pantalla y parecían pegadas al vidrio. La única excepción son las del «Corte de luz» mientras siguen
    a la linterna, que está en la pantalla. Cuando vuelve la luz, se van por la página como las demás.
  - **Siguen existiendo fuera de cuadro:** si al desplazar la página queda una volando más arriba o más abajo, espera ahí
    y sigue su vuelo cuando se la vuelve a encuadrar. Antes desaparecía.
  - **No se cuelgan al desplazar:** las velas y las polillas se animan desde una pantalla antes de verse hasta una pantalla
    después. Antes arrancaban recién con la página quieta y, al arrastrar la barra, quedaban congeladas en un cuadro.
    Probarlo siempre arrastrando la barra, no solo con la rueda.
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
| Labial vivo `#ef2b43` | el mismo rojo para la letra chica (los rótulos sobre los títulos): el labial no llega al contraste mínimo sobre negro |
| Sangre `#92101f` | rojo oscuro para superficies |
| Papel `#d3cfc6` y tóner `#0d0c0b` | la biografía, impresa como hoja de fanzine con grano y bordes manchados, y las tapas tipográficas |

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

- **Stephen King:** la tapa nítida sobre la misma tapa desenfocada de fondo (libro destacado y fichas; en el destacado
  la luz queda detrás de la tapa y el lado del texto es negro, porque las tapas claras lo enturbiaban), la lista completa
  de obras con filtros por tipo y un apartado propio para su universo (acá, los ilustrados y las adaptaciones).
- **Adam Nevill:** las tapas como protagonistas y una cita de prensa breve. Del rojo oscuro sale el tono sangre.
- **Paul Tremblay:** el retrato en blanco y negro con presencia en la portada.

## Páginas

En todas, el título cae a la misma altura y con la misma letra: la distancia al encabezado es `--aire-titulo` y el tamaño,
`--t-h1`. La cabeza es `.pagina-cabeza`; la biografía, la ficha de libro y la página perdida arman la suya con la misma
medida. En la ficha, en el celular, el título va antes que la tapa. Los párrafos cortan a unas 72 letras por renglón
(`--renglon`, y `--columna` para los textos de lectura).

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
    CC BY-SA 4.0; si vuelve, hay que sumarla a `creditos`).
  - Las cuatro fotos que mandó el cliente para las pruebas de portada (`mariana-pentagrama.jpg`,
    `mariana-la-nacion-2020.jpg`, `mariana-malla.jpg` y `mariana-rulos.jpg`) pasaron a `material/fotos/`. Así no se
    publican: no se usaban y no tenemos el permiso. Los retratos de puntos salen de dos de ellas.
- **Retratos de puntos** (`puntos/`): hechos por el cliente sobre dos fotos de las que falta el crédito y el permiso.
- **Tapas** (`tapas/<slug del libro>.jpg`): de Anagrama, Penguin Random House, Open Library y las cubiertas para prensa
  de Páginas de Espuma. Para cambiar una:
  1. se reemplaza el archivo con el mismo nombre;
  2. se corrigen sus `medidas` en `src/datos/libros.js` (ancho y alto en píxeles, para que la página no salte al cargar);
  3. se rehace la chica, que es la que baja la lista del celular (`tapas/chicas/<slug>.webp`, 240 px de ancho). Desde la
     carpeta del sitio, con el slug del libro:

     ```
     python -c "from PIL import Image; s='el-otro-lado'; im=Image.open(f'public/img/tapas/{s}.jpg').convert('RGB'); im.thumbnail((240,2000)); im.save(f'public/img/tapas/chicas/{s}.webp', quality=82)"
     ```

     Si la chica falta, el sitio usa la grande.
- **Tráiler:** la imagen sigue saliendo de YouTube, igual que el video.

Si una tapa falta, el sitio dibuja una tapa tipográfica en su lugar (hoy, *Éste es el mar* y *Chicos que vuelven*):
una tapa fotocopiada, con el papel, el grano y el tóner del fanzine, el nombre en fraktur y la editorial en rojo oscuro.
Antes era un recuadro negro y parecía un hueco.

- **Para compartir** (`public/compartir.png`, 1200 × 630): la portada apaisada, con el nombre y el retrato del
  pentagrama hecho con el mismo muestreo de puntos. Es lo que muestran WhatsApp y las redes al pasar el link. El
  ícono del celular (`public/icono.png`) es la M del favicon. Los dos salen de `material/compartir.py` (no se sube).
En la página de autora de Páginas de Espuma hay un retrato profesional de 2023 (Sebastián Freire); no tiene licencia
libre, pero se podría pedir para la portada.

## Falta de Mariana (o de su agencia)

- Confirmar la agencia: el sitio pone Casanovas & Lynch (Barcelona), que sale de fuentes públicas (Los Angeles Review
  of Books, 2020, y créditos de sus ediciones extranjeras). Faltan los correos de la agencia y de prensa (`sitio.js`;
  mientras falte el de prensa, el sitio muestra el aviso).
- Dominio. Con dominio propio hay que cambiar la dirección en `index.html` (canonical, `og:url`, `og:image` y los
  datos para buscadores) y la base en `vite.config.js`.
- Permiso para usar las tapas e ilustraciones, y fotos propias en alta con crédito.
- Quién sacó las fotos del pentagrama y de los rulos, y permiso para usarlas (la del pentagrama parece de la misma sesión
  que la tapa de *La Nación* de enero de 2020).
- Tapas de *Éste es el mar* y *Chicos que vuelven*.
- Índice completo de *Un lugar soleado para gente sombría* y *Los peligros de fumar en la cama* (hoy figuran algunos
  cuentos).
- Director de la película *Bajar es lo peor* (2002), que no pude confirmar (la Mostra de São Paulo acredita a Mariano
  Galperín como guionista y productor).
- Si quiere, más citas de prensa y presentaciones próximas.

## Revisión de diciembre de 2026

- Datos confirmados: World Fantasy Award 2025, José Donoso 2024, Konex de Platino 2024 (cuento, 2019–2023), más de
  treinta idiomas y la mudanza a Launceston, Tasmania, en 2025.
- Accesibilidad: un solo h1 por página y títulos sin saltos (en Adaptaciones, Ilustrados y Contacto los títulos
  internos pasaron a h2), contraste mínimo en todos los textos, foco visible y nada que se salga de pantalla de 360 px
  a 1920 px.
- Para compartir y buscadores: imagen para compartir, `og:url`, `twitter:card`, canonical, ícono para la pantalla
  de inicio del celular, datos de persona (JSON-LD) y un aviso para quien navega sin JavaScript.
- Las editoriales de las reediciones se leen «Emecé y Anagrama» en vez de «Emecé · Anagrama».

### Segunda vuelta (23 de diciembre)

- **Carga:** las tres letras principales se piden junto con la página (`index.html`), así el texto no aparece primero en
  Georgia. Cada tapa y la foto de la biografía tienen su lugar guardado: ya no salta nada mientras carga. En el celular, la
  página Libros pasó de 980 KB a menos de 400 por las tapas chicas.
- **Celular:** el menú se cierra con Escape, al tocar cualquiera de sus links y al volver atrás (antes quedaba abierto al ir
  de una ficha a Libros). Los links del encabezado, el pie y los filtros miden unos 45 px de alto. El aviso del corte de luz
  dice «Tocá la pantalla» cuando no hay mouse. En la lista de libros no queda ninguno marcado como señalado.
- **Lectura:** renglones más cortos y contraste medido sobre la imagen real en todas las páginas y fichas, en celular y compu.
  El fondo de las fichas es más oscuro, porque las tapas blancas lo volvían gris. En el destacado del inicio, la luz de la
  tapa termina donde empieza el texto.
- **Teclado:** todo se recorre con el foco a la vista. «Bajar es lo peor» lleva también el foco a los libros.
- «Ver en Netflix» va a la página de la serie. Antes iba a una búsqueda que pide iniciar sesión.
- Se probó en Firefox y en Chrome.

// La sala de lectura a oscuras (#/leer). Hoy es una muestra para que la autora vea cómo se lee y
// elija qué poner: un fragmento, el primer capítulo o un cuento corto.
//
// Antes de publicar un texto suyo hace falta su permiso o el de la editorial. Un candidato:
// Anagrama tiene en su web un PDF con un fragmento de *Nuestra parte de noche*.
//
// Para poner el texto real: un párrafo por cada elemento de `parrafos`, tal cual el libro, y
// `muestra` en false (con true, arriba se avisa que es un texto de prueba).
export const lectura = {
  libro: 'nuestra-parte-de-noche',
  que: 'El comienzo de la novela',
  boton: 'Leer el comienzo a oscuras', // en la ficha del libro
  muestra: true,
  parrafos: [
    'En esta página se lee a oscuras. Apenas se entra se corta la luz y queda solo la de la linterna. No hay botón para que vuelva: la idea es leer como en un apagón, de a poco, con el resto de la página en sombra.',
    'La linterna sigue al cursor. En el celular se toca la pantalla donde se quiere la luz, que queda un poco más arriba del dedo para que el dedo no tape lo que se lee, y después se desliza el texto por debajo.',
    'Lo que queda fuera del círculo se adivina, pero no se lee. Por eso conviene un texto para leer despacio: el comienzo de una novela, el primer capítulo de un libro o un cuento corto.',
    'Acá no hay polillas ni velas, ni nada que se mueva mientras se lee. Lo único vivo en la página es la luz.',
    'Con lector de pantalla se escucha el texto completo, con linterna o sin ella. Con el teclado, la luz va adonde esté el foco, y el texto pasa por debajo al bajar con las flechas.',
    'El texto definitivo lo elige la autora, y se puede cambiar cada tanto.',
  ],
};

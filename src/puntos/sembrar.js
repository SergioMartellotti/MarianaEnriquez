import { cargarMapa, sembrarPuntos } from './muestreo.js';

// Pide los puntos de un retrato. Abrir el mapa y repartirlos lleva hasta un tercio de segundo; hecho
// en la página, en ese momento se trabaría todo lo que se mueve: las velas, las polillas y el
// desplazamiento. Por eso lo hace un ayudante aparte (siembra.js).
const puedeAparte = typeof Worker === 'function' && typeof OffscreenCanvas === 'function';
const pedidos = new Map();
let ayudante = null;
let ultimo = 0;

const enLaPagina = async ({ mapa, ...medidas }) => sembrarPuntos({ mapa: await cargarMapa(mapa), ...medidas });

function llamarAyudante() {
  ayudante = new Worker(new URL('./siembra.js', import.meta.url), { type: 'module' });
  ayudante.onmessage = ({ data: { id, puntos, error } }) => {
    const { listo, fallo } = pedidos.get(id);
    pedidos.delete(id);
    if (error) fallo(new Error(error));
    else listo(puntos);
  };
  // Si el ayudante no arranca, el trabajo se hace acá.
  ayudante.onerror = () => {
    for (const { opciones, listo, fallo } of pedidos.values()) enLaPagina(opciones).then(listo, fallo);
    pedidos.clear();
    ayudante = null;
  };
}

export function sembrar(opciones) {
  if (!puedeAparte) return enLaPagina(opciones);
  if (!ayudante) llamarAyudante();
  return new Promise((listo, fallo) => {
    ultimo += 1;
    pedidos.set(ultimo, { opciones, listo, fallo });
    ayudante.postMessage({ id: ultimo, ...opciones });
  });
}

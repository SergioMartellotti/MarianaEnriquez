import { cargarMapa, sembrarPuntos } from './muestreo.js';

// El ayudante de sembrar.js: corre aparte de la página (es un worker) y devuelve los puntos hechos.
self.onmessage = async ({ data: { id, mapa, ...medidas } }) => {
  try {
    const puntos = sembrarPuntos({ mapa: await cargarMapa(mapa), ...medidas });
    const { azar, casaX, casaY, color } = puntos;
    self.postMessage({ id, puntos }, [azar.buffer, casaX.buffer, casaY.buffer, color.buffer]);
  } catch (error) {
    self.postMessage({ id, error: String(error) });
  }
};

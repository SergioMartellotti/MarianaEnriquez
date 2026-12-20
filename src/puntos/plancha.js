import { crearAzar } from './muestreo.js';

// Una plancha imprime en puntos lo que se le dibuja: un lienzo chico, ubicado desde un origen, que
// se puede volver a imprimir en cada cuadro. Cada celda tiene su azar fijo, así que lo que no se
// mueve no tiembla.
//
// Se dibuja con los colores de trazos.js, que son señales y no el color final:
//   blanco: puntos hueso sobre cuerpo negro · rojo: puntos rojos sobre cuerpo negro
//   verde: puntos hueso sueltos en el aire, sin cuerpo (el resplandor, el humo)

const LADO_PUNTO = 1.2;
const PISO = 0.08; // menos tono que esto es cuerpo sin luz
const HUESO = [236, 230, 218];
const LABIAL = [208, 20, 44];

// `caja` es [izquierda, arriba, derecha, abajo], en px del dibujo.
export function crearPlancha({ caja, escala = 1.15, semilla = 1 }) {
  const dpr = window.devicePixelRatio || 1;
  const lado = Math.max(1, Math.round(LADO_PUNTO * dpr)) / dpr;
  const [x0, y0, x1, y1] = caja.map((v) => v * escala);
  const ancho = Math.ceil((x1 - x0) / lado);
  const alto = Math.ceil((y1 - y0) / lado);

  const lienzo = document.createElement('canvas');
  const boceto = document.createElement('canvas');
  lienzo.width = boceto.width = ancho;
  lienzo.height = boceto.height = alto;
  Object.assign(lienzo.style, {
    left: `${x0}px`,
    top: `${y0}px`,
    width: `${ancho * lado}px`,
    height: `${alto * lado}px`,
  });
  const ctx = lienzo.getContext('2d');
  const lapiz = boceto.getContext('2d', { willReadFrequently: true });
  const hoja = ctx.createImageData(ancho, alto);

  const azarDe = crearAzar(semilla);
  const ruido = Float32Array.from({ length: ancho * alto }, () => (azarDe() - 0.5) * 0.8);
  const turno = Float32Array.from({ length: ancho * alto }, azarDe);
  let error = new Float32Array(ancho + 2);
  let errorSiguiente = new Float32Array(ancho + 2);

  // `avance` de 0 a 1: cuántos puntos ya aparecieron.
  const imprimir = (trazar, avance = 1) => {
    lapiz.setTransform(1, 0, 0, 1, 0, 0);
    lapiz.clearRect(0, 0, ancho, alto);
    lapiz.setTransform(escala / lado, 0, 0, escala / lado, -x0 / lado, -y0 / lado);
    trazar(lapiz);
    const tonos = lapiz.getImageData(0, 0, ancho, alto).data;
    hoja.data.fill(0);
    error.fill(0);
    for (let fila = 0; fila < alto; fila++) {
      errorSiguiente.fill(0);
      for (let col = 0; col < ancho; col++) {
        const celda = fila * ancho + col;
        const i = celda * 4;
        const opaco = tonos[i + 3] / 255;
        if (opaco < 0.03) continue;
        const enElAire = tonos[i] < tonos[i + 1] * 0.5;
        const tono = opaco < PISO && !enElAire ? 0 : opaco;
        const suma = tono + error[col + 1];
        const prende = tono > 0 && suma > 0.5 + ruido[celda];
        const resto = Math.max(-1, Math.min(1, suma - (prende ? 1 : 0)));
        error[col + 2] += (resto * 7) / 16;
        errorSiguiente[col] += (resto * 3) / 16;
        errorSiguiente[col + 1] += (resto * 5) / 16;
        errorSiguiente[col + 2] += resto / 16;
        if (turno[celda] >= avance || (enElAire && !prende)) continue;
        if (prende) hoja.data.set(tonos[i + 1] < tonos[i] * 0.5 ? LABIAL : HUESO, i);
        hoja.data[i + 3] = 255;
      }
      [error, errorSiguiente] = [errorSiguiente, error];
    }
    ctx.putImageData(hoja, 0, 0);
  };

  return { lienzo, lado, escala, ancho: ancho * lado, alto: alto * lado, imprimir, borrar: () => ctx.clearRect(0, 0, ancho, alto) };
}

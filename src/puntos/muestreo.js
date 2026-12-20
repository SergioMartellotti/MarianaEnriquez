// Convierte un mapa de luz en puntos sueltos. Cada archivo de public/img/puntos tiene dos mitades
// en grises: arriba la luz clara (la cara, el pelo) y abajo la roja (los paneles de atrás).

const PISO = 0.055; // menos luz que esto es negro
const TECHO = 0.88; // con más luz que esto, un punto queda pegado al otro
const RUIDO = 0.55; // cuánto azar se le suma al reparto: menos es más nítido, más es más sucio
const BORDE = 0.05; // la franja del borde se desvanece, para que no se note el recorte

// Azar con semilla: al cambiar el tamaño de la ventana el dibujo no salta.
export function crearAzar(semilla) {
  let a = semilla;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const enteroDe = (r, g, b) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
const HUESO = enteroDe(236, 230, 218);
const HUESO_APAGADO = enteroDe(158, 153, 144);
const LABIAL = enteroDe(208, 20, 44);
const SANGRE = enteroDe(146, 16, 31);

const mapas = new Map();

export function cargarMapa(src) {
  if (!mapas.has(src)) {
    const promesa = new Promise((listo, fallo) => {
      const img = new Image();
      img.onload = () => listo(img);
      img.onerror = () => {
        mapas.delete(src);
        fallo(new Error(`No se pudo cargar ${src}`));
      };
      img.src = src;
    });
    mapas.set(src, promesa);
  }
  return mapas.get(src);
}

// Las dos luces del mapa, al tamaño en celdas que ocupa el retrato.
function leerLuces(mapa, cols, filas) {
  const lienzo = document.createElement('canvas');
  lienzo.width = cols;
  lienzo.height = filas * 2;
  const ctx = lienzo.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingQuality = 'high';
  const mitad = mapa.naturalHeight / 2;
  const altoFuente = Math.min(mitad, (filas / cols) * mapa.naturalWidth);
  ctx.drawImage(mapa, 0, 0, mapa.naturalWidth, altoFuente, 0, 0, cols, filas);
  ctx.drawImage(mapa, 0, mitad, mapa.naturalWidth, altoFuente, 0, filas, cols, filas);
  return ctx.getImageData(0, 0, cols, filas * 2).data;
}

const suave = (t) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};

// `marco` es el lugar del retrato dentro del lienzo, en celdas. Devuelve los puntos por fila,
// de arriba hacia abajo. `polvo` son los puntos sueltos por todo el lienzo, fuera del retrato. El reparto es difusión de error con azar: los ojos y la boca quedan
// definidos y no aparecen las tramas regulares del tramado común.
export function sembrarPuntos({ mapa, ancho, alto, marco, polvo = 0.004, semilla = 7 }) {
  const azarDe = crearAzar(semilla);
  const luces = leerLuces(mapa, marco.ancho, marco.alto);
  const abajo = marco.ancho * marco.alto * 4;

  const casaX = [];
  const casaY = [];
  const color = [];
  let error = new Float32Array(marco.ancho + 2);
  let errorSiguiente = new Float32Array(marco.ancho + 2);

  for (let y = 0; y < alto; y++) {
    const fila = y - marco.y;
    const enFila = fila >= 0 && fila < marco.alto;
    for (let x = 0; x < ancho; x++) {
      const col = x - marco.x;
      if (!enFila || col < 0 || col >= marco.ancho) {
        if (azarDe() < polvo) {
          casaX.push(x);
          casaY.push(y);
          color.push(HUESO_APAGADO);
        }
        continue;
      }
      const p = (fila * marco.ancho + col) * 4;
      const borde =
        suave(Math.min(col, marco.ancho - 1 - col) / (marco.ancho * BORDE)) *
        suave(Math.min(fila, marco.alto - 1 - fila) / (marco.alto * BORDE));
      let r = Math.min(1, (luces[abajo + p] / 255) * 1.5);
      if (r < 0.12) r = 0;
      let c = Math.min(1, Math.max(0, (luces[p] / 255 - PISO) / (TECHO - PISO)));
      if (r > 0.2) c *= 0.35;
      const tono = Math.max(polvo, Math.min(1, c + r) * borde);

      const suma = tono + error[col + 1];
      const prende = suma > 0.5 + (azarDe() - 0.5) * RUIDO && tono > 0.003;
      const resto = Math.max(-1, Math.min(1, suma - (prende ? 1 : 0)));
      error[col + 2] += (resto * 7) / 16;
      errorSiguiente[col] += (resto * 3) / 16;
      errorSiguiente[col + 1] += (resto * 5) / 16;
      errorSiguiente[col + 2] += resto / 16;
      if (!prende) continue;

      const esRojo = azarDe() * (r + c) < r;
      casaX.push(x);
      casaY.push(y);
      color.push(esRojo ? (azarDe() < 0.62 ? LABIAL : SANGRE) : c < 0.12 ? HUESO_APAGADO : HUESO);
    }
    if (enFila) {
      [error, errorSiguiente] = [errorSiguiente, error];
      errorSiguiente.fill(0);
    }
  }

  const n = casaX.length;
  const azar = new Float32Array(n);
  for (let i = 0; i < n; i++) azar[i] = azarDe();
  return {
    n,
    azar,
    casaX: Int32Array.from(casaX),
    casaY: Int32Array.from(casaY),
    color: Uint32Array.from(color),
  };
}

// Una figura de figuras.js, en puntos: el lugar de cada uno, en px de la figura.
export function sembrarFigura({ figura, pose, celdasPorPx, semilla = 1 }) {
  const azarDe = crearAzar(semilla);
  const [izquierda, arriba, derecha, abajo] = figura.caja;
  const ancho = Math.ceil((derecha - izquierda) * celdasPorPx);
  const alto = Math.ceil((abajo - arriba) * celdasPorPx);
  const lienzo = document.createElement('canvas');
  lienzo.width = ancho;
  lienzo.height = alto;
  const ctx = lienzo.getContext('2d', { willReadFrequently: true });
  ctx.setTransform(celdasPorPx, 0, 0, celdasPorPx, -izquierda * celdasPorPx, -arriba * celdasPorPx);
  figura.trazar(ctx, pose);
  const tonos = ctx.getImageData(0, 0, ancho, alto).data;

  const puntos = [];
  let error = new Float32Array(ancho + 2);
  let errorSiguiente = new Float32Array(ancho + 2);
  for (let fila = 0; fila < alto; fila++) {
    for (let col = 0; col < ancho; col++) {
      const x = (col + 0.5) / celdasPorPx + izquierda;
      const y = (fila + 0.5) / celdasPorPx + arriba;
      const tono = tonos[(fila * ancho + col) * 4 + 3] / 255;
      const suma = tono + error[col + 1];
      const prende = tono > 0.05 && suma > 0.5 + (azarDe() - 0.5) * 0.8;
      const resto = Math.max(-1, Math.min(1, suma - (prende ? 1 : 0)));
      error[col + 2] += (resto * 7) / 16;
      errorSiguiente[col] += (resto * 3) / 16;
      errorSiguiente[col + 1] += (resto * 5) / 16;
      errorSiguiente[col + 2] += resto / 16;
      if (prende) puntos.push({ x, y, azar: azarDe() });
    }
    [error, errorSiguiente] = [errorSiguiente, error];
    errorSiguiente.fill(0);
  }
  return puntos;
}

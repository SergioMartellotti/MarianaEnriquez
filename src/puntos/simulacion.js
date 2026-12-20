// Puntos que forman una imagen y se pueden mover. Cada uno tiene su lugar (la «casa»), un resorte
// que lo trae de vuelta y choca con los demás: al chocar se pasan la velocidad, como bolas de billar.
//
// Todo se mide en celdas: un punto ocupa una celda del lienzo. Los puntos quietos duermen y no
// cuestan nada; solo se calculan los que están en movimiento. Por eso alcanza para más de cien mil.

const RESORTE = 0.0042;
const ROCE = 0.94;
const REBOTE = 0.82; // cuánta velocidad se conserva en un choque
const VELOCIDAD_DE_CHOQUE = 0.6; // más despacio que esto, se esquivan
const CHOQUES = 7; // cuántas veces se contagia un golpe de punto en punto

const OCULTO = 0;
const DORMIDO = 1;
const DESPIERTO = 2;

export function crearSimulacion({ ancho, alto, puntos }) {
  const { n, casaX, casaY, color, azar } = puntos;
  const celdas = ancho * alto;
  const imagen = new Uint32Array(celdas); // lo que se ve
  const quietos = new Uint32Array(celdas); // solo los puntos dormidos: lo que queda al borrar uno que pasó
  const quien = new Int32Array(celdas).fill(-1); // qué punto ocupa cada celda

  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const vx = new Float32Array(n);
  const vy = new Float32Array(n);
  const celda = new Int32Array(n).fill(-1);
  const estado = new Uint8Array(n);
  const choques = new Uint8Array(n);
  const activos = new Int32Array(n);
  let cuantos = 0;
  let revelados = 0;

  // Franja de filas que cambió desde el último dibujo.
  let sucioDesde = 0;
  let sucioHasta = alto;
  const ensuciar = (c) => {
    const fila = (c / ancho) | 0;
    if (fila < sucioDesde) sucioDesde = fila;
    if (fila >= sucioHasta) sucioHasta = fila + 1;
  };

  const celdaEn = (cx, cy) => {
    const col = Math.round(cx);
    const fila = Math.round(cy);
    return col >= 0 && fila >= 0 && col < ancho && fila < alto ? fila * ancho + col : -1;
  };

  function dormir(i) {
    const c = casaY[i] * ancho + casaX[i];
    x[i] = casaX[i];
    y[i] = casaY[i];
    vx[i] = 0;
    vy[i] = 0;
    celda[i] = c;
    estado[i] = DORMIDO;
    quien[c] = i;
    quietos[c] = color[i];
    imagen[c] = color[i];
    ensuciar(c);
  }

  function despertar(i, contagio) {
    if (contagio > choques[i]) choques[i] = contagio;
    if (estado[i] !== DORMIDO) return;
    estado[i] = DESPIERTO;
    quietos[celda[i]] = 0;
    activos[cuantos++] = i;
  }

  function chocar(i, j) {
    let nx = x[j] - x[i];
    let ny = y[j] - y[i];
    const d = Math.hypot(nx, ny);
    if (d < 0.01) return;
    nx /= d;
    ny /= d;
    const encuentro = (vx[i] - vx[j]) * nx + (vy[i] - vy[j]) * ny;
    if (encuentro <= 0) return;
    const impulso = (encuentro * (1 + REBOTE)) / 2;
    vx[i] -= impulso * nx;
    vy[i] -= impulso * ny;
    despertar(j, choques[i] - 1);
    vx[j] += impulso * nx;
    vy[j] += impulso * ny;
    choques[i] -= 1;
  }

  function paso() {
    const total = cuantos; // los que se despierten ahora se mueven desde el próximo paso
    for (let a = 0; a < total; a++) {
      const i = activos[a];
      vx[i] = (vx[i] + (casaX[i] - x[i]) * RESORTE) * ROCE;
      vy[i] = (vy[i] + (casaY[i] - y[i]) * RESORTE) * ROCE;
      let nx = x[i] + vx[i];
      let ny = y[i] + vy[i];
      let c = celdaEn(nx, ny);

      if (c >= 0 && c !== celda[i] && choques[i] > 0) {
        const j = quien[c];
        if (j >= 0 && j !== i && Math.abs(vx[i]) + Math.abs(vy[i]) > VELOCIDAD_DE_CHOQUE) {
          chocar(i, j);
          nx = x[i];
          ny = y[i];
          c = celda[i];
        }
      }

      const antes = celda[i];
      if (antes >= 0) {
        imagen[antes] = quietos[antes];
        if (quien[antes] === i) quien[antes] = -1;
        ensuciar(antes);
      }
      x[i] = nx;
      y[i] = ny;
      celda[i] = c;
    }

    // Se dibujan después de borrar a todos; los que llegaron a su casa se vuelven a dormir.
    for (let a = cuantos - 1; a >= 0; a--) {
      const i = activos[a];
      const cerca = Math.abs(casaX[i] - x[i]) < 0.6 && Math.abs(casaY[i] - y[i]) < 0.6;
      if (cerca && Math.abs(vx[i]) + Math.abs(vy[i]) < 0.12) {
        choques[i] = 0;
        dormir(i);
        activos[a] = activos[--cuantos];
        continue;
      }
      const c = celda[i];
      if (c < 0) continue;
      imagen[c] = color[i];
      if (quien[c] < 0) quien[c] = i;
      ensuciar(c);
    }
  }

  // Corre los puntos que están a menos de `radio`: hacia afuera (`fuerza`) y con el envión (dx, dy).
  function empujar(px, py, radio, fuerza, dx = 0, dy = 0) {
    const x0 = Math.max(0, Math.floor(px - radio));
    const x1 = Math.min(ancho - 1, Math.ceil(px + radio));
    const y0 = Math.max(0, Math.floor(py - radio));
    const y1 = Math.min(alto - 1, Math.ceil(py + radio));
    for (let fila = y0; fila <= y1; fila++) {
      for (let col = x0; col <= x1; col++) {
        const i = quien[fila * ancho + col];
        if (i < 0) continue;
        const rx = x[i] - px;
        const ry = y[i] - py;
        const d = Math.hypot(rx, ry);
        if (d >= radio) continue;
        const cae = (1 - d / radio) ** 2;
        // Unos pocos salen disparados: cruzan lo negro y van golpeando a otros.
        const impetu = 0.5 + 0.7 * azar[i] + 2.6 * azar[i] ** 9;
        const f = (fuerza * cae * impetu) / (d || 1);
        despertar(i, CHOQUES);
        vx[i] += rx * f + dx * cae * impetu;
        vy[i] += ry * f + dy * cae * impetu;
      }
    }
  }

  // Aparecen de a filas, desparramados, y caen en su lugar. `puntos` viene ordenado por fila.
  function revelarHasta(fila) {
    while (revelados < n && casaY[revelados] <= fila) {
      const i = revelados++;
      const lejos = azar[i] * azar[i];
      x[i] = casaX[i] + (azar[(i * 7 + 3) % n] - 0.5) * 70 * lejos;
      y[i] = casaY[i] + (0.2 + azar[(i * 13 + 5) % n]) * 46 * lejos;
      vy[i] = 2 * lejos;
      estado[i] = DESPIERTO;
      activos[cuantos++] = i;
    }
    return revelados < n;
  }

  function mostrarTodo() {
    while (revelados < n) dormir(revelados++);
  }

  return {
    ancho,
    alto,
    imagen,
    paso,
    empujar,
    revelarHasta,
    mostrarTodo,
    enMovimiento: () => cuantos,
    franja() {
      const f = sucioDesde < sucioHasta ? [sucioDesde, sucioHasta] : null;
      sucioDesde = alto;
      sucioHasta = 0;
      return f;
    },
  };
}

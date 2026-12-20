// Las presencias: siluetas chicas, en px, con el borde donde se apoyan en y = 0 (lo de arriba es
// negativo, lo que cuelga es positivo) y x = 0 en el medio. Se dibujan en tonos de gris y después
// se siembran en puntos, así que acá importan la postura y la luz, no el detalle.
//
// La regla para que inquieten y no den ternura: cuerpos flacos y de más largo, cabeza chica, casi
// todo a oscuras y la luz solo en la cara y en las manos.
//
// Cada una tiene tres posturas y pasa de una a otra de golpe, sin transición:
//   quieta: no se le ve la cara · mira: te descubrió · grita: el instante antes de irse
// `caja` es [izquierda, arriba, derecha, abajo].

const luz = (t) => `rgb(255 255 255 / ${t})`;

// Cada forma tapa lo que tiene debajo. Con tono 0 queda un hueco.
function forma(ctx, tono, trazar) {
  ctx.beginPath();
  trazar(ctx);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = '#000';
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = luz(tono);
  ctx.fill();
}

function linea(ctx, tono, grosor, puntos) {
  ctx.strokeStyle = luz(tono);
  ctx.lineWidth = grosor;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  puntos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}

const ovalo = (x, y, rx, ry, giro = 0) => (c) => c.ellipse(x, y, rx, ry, giro, 0, Math.PI * 2);

// Cabeza angosta, de pelo largo, con los ojos como dos pozos. `quieta` es el pelo sobre la cara.
function cabeza(ctx, { x, y, giro = 0, pose, largoPelo = 20 }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(giro);
  forma(ctx, 0.1, (c) => {
    c.moveTo(0, -11);
    c.bezierCurveTo(9, -11, 8.6, 0, 9, largoPelo);
    c.lineTo(-9, largoPelo);
    c.bezierCurveTo(-8.6, 0, -9, -11, 0, -11);
  });
  if (pose !== 'quieta') {
    const grita = pose === 'grita';
    const menton = grita ? 14 : 9.5;
    forma(ctx, 1, (c) => {
      c.moveTo(0, -8.5);
      c.bezierCurveTo(6.4, -8.5, 6, 0, 4.6, 4);
      c.bezierCurveTo(3.8, menton - 2, 2, menton, 0, menton);
      c.bezierCurveTo(-2, menton, -3.8, menton - 2, -4.6, 4);
      c.bezierCurveTo(-6, 0, -6.4, -8.5, 0, -8.5);
    });
    for (const lado of [-1, 1]) forma(ctx, 0, ovalo(lado * 2.6, -1.2, 1.8, grita ? 2 : 2.4));
    // La boca se lleva puesta la mandíbula: de la nariz para abajo no hay cara.
    if (grita) {
      forma(ctx, 0, (c) => {
        c.moveTo(-3.4, 5); c.quadraticCurveTo(0, 2.6, 3.4, 5);
        c.lineTo(5, 16); c.lineTo(-5, 16);
      });
      linea(ctx, 0.8, 1, [[-3.4, 14], [0, 16.5], [3.2, 14.5]]);
    }
  }
  const mechas = pose === 'quieta' ? [-7.4, -5.2, -3, -0.8, 1.6, 4, 6.2, 7.8] : [-7.8, -6, 6.2, 7.9];
  mechas.forEach((m, i) => {
    linea(ctx, pose === 'quieta' ? 0.5 : 0.36, 0.9, [[m * 0.45, -10], [m * 0.95, -2], [m, largoPelo - (i % 3) * 3.4]]);
  });
  ctx.restore();
}

// Una mano colgada: dedos de más largo, en abanico.
function dedos(ctx, x, y, largo, tono = 0.9) {
  for (let d = 0; d < 4; d++) {
    const abre = (d - 1.5) * 1.9;
    linea(ctx, tono, 1, [[x, y], [x + abre, y + largo * 0.45], [x + abre * 0.9, y + largo * [0.8, 1, 0.95, 0.75][d]]]);
  }
}

// Sentada en el borde con las piernas colgando. Le falta un brazo.
function sentada(ctx, pose) {
  linea(ctx, 0.62, 2.4, [[-4, 0], [-6, 22], [-4.4, 43], [-3.4, 51]]);
  linea(ctx, 0.62, 2.4, [[4, 0], [4.6, 24], [1.6, 44], [2.4, 53]]);
  forma(ctx, 0.2, (c) => {
    c.moveTo(-7, -45); c.lineTo(7, -45);
    c.lineTo(6, -24); c.lineTo(10, 3); c.lineTo(-10, 3); c.lineTo(-6, -24);
  });
  linea(ctx, 0.5, 1, [[0, -43], [0.8, -32], [-0.4, -20], [0.4, -8]]);
  linea(ctx, 0.7, 2, [[7, -43], [14, -20], [13, 4]]);
  dedos(ctx, 13, 4, 14);
  if (pose === 'quieta') cabeza(ctx, { x: 2, y: -49, giro: 0.12, pose, largoPelo: 27 });
  if (pose === 'mira') cabeza(ctx, { x: -7, y: -52, giro: -0.95, pose, largoPelo: 17 });
  if (pose === 'grita') cabeza(ctx, { x: 0, y: -57, giro: 0.1, pose, largoPelo: 24 });
}

// Alguien detrás del borde: primero se ven solo los dedos.
function asomada(ctx, pose) {
  if (pose !== 'quieta') {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -60, 120, 60);
    ctx.clip();
    ctx.translate(0, pose === 'grita' ? -20 : -5);
    ctx.scale(1.35, 1.35);
    cabeza(ctx, { x: 0, y: 0, giro: pose === 'grita' ? -0.1 : 0.16, pose, largoPelo: 24 });
    ctx.restore();
  }
  const baja = pose === 'grita' ? 5 : 0;
  for (const lado of [-1, 1]) {
    for (let d = 0; d < 4; d++) {
      const x = lado * (21 + d * 5.4);
      const largo = [15, 21, 19, 12][d] + baja;
      linea(ctx, 0.95, 2.1, [[x - lado * 3, -1], [x, -8 + d * 0.8], [x + lado * 1.4, 4], [x + lado * 0.6, largo]]);
      linea(ctx, 0.95, 1, [[x + lado * 0.6, largo], [x + lado * 0.2, largo + 4]]);
    }
  }
}

// Un perro en los huesos, de costado, con la cabeza colgando. Cuando mira, la cara es hueso.
function perro(ctx, pose) {
  const alza = { quieta: 0, mira: -8, grita: -12 }[pose];
  linea(ctx, 0.5, 1.2, [[28, -38], [34, -28], [32, -14], [36, -8]]);
  linea(ctx, 0.3, 1.8, [[-7, -30], [-11, -14], [-8, 0], [-12, 0]]);
  linea(ctx, 0.3, 1.8, [[24, -32], [18, -18], [26, -9], [23, 0], [19, 0]]);
  forma(ctx, 0.07, (c) => {
    c.moveTo(-16, -38);
    c.bezierCurveTo(-11, -51, 2, -47, 12, -46);
    c.bezierCurveTo(22, -48, 31, -43, 29, -32);
    c.bezierCurveTo(26, -24, 18, -34, 11, -35);
    c.bezierCurveTo(5, -32, 0, -23, -8, -23);
    c.bezierCurveTo(-14, -24, -18, -29, -16, -38);
  });
  linea(ctx, 0.85, 1.2, [[-16, -40], [-10, -47], [-3, -47.5], [4, -46], [13, -46], [22, -47], [29, -41], [29, -32]]);
  linea(ctx, 0.5, 1, [[-10, -23], [-2, -25], [6, -33], [12, -35.5], [20, -33]]);
  for (let i = 0; i < 5; i++) linea(ctx, 0.7, 1, [[-8 + i * 4, -44], [-5.4 + i * 4, -36], [-8 + i * 3.6, -26 - i * 1.8]]);
  linea(ctx, 0.8, 1.8, [[-13, -32], [-17, -15], [-14, 0], [-19, 0]]);
  linea(ctx, 0.8, 1.8, [[28, -36], [23, -18], [32, -10], [29, 0], [24, 0]]);
  ctx.save();
  ctx.translate(-22, -27 + alza);
  ctx.rotate(pose === 'mira' ? 0.28 : 0.06);
  const piel = pose === 'quieta' ? 0.12 : 1;
  for (const lado of [-1, 1]) {
    forma(ctx, pose === 'quieta' ? 0.3 : 0.75, (c) => { c.moveTo(lado * 2, -8); c.lineTo(lado * 9, -19); c.lineTo(lado * 7.6, -4); });
  }
  forma(ctx, piel, (c) => {
    c.moveTo(0, -9);
    c.bezierCurveTo(8, -9, 8.4, -3, 6.4, 1);
    c.bezierCurveTo(4.4, 4, 3.6, 8, 3.2, 15);
    c.lineTo(-3.2, 15);
    c.bezierCurveTo(-3.6, 8, -4.4, 4, -6.4, 1);
    c.bezierCurveTo(-8.4, -3, -8, -9, 0, -9);
  });
  if (pose === 'quieta') {
    for (const lado of [-1, 1]) linea(ctx, 0.6, 1, [[lado * 7.6, -4], [lado * 4.4, 4], [lado * 3.2, 15]]);
  } else {
    for (const lado of [-1, 1]) forma(ctx, 0, ovalo(lado * 3.7, -1.8, 2.3, 2, lado * -0.5));
    forma(ctx, 0, ovalo(0, 13.6, 1.8, 1.4));
  }
  if (pose === 'grita') {
    linea(ctx, 1, 1, [[-2.8, 15], [-2.8, 19]]);
    linea(ctx, 1, 1, [[2.8, 15], [2.8, 19]]);
    linea(ctx, 0.9, 1.4, [[-4, 10], [-3.4, 25], [0, 27], [3.4, 25], [4, 10]]);
  }
  ctx.restore();
}

// En cuatro patas, pero boca arriba: el cuerpo hecho un arco y la cabeza colgando al revés.
function arqueada(ctx, pose) {
  const tira = pose === 'quieta' ? 0 : pose === 'mira' ? -2 : -5;
  linea(ctx, 0.4, 2, [[16, -27], [27, -41], [25, -14], [28, 0], [33, 0]]);
  linea(ctx, 0.4, 2, [[-11, -28], [-19, -13], [-15, 0]]);
  forma(ctx, 0.22, (c) => {
    c.moveTo(-15, -27);
    c.bezierCurveTo(-9, -42, 8, -44, 18, -30);
    c.lineTo(17, -24);
    c.bezierCurveTo(8, -33, -6, -32, -12, -22);
  });
  linea(ctx, 0.55, 1, [[-15, -28], [-9, -36], [0, -39.6], [9, -38], [18, -30]]);
  for (let i = 0; i < 4; i++) linea(ctx, 0.6, 0.9, [[-9 + i * 4, -36 - Math.sin(i) * 1.6], [-7.6 + i * 3.8, -30]]);
  linea(ctx, 0.75, 2.1, [[17, -27], [33, -44 + tira], [36, -16], [39, 0], [44, 0]]);
  linea(ctx, 0.75, 2.1, [[-14, -27], [-31, -33 + tira], [-34, -12], [-36, -1]]);
  for (const d of [-8, -4.6, -1, 2.6]) linea(ctx, 0.9, 1, [[-36, -1], [-36 + d * 0.6, -2.4], [-36 + d, 5 + (d % 2)]]);
  cabeza(ctx, {
    x: -19, y: -17 + (pose === 'grita' ? -2 : 0),
    giro: Math.PI + { quieta: 0.1, mira: -0.5, grita: -0.2 }[pose],
    pose: pose === 'quieta' ? 'quieta' : pose,
    largoPelo: 9,
  });
  for (const m of [-8, -5, -2, 1, 4]) linea(ctx, 0.4, 0.9, [[-19 + m * 0.6, -9], [-18 + m, 2], [-18 + m * 1.1, 9 + (m % 3) * 2]]);
}

// Parado, altísimo, con los brazos hasta las rodillas. De espaldas hasta que se da vuelta.
function unParado(ctx, { x = 0, k = 1, pose, giro }) {
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(k, k);
  linea(ctx, 0.4, 2.4, [[-2.6, -36], [-3.6, -18], [-3, 0]]);
  linea(ctx, 0.4, 2.4, [[2.6, -36], [3.4, -18], [3.4, 0]]);
  forma(ctx, 0.2, (c) => {
    c.moveTo(-3, -67); c.lineTo(3, -67);
    c.bezierCurveTo(8, -66, 8, -60, 7, -52);
    c.lineTo(5.4, -26); c.lineTo(-5.4, -26); c.lineTo(-7, -52);
    c.bezierCurveTo(-8, -60, -8, -66, -3, -67);
  });
  for (const lado of [-1, 1]) {
    linea(ctx, 0.5, 1.8, [[lado * 7, -63], [lado * 10, -44], [lado * 9, -25]]);
    dedos(ctx, lado * 9, -25, 12, 0.85);
  }
  ctx.restore();
  return { x: x + (pose === 'mira' ? giro * 5 * k : 0), y: -72 * k, giro: pose === 'mira' ? giro : giro * 0.15 };
}

function parado(ctx, pose) {
  const lugar = unParado(ctx, { pose, giro: 0.62 });
  cabeza(ctx, { ...lugar, pose, largoPelo: 15 });
}

// Tres parados, en fila, que se dan vuelta a la vez.
function tres(ctx, pose) {
  for (const [x, k, giro] of [[-27, 0.84, 0.5], [2, 1, 0.66], [28, 0.72, 0.4]]) {
    const lugar = unParado(ctx, { x, k, giro, pose });
    ctx.save();
    ctx.translate(lugar.x, lugar.y);
    ctx.rotate(lugar.giro);
    ctx.scale(k, k);
    cabeza(ctx, { x: 0, y: 0, pose, largoPelo: 15 });
    ctx.restore();
  }
}

export const figuras = {
  sentada: { trazar: sentada, caja: [-30, -72, 22, 56] },
  asomada: { trazar: asomada, caja: [-44, -38, 44, 32] },
  perro: { trazar: perro, caja: [-35, -60, 39, 2] },
  arqueada: { trazar: arqueada, caja: [-46, -52, 47, 18] },
  parado: { trazar: parado, caja: [-20, -86, 22, 2] },
  tres: { trazar: tres, caja: [-42, -86, 44, 2] },
};

export const POSTURAS = ['quieta', 'mira', 'grita'];

// Con qué se dibuja lo que después imprime una plancha. `t` es cuántos puntos lleva, de 0 a 1.
export const luz = (t) => `rgb(255 255 255 / ${t})`;
export const rojo = (t) => `rgb(255 0 0 / ${t})`;
export const aire = (t) => `rgb(0 255 0 / ${t})`;
export const NEGRO = luz(0.06); // tapa lo que hay detrás, pero no lleva puntos

// Cada forma y cada línea tapan lo que tienen debajo.
function pintar(ctx, tinta, metodo) {
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = ctx.strokeStyle = '#000';
  ctx[metodo]();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = ctx.strokeStyle = tinta;
  ctx[metodo]();
}

export function forma(ctx, tinta, trazar) {
  ctx.beginPath();
  trazar(ctx);
  pintar(ctx, tinta, 'fill');
}

export function linea(ctx, tinta, grosor, puntos) {
  ctx.lineWidth = grosor;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  puntos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  pintar(ctx, tinta, 'stroke');
}

export const ovalo = (x, y, rx, ry, giro = 0) => (c) => c.ellipse(x, y, rx, ry, giro, 0, Math.PI * 2);

// Un tubo de grosor desparejo a lo largo de un eje: cada punto es [x, y, radio]. Sirve para lo que
// no tiene bordes rectos, como una vela gastada.
export const tubo = (eje, { engorda = 0 } = {}) => (c) => {
  for (let i = 0; i < eje.length - 1; i++) {
    const [ax, ay, ar] = eje[i];
    const [bx, by, br] = eje[i + 1];
    const pasos = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay)));
    for (let p = 0; p <= pasos; p++) {
      const t = p / pasos;
      const r = Math.max(0.2, mezclar(ar, br, suave(t)) + engorda);
      const x = mezclar(ax, bx, t);
      const y = mezclar(ay, by, t);
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, Math.PI * 2);
    }
  }
};

export const limitar = (v, desde = 0, hasta = 1) => Math.min(hasta, Math.max(desde, v));
export const mezclar = (a, b, t) => a + (b - a) * t;
export const suave = (t) => t * t * (3 - 2 * t);
export const entre = (a, b) => a + Math.random() * (b - a);

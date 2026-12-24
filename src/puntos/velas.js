import { crearPlancha } from './plancha.js';
import { crearTiempo } from './tiempo.js';
import { NEGRO, aire, entre, forma, limitar, linea, luz, ovalo, rojo, suave, tubo } from './trazos.js';

// Velas rojas, bajas y chorreadas, como las de los altares al costado de la ruta. La cera cuelga un
// poco del borde. Las llamas se acuestan para el lado contrario al puntero; si las tocan se apagan,
// con un hilo de humo, y más tarde se vuelven a prender solas.

const CUADRO = 95; // ms: la llama cambia a saltos
const LLEGADA = 2600;
const APAGADA = [6000, 12000];
const HUMO = 2100;
const PRENDE = 420;

// De la más alta a la más gastada. `grosor`: de arriba hacia abajo. `chorros`: [lugar, desde, hasta],
// con el borde en 0: los que pasan de ahí cuelgan.
const VELAS = [
  { x: 0, alto: 34, grosor: [4.4, 5.2, 4.8, 5.4, 5.1, 6.2, 8], chorros: [[-4.8, -31, -12], [-2, -20, 9], [4.4, -32, -18], [5.6, -15, 3]] },
  { x: 14.5, alto: 15, grosor: [4.6, 5.4, 5, 7.4], chorros: [[-3, -10, 4], [4, -14, 11]] },
  { x: -14, alto: 23, grosor: [4.2, 5, 4.6, 5.2, 7.6], chorros: [[-4.4, -21, 7], [1, -16, -6], [4, -20, -9]] },
];

function llama(ctx, x, y, { fuerza, inclina, tiembla }) {
  const alto = (13 + tiembla * 3.4) * fuerza;
  const ancho = 3.5 * Math.sqrt(fuerza);
  const px = x + inclina * alto * 0.9 + tiembla * 0.8;
  const py = y - alto * (1 - Math.abs(inclina) * 0.35);
  forma(ctx, luz(1), (c) => {
    c.moveTo(x, y + 1);
    c.bezierCurveTo(x - ancho * 1.5, y - 2, x - ancho * 0.7 + inclina * 4, y - alto * 0.55, px, py);
    c.bezierCurveTo(x + ancho * 0.9 + inclina * 5, y - alto * 0.5, x + ancho * 1.5, y - 2, x, y + 1);
  });
  forma(ctx, rojo(0.9), ovalo(x + inclina, y - 1.4, 1.1, 1.8 * fuerza));
}

function resplandor(ctx, x, y, fuerza) {
  const radio = 34 * fuerza;
  const g = ctx.createRadialGradient(x, y - 6, 2, x, y - 6, radio);
  g.addColorStop(0, aire(0.3 * fuerza));
  g.addColorStop(0.4, aire(0.1 * fuerza));
  g.addColorStop(1, aire(0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y - 6, radio, 0, Math.PI * 2);
  ctx.fill();
}

// Un hilo que sube, se ondula más cuanto más alto y se corta de abajo.
function humo(ctx, x, y, t) {
  const cabeza = 62 * suave(limitar(t * 1.5));
  const cola = 62 * limitar(t * 1.6 - 0.6);
  ctx.lineCap = 'round';
  for (let h = cola; h < cabeza; h += 2) {
    const onda = (a) => Math.sin(a * 0.13 - t * 9) * a * 0.085;
    ctx.strokeStyle = aire(limitar((1 - h / 66) * (1.1 - t * 0.6)) * 0.85);
    ctx.lineWidth = 1.3 + h * 0.035;
    ctx.beginPath();
    ctx.moveTo(x + onda(h), y - h);
    ctx.lineTo(x + onda(h + 2), y - h - 2);
    ctx.stroke();
  }
}

function cera(ctx, { x, alto, grosor, chorros }, prendida) {
  const eje = grosor.map((r, i) => [x + Math.sin(i * 2.1 + x) * 0.5, -alto + 4 + ((alto - 4) * i) / (grosor.length - 1), r]);
  const cuerpo = ctx.createLinearGradient(x - 6, 0, x + 6, 0);
  cuerpo.addColorStop(0, rojo(0.85));
  cuerpo.addColorStop(0.35, rojo(0.5));
  cuerpo.addColorStop(1, rojo(0.14));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - 40, -alto - 10, 80, alto + 11.5); // la base apoya en el borde
  ctx.clip();
  forma(ctx, NEGRO, tubo(eje, { engorda: 1.2 }));
  forma(ctx, cuerpo, tubo(eje));
  ctx.restore();
  for (const [dx, desde, hasta] of chorros) {
    const chorro = [[x + dx, desde, 1], [x + dx + 0.3, (desde + hasta) / 2, 1.2], [x + dx, hasta, 2]];
    forma(ctx, NEGRO, tubo(chorro, { engorda: 1.1 }));
    forma(ctx, rojo(0.72), tubo(chorro));
    linea(ctx, rojo(1), 0.9, [[x + dx - 0.7, desde], [x + dx - 0.9, hasta]]);
  }
  // Arriba, el hueco de cera derretida; con la llama prendida brilla.
  forma(ctx, rojo(prendida ? 1 : 0.6), ovalo(x, -alto + 1.4, grosor[0] + 0.3, 2));
  forma(ctx, rojo(prendida ? 0.6 : 0.2), ovalo(x, -alto + 1.2, grosor[0] - 1.6, 1));
}

export function dibujarVelas(ctx, cada) {
  for (const { vela, fuerza, tiembla } of cada) if (fuerza > 0) resplandor(ctx, vela.x, -vela.alto, fuerza * (0.9 + tiembla * 0.1));
  for (const { vela, humea } of cada) if (humea > 0 && humea < 1) humo(ctx, vela.x, -vela.alto - 5, humea);
  for (const { vela, fuerza } of cada) cera(ctx, vela, fuerza > 0);
  for (const { vela, fuerza, tiembla, inclina, humea } of cada) {
    const pabilo = [vela.x + 0.4, -vela.alto - 3.6];
    linea(ctx, luz(0.3), 1.2, [[vela.x, -vela.alto + 1], pabilo]);
    if (fuerza > 0) llama(ctx, pabilo[0], pabilo[1] + 1, { fuerza, inclina, tiembla });
    else if (humea < 1) forma(ctx, rojo(1), ovalo(...pabilo, 1.5, 1.5)); // la brasa
  }
}

export function velas({ el, x, cuantas = 3, quieto }) {
  const tiempo = crearTiempo();
  const plancha = crearPlancha({ caja: [-50, -108, 50, 16], semilla: 31 + Math.round(x) });
  el.append(plancha.lienzo);
  const hacia = x > 50 ? -1 : 1;
  const todas = VELAS.slice(0, cuantas).map((vela) => ({
    vela: { ...vela, x: vela.x * hacia },
    prendida: true,
    desde: -Infinity, // cuándo se prendió o se apagó por última vez
  }));
  let llegada = 0; // cuándo aparecieron; en 0, todavía no
  let listas = false;
  let viento = 0;
  let encima = false;

  const imprimir = (ahora, avance = 1) => {
    const cada = todas.map(({ vela, prendida, desde }) => ({
      vela,
      fuerza: prendida ? limitar((ahora - desde) / PRENDE, 0.2) : 0,
      humea: prendida ? 1 : quieto ? 1 : (ahora - desde) / HUMO,
      tiembla: quieto ? 0 : entre(-1, 1),
      inclina: limitar(viento + (quieto ? 0 : entre(-0.09, 0.09)), -0.85, 0.85),
    }));
    plancha.imprimir((ctx) => dibujarVelas(ctx, cada), avance);
  };

  const animar = (ahora) => {
    const avance = limitar((ahora - llegada) / LLEGADA);
    listas = avance === 1;
    imprimir(ahora, avance);
  };

  const seguir = () => {
    if (llegada) tiempo.latir(CUADRO, animar);
  };

  const prender = (una) => {
    if (encima) {
      tiempo.luego(1500, () => prender(una));
      return;
    }
    una.prendida = true;
    una.desde = performance.now();
    if (quieto) imprimir(Infinity);
  };

  const apagar = (una) => {
    if (!una.prendida) return;
    una.prendida = false;
    una.desde = performance.now();
    if (quieto) imprimir(una.desde);
    tiempo.luego(entre(...APAGADA), () => prender(una));
  };

  const { escala } = plancha;
  return {
    caja: [-26 * escala, -(VELAS[0].alto + 20) * escala, 26 * escala, 4],
    // La primera vez que su lugar está bien a la vista.
    entrar() {
      if (quieto) {
        listas = true;
        imprimir(Infinity);
        return;
      }
      llegada = performance.now();
      seguir();
    },
    seguir,
    parar: tiempo.parar,
    mirar({ x: px, lejos }) {
      encima = lejos === 0;
      const cerca = limitar(1 - lejos / 130);
      viento = quieto ? 0 : cerca * 0.75 * (px > 0 ? -1 : 1);
    },
    tocar({ x: px }) {
      if (!listas) return;
      [...todas]
        .sort((a, b) => Math.abs(a.vela.x * escala - px) - Math.abs(b.vela.x * escala - px))
        .forEach((una, i) => tiempo.luego(i * 130, () => apagar(una)));
    },
    cortar() {
      tiempo.cortar();
      plancha.lienzo.remove();
    },
  };
}

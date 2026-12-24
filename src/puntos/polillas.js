import { crearPlancha } from './plancha.js';
import { crearTiempo } from './tiempo.js';
import { NEGRO, entre, forma, limitar, linea, luz, ovalo } from './trazos.js';

// Polillas grandes y negras, de las que entran a las casas en verano, vistas desde arriba. Se quedan
// con las alas abiertas sobre el borde. Si el puntero anda cerca, tiemblan; si las tocan, se van a
// los tumbos hasta salir por un costado, y un rato después vuelven al mismo lugar. Cuando se corta
// la luz, van hacia la linterna.

const CUADRO = 48; // ms por golpe de ala
const LLEGADA = 2600;
const AUSENCIA = [11000, 19000];
const RAPIDEZ = 300; // px/s
const RADIO = 45;
const ESCALA = 1.3;
const ASOMA = 90; // px por encima y por debajo de la pantalla en los que ya vuela: nunca se la ve arrancar
const ALETEO = [1, 0.68, 0.24, 0.5];

// Un ala de cada lado, echada hacia atrás como la pone una polilla: el cuerpo entero es un triángulo.
function ala(ctx) {
  forma(ctx, luz(0.12), (c) => {
    c.moveTo(1, 2);
    c.lineTo(17, 10);
    c.lineTo(19, 15); c.lineTo(15.4, 16.4); c.lineTo(14.6, 20); c.lineTo(10.4, 19.6); c.lineTo(8.4, 22);
    c.bezierCurveTo(4, 20, 2, 15, 1, 10);
  });
  linea(ctx, luz(0.75), 1, [[18.6, 12], [19, 15], [15.4, 16.4], [14.6, 20], [10.4, 19.6], [8.4, 22], [4, 18]]);
  linea(ctx, luz(0.5), 1, [[14, 11], [11, 14], [8, 14], [5, 16]]);
  forma(ctx, luz(0.15), (c) => {
    c.moveTo(1, -8);
    c.bezierCurveTo(12, -12, 29, -8, 41, 3);
    c.lineTo(37.6, 5.4); c.lineTo(36, 9); c.lineTo(31, 8.8); c.lineTo(27, 12); c.lineTo(19, 10);
    c.lineTo(9, 7); c.lineTo(1, 5);
  });
  linea(ctx, luz(1), 1.2, [[2, -8], [11, -10], [21, -7.6], [31, -3], [41, 3], [37.6, 5.4], [36, 9], [31, 8.8], [27, 12], [19, 10]]);
  linea(ctx, luz(0.6), 1, [[31, -2.6], [29, 2], [25, 3], [23, 8], [17, 8]]);
  linea(ctx, NEGRO, 2, [[24, -6], [23.6, -0.6], [18, 2], [17, 7]]);
  linea(ctx, luz(0.45), 1, [[13, -9], [13.4, -3], [9, -1], [9, 4]]);
  linea(ctx, luz(0.4), 0.9, [[3, -6], [13, -5], [26, -0.4], [37, 5]]);
  // La mancha, como un ojo entrecerrado.
  forma(ctx, luz(1), ovalo(19, -3.4, 3.3, 2, 0.45));
  forma(ctx, NEGRO, ovalo(19.2, -3.2, 1.8, 1.05, 0.45));
}

export function dibujarPolilla(ctx, { abre = 1, giro = 0 }) {
  ctx.save();
  ctx.rotate(giro);
  for (const lado of [-1, 1]) {
    ctx.save();
    ctx.scale(lado * abre, 1);
    ala(ctx);
    ctx.restore();
    // Antenas de peine, cortas.
    linea(ctx, luz(0.75), 1, [[lado * 1.4, -12], [lado * 6, -14.6], [lado * 11, -14]]);
    for (const d of [4, 6.4, 8.8]) linea(ctx, luz(0.6), 0.8, [[lado * d, -13.8], [lado * (d + 1), -16.6]]);
  }
  // El cuerpo, gordo y peludo.
  forma(ctx, NEGRO, ovalo(0, 7, 4.8, 12));
  forma(ctx, luz(0.36), ovalo(0, 8, 3.7, 10.4));
  for (const y of [1.4, 5, 8.6, 12, 15]) linea(ctx, NEGRO, 1.3, [[-3.4, y], [0, y + 1], [3.4, y]]);
  forma(ctx, NEGRO, ovalo(0, -5, 5.8, 6.6));
  forma(ctx, luz(0.55), ovalo(0, -5, 4.8, 5.6));
  linea(ctx, NEGRO, 1.4, [[-2, -8], [-1.2, -4], [-2.2, -1]]);
  linea(ctx, NEGRO, 1.4, [[2, -8], [1.2, -4], [2.2, -1]]);
  forma(ctx, luz(0.9), ovalo(0, -11.4, 2.6, 1.8));
  ctx.restore();
}

const nuevaPlancha = (escala, semilla) => crearPlancha({ caja: [-RADIO, -RADIO, RADIO, RADIO], escala, semilla });

// Hace volar una polilla por encima de todo. El `plan` dice qué hace:
//   destino(tiempo)                      adónde va en cada momento
//   listo({ x, y, lejos, tiempo })       cuándo terminó; ahí se llama a `alTerminar`
//   fuera: 'espera'                      si queda fuera de la pantalla porque se desplazó la página,
//                                        se queda ahí mismo y sigue volando cuando se la vuelve a
//                                        encuadrar (`alPerderse` y `alVerse` avisan). Sin esto, sigue
//                                        su vuelo aunque no se la vea.
//
// Con `pegada`, vuela sobre la página y no sobre la pantalla: si se desplaza la página, la polilla se
// va con ella, como si anduviera por el cuarto. Ahí `x`, `y`, `destino` y `listo` van en
// coordenadas de la página (las de la pantalla más lo desplazado). Sin `pegada`, en las de la
// pantalla: así vuelan las del corte de luz mientras siguen a la linterna.
function revolotear({ plancha, x, y, giro, plan, pegada = false }) {
  const cielo = document.createElement('div');
  cielo.setAttribute('aria-hidden', 'true');
  cielo.append(plancha.lienzo);
  document.body.append(cielo);
  let origen;
  // Dónde empieza el cielo, en las mismas coordenadas que la polilla.
  const ubicar = () => {
    cielo.className = pegada ? 'cielo cielo-pagina' : 'cielo';
    const caja = cielo.getBoundingClientRect();
    origen = pegada ? enPagina({ x: caja.left, y: caja.top }) : { x: caja.left, y: caja.top };
  };
  const mostrar = () => {
    plancha.lienzo.style.transform = `translate3d(${Math.round(x - origen.x)}px, ${Math.round(y - origen.y)}px, 0)`;
  };
  const aLaVista = () => {
    const alto = pegada ? y - window.scrollY : y;
    return alto > -ASOMA && alto < window.innerHeight + ASOMA;
  };
  ubicar();

  let rumbo = giro - Math.PI / 2;
  let antes = performance.now();
  let cuadro = 0; // en 0, está esperando
  let golpe = -1;
  let tiempo = 0; // segundos de vuelo, sin contar las esperas
  let inicio = 0; // en qué momento del vuelo empezó el plan
  const [a, b, c] = [entre(0, 6), entre(0, 6), entre(0, 6)];

  const terminar = () => {
    cancelAnimationFrame(cuadro);
    window.removeEventListener('scroll', alEncuadrar);
    window.removeEventListener('resize', alEncuadrar);
    cielo.remove();
  };
  const avanzar = (ahora) => {
    const dt = limitar((ahora - antes) / 1000, 0, 0.05);
    antes = ahora;
    tiempo += dt;
    const meta = plan.destino(tiempo - inicio);
    const lejos = Math.hypot(meta.x - x, meta.y - y);
    const desvio = Math.atan2(meta.y - y, meta.x - x) - rumbo;
    // Dobla hacia donde va, pero nunca derecho.
    rumbo += Math.atan2(Math.sin(desvio), Math.cos(desvio)) * limitar(dt * 4.4);
    rumbo += (Math.sin(tiempo * 8.3 + a) + Math.sin(tiempo * 13.1 + b)) * dt * 5.2;
    const rapidez = RAPIDEZ * (0.8 + 0.4 * Math.sin(tiempo * 6 + c)) * limitar(lejos / 70, 0.35);
    x += Math.cos(rumbo) * rapidez * dt;
    y += Math.sin(rumbo) * rapidez * dt;
    if (plan.listo({ x, y, lejos, tiempo: tiempo - inicio })) {
      terminar();
      plan.alTerminar?.();
      return;
    }
    const este = Math.floor((tiempo * 1000) / CUADRO);
    if (este !== golpe) {
      golpe = este;
      plancha.imprimir((ctx) => dibujarPolilla(ctx, { abre: ALETEO[este % ALETEO.length], giro: rumbo + Math.PI / 2 }));
    }
    mostrar();
    if (plan.fuera === 'espera' && !aLaVista()) {
      cuadro = 0;
      plan.alPerderse?.();
      return;
    }
    cuadro = requestAnimationFrame(avanzar);
  };
  // El aviso de desplazamiento llega antes de dibujar el cuadro: cuando se la ve, ya está volando.
  function alEncuadrar() {
    if (cuadro || !aLaVista()) return;
    plan.alVerse?.();
    antes = performance.now();
    cuadro = requestAnimationFrame(avanzar);
  }
  window.addEventListener('scroll', alEncuadrar, { passive: true });
  window.addEventListener('resize', alEncuadrar);
  avanzar(antes);
  return {
    cortar: terminar,
    // Deja la pantalla y sigue volando sobre la página, desde donde está y con otro plan.
    pegar(nuevo) {
      pegada = true;
      plan = nuevo;
      inicio = tiempo;
      ({ x, y } = enPagina({ x, y }));
      ubicar();
      mostrar();
    },
  };
}

// De la pantalla a la página: lo que ya se desplazó.
function enPagina({ x, y }) {
  return { x: x + window.scrollX, y: y + window.scrollY };
}

// Un lugar justo afuera de la pantalla, a un costado.
const afuera = () => ({
  x: Math.random() < 0.5 ? -50 : window.innerWidth + 50,
  y: entre(0, window.innerHeight * 0.6),
});

// Irse volando por la página, hacia `meta`: termina al salir por un costado (o por arriba de todo).
const planDeFuga = (meta, avisos) => ({
  fuera: 'espera',
  destino: () => meta,
  listo: ({ x, y, tiempo }) => x < -60 || x > window.innerWidth + 60 || y < -60 || tiempo > 30,
  ...avisos,
});

const POSADAS = [
  { dx: 0, dy: 3, giro: 0.28, k: 1 },
  { dx: 74, dy: 38, giro: -0.62, k: 0.66 },
  { dx: -62, dy: 50, giro: 1.15, k: 0.5 },
];

export function polillas({ el, x, cuantas = 1, chico = false, quieto }) {
  const tiempo = crearTiempo();
  const hacia = x > 50 ? -1 : 1;
  const todas = POSADAS.slice(0, chico ? 1 : cuantas).map((p, i) => ({
    ...p,
    k: chico ? p.k * 0.85 : p.k,
    dx: p.dx * hacia,
    giro: p.giro * hacia,
    plancha: nuevaPlancha(ESCALA * p.k, 21 + i + Math.round(x)),
    estado: 'ausente', // ausente → llega → posada → huye → ausente → vuelve → posada
    desde: 0,
    impresa: '',
    vuelo: null,
    olvidar: null, // cancela la vuelta que tiene pendiente
  }));
  let aparecieron = false;
  let vivas = true;
  let cerca = false;

  const acomodar = (p) => {
    p.plancha.lienzo.style.transform = `translate(${p.dx}px, ${p.dy}px)`;
    el.append(p.plancha.lienzo);
  };
  const posar = (p, abre, avance) => {
    const clave = `${abre}/${avance}`;
    if (clave === p.impresa) return;
    p.impresa = clave;
    p.plancha.imprimir((ctx) => dibujarPolilla(ctx, { abre, giro: p.giro }), avance);
  };
  const lugar = (p) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + p.dx, y: r.top + p.dy };
  };
  const seVeSuLugar = (p) => {
    const { y } = lugar(p);
    return y > -40 && y < window.innerHeight + 40;
  };
  const quedarse = (p) => {
    p.estado = 'posada';
    p.vuelo = null;
    p.desde = performance.now() + entre(2500, 7000);
    p.impresa = '';
    acomodar(p);
    posar(p, 1, 1);
  };

  const animar = (ahora) => {
    for (const p of todas) {
      if (p.estado === 'llega') {
        const avance = limitar((ahora - p.desde) / LLEGADA);
        if (avance === 1) quedarse(p);
        else posar(p, 1, avance);
      } else if (p.estado === 'posada') {
        const t = ahora - p.desde;
        if (cerca) posar(p, 0.78 + 0.22 * Math.random(), 1);
        else if (t > 0 && t < 900) posar(p, 1 - 0.3 * Math.sin((t / 900) * Math.PI), 1);
        else posar(p, 1, 1);
        if (t > 900) p.desde = ahora + entre(4000, 10000);
      }
    }
  };

  const seguir = () => {
    if (aparecieron && !quieto) tiempo.latir(60, animar);
  };

  const volver = (p) => {
    p.vuelo?.cortar();
    // Si nadie mira su lugar, cuando lo vuelvan a mirar ya está ahí.
    if (quieto || !seVeSuLugar(p)) {
      quedarse(p);
      return;
    }
    p.estado = 'vuelve';
    p.vuelo = revolotear({
      plancha: p.plancha,
      ...enPagina(afuera()),
      giro: 0,
      pegada: true,
      plan: {
        destino: () => enPagina(lugar(p)),
        listo: ({ lejos, tiempo: t }) => lejos < 9 || t > 14,
        alTerminar: () => quedarse(p),
      },
    });
  };
  const citar = (p) => {
    if (vivas) p.olvidar = tiempo.luego(entre(...AUSENCIA), () => volver(p));
  };

  const irse = (p, sentido) => {
    if (p.estado !== 'posada') return;
    if (quieto) {
      p.estado = 'ausente';
      p.plancha.borrar();
      citar(p);
      return;
    }
    p.estado = 'huye';
    const desde = enPagina(lugar(p));
    p.vuelo = revolotear({
      plancha: p.plancha,
      ...desde,
      giro: p.giro,
      pegada: true,
      // La vuelta se cuenta desde que se la deja de ver: porque se fue o porque quedó fuera de cuadro.
      plan: planDeFuga({ x: desde.x + sentido * 3000, y: desde.y - 1500 }, {
        alPerderse: () => citar(p),
        alVerse: () => p.olvidar?.(),
        alTerminar: () => {
          p.estado = 'ausente';
          citar(p);
        },
      }),
    });
  };

  const alcance = todas.map((p) => ({ x: p.dx, y: p.dy, r: 46 * p.k }));
  return {
    caja: [
      Math.min(...alcance.map((p) => p.x - p.r)),
      Math.min(...alcance.map((p) => p.y - p.r * 0.5)),
      Math.max(...alcance.map((p) => p.x + p.r)),
      Math.max(...alcance.map((p) => p.y + p.r * 0.5)),
    ],
    // La primera vez que su lugar está bien a la vista.
    entrar() {
      aparecieron = true;
      for (const p of todas) {
        if (quieto) {
          quedarse(p);
          continue;
        }
        acomodar(p);
        p.estado = 'llega';
        p.desde = performance.now();
      }
      seguir();
    },
    seguir,
    parar: tiempo.parar,
    mirar({ lejos }) {
      cerca = lejos < 110;
    },
    tocar({ x: px }) {
      todas.forEach((p, i) => tiempo.luego(i * entre(90, 220), () => irse(p, px > p.dx ? -1 : 1)));
    },
    cortar() {
      vivas = false;
      tiempo.cortar();
      for (const p of todas) {
        p.vuelo?.cortar();
        p.plancha.lienzo.remove();
      }
    },
  };
}

// Las que van a la linterna del corte de luz. `mover` les dice dónde está; `soltar`, que se fue.
// Mientras la siguen vuelan sobre la pantalla, como la linterna; cuando vuelve la luz, se van por
// la página, como las demás.
export function atraerPolillas({ x, y }) {
  const tiempo = crearTiempo();
  const linterna = { x, y };
  const vuelos = [];
  [1, 0.74, 0.56].forEach((k, i) => {
    tiempo.luego(700 + i * 1300, () => {
      const desde = afuera();
      const fase = entre(0, 6);
      const radio = 34 + i * 26;
      vuelos.push(
        revolotear({
          plancha: nuevaPlancha(ESCALA * k, 60 + i),
          ...desde,
          giro: desde.x < 0 ? Math.PI / 2 : -Math.PI / 2,
          plan: {
            destino: (t) => ({
              x: linterna.x + Math.cos(t * 2.1 + fase) * radio,
              y: linterna.y + Math.sin(t * 2.7 + fase) * radio,
            }),
            listo: () => false,
          },
        }),
      );
    });
  });
  return {
    mover(nx, ny) {
      linterna.x = nx;
      linterna.y = ny;
    },
    soltar() {
      tiempo.cortar();
      for (const vuelo of vuelos) {
        const salida = afuera();
        vuelo.pegar(planDeFuga(enPagina({ x: salida.x * 3, y: salida.y - 300 })));
      }
      // Las que queden esperando fuera de cuadro no pasan a otra página.
      window.addEventListener('hashchange', () => vuelos.forEach((vuelo) => vuelo.cortar()), { once: true });
    },
  };
}

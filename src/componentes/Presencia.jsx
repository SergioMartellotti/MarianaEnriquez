import { useEffect, useRef } from 'react';
import { POSTURAS, figuras } from '../puntos/figuras.js';
import { sembrarFigura } from '../puntos/muestreo.js';

// Una presencia: una silueta chica, de puntos, posada en el borde de arriba de un contenedor (que
// tiene que tener `position: relative` y no cortar lo que sobresale).
//
// No llega: de a poco se nota que estaba ahí, sin mostrar la cara. Cuando el puntero anda cerca (o
// cada tanto, sola) de golpe ya está mirando. Si la tocan, grita un instante y se hace ceniza. No
// dice de dónde viene. Vuelve recién cuando el lugar salió de pantalla y pasó un tiempo.
//
// Es un adorno: no se lee con lector de pantalla, no recibe foco y no tapa enlaces.

const AIRE = 48; // px alrededor de la figura, para que los puntos tengan adónde irse
const LADO_PUNTO = 1.2;
const LLEGADA = 3200;
const GRITO = 170;
const HUIDA = 1500;
const AUSENCIA = 20000;
const CERCANIA = 190; // px desde donde nota el puntero
const TONER = [13, 12, 11];

const entre = (a, b) => a + Math.random() * (b - a);

const enRgb = (color) => color.match(/[\d.]+/g).slice(0, 3).map(Number);

// `x` es el lugar sobre el borde, en %. `sobreClaro`: lo que cuelga por debajo del borde va en
// tóner, para que se vea sobre una tapa clara.
export default function Presencia({ tipo, x = 50, escala = 1.15, sobreClaro = false, demora = 900 }) {
  const raiz = useRef(null);
  const lienzo = useRef(null);
  const zona = useRef(null);

  useEffect(() => {
    const el = raiz.current;
    const canvas = lienzo.current;
    const area = zona.current;
    const figura = figuras[tipo];
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const lado = Math.max(1, Math.round(LADO_PUNTO * dpr)) / dpr;

    const [x0, y0, x1, y1] = figura.caja.map((v) => v * escala);
    const izquierda = x0 - AIRE;
    const arriba = y0 - AIRE;
    const ancho = Math.ceil((x1 - x0 + AIRE * 2) / lado);
    const alto = Math.ceil((y1 - y0 + AIRE * 2) / lado);
    canvas.width = ancho;
    canvas.height = alto;
    Object.assign(canvas.style, {
      left: `${izquierda}px`,
      top: `${arriba}px`,
      width: `${ancho * lado}px`,
      height: `${alto * lado}px`,
    });
    Object.assign(area.style, {
      left: `${izquierda + AIRE - 4}px`,
      top: `${y0 - 4}px`,
      width: `${x1 - x0 + 8}px`,
      height: `${-y0 + 4}px`,
    });

    const color = enRgb(getComputedStyle(el).color);
    const colorAbajo = sobreClaro ? TONER : color;
    const semilla = tipo.length * 31 + Math.round(x);
    const posturas = Object.fromEntries(
      POSTURAS.map((pose) => [
        pose,
        sembrarFigura({ figura, pose, celdasPorPx: escala / lado, semilla }).map((p) => ({
          x: p.x * escala - izquierda,
          y: p.y * escala - arriba,
          azar: p.azar,
          color: p.y > 0 ? colorAbajo : color,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
        })),
      ]),
    );
    const datos = ctx.createImageData(ancho, alto);

    let estado = 'ausente'; // ausente → llega → posada → grita → huye → ida
    let pose = 'quieta';
    let comienzo = 0;
    let cuadro = 0;
    let reloj = 0;
    let seFue = 0;
    let cerca = false;

    // `seVe` decide con cuánta opacidad va cada punto de la postura actual.
    const dibujar = (seVe) => {
      datos.data.fill(0);
      for (const p of posturas[pose]) {
        const alfa = seVe(p);
        if (alfa <= 0) continue;
        const col = ((p.x + p.dx) / lado) | 0;
        const fila = ((p.y + p.dy) / lado) | 0;
        if (col < 0 || fila < 0 || col >= ancho || fila >= alto) continue;
        const i = (fila * ancho + col) * 4;
        datos.data.set(p.color, i);
        datos.data[i + 3] = Math.min(255, alfa * 255);
      }
      ctx.putImageData(datos, 0, 0);
    };

    const pasar = (nuevo) => {
      estado = nuevo;
      el.dataset.estado = nuevo;
      comienzo = performance.now();
    };

    const ponerse = (nueva) => {
      pose = nueva;
      dibujar(() => 1);
    };

    // Sola, sin que nadie se acerque, cada tanto también mira un rato.
    const acechar = () => {
      clearTimeout(reloj);
      reloj = setTimeout(
        () => {
          if (estado !== 'posada' || cerca) return;
          ponerse(pose === 'mira' ? 'quieta' : 'mira');
          acechar();
        },
        pose === 'mira' ? entre(1800, 3600) : entre(5000, 11000),
      );
    };

    const posarse = () => {
      pasar('posada');
      ponerse(cerca ? 'mira' : 'quieta');
      if (!quieto) acechar();
    };

    const animar = (ahora) => {
      const t = ahora - comienzo;
      if (estado === 'llega') {
        if (t >= LLEGADA) return posarse();
        dibujar((p) => (t / LLEGADA - p.azar * 0.7) / 0.3);
      } else if (estado === 'grita') {
        if (t >= GRITO) pasar('huye');
      } else if (estado === 'huye') {
        if (t >= HUIDA) {
          pasar('ida');
          ctx.clearRect(0, 0, ancho, alto);
          return undefined;
        }
        dibujar((p) => {
          const u = t / HUIDA;
          p.dx = p.vx * u;
          p.dy = p.vy * u * u;
          return (1 - t / (HUIDA * (0.3 + p.azar * 0.7))) * 1.6;
        });
      } else {
        return undefined;
      }
      cuadro = requestAnimationFrame(animar);
      return undefined;
    };

    const llegar = () => {
      for (const p of posturas.quieta) p.dx = p.dy = 0;
      pose = 'quieta';
      if (quieto) return posarse();
      pasar('llega');
      cuadro = requestAnimationFrame(animar);
      return undefined;
    };

    const huir = () => {
      if (estado !== 'posada') return;
      clearTimeout(reloj);
      seFue = performance.now();
      if (quieto) {
        pasar('ida');
        ctx.clearRect(0, 0, ancho, alto);
        return;
      }
      // La ceniza cae: los de arriba tienen más lugar para caer.
      for (const p of posturas.grita) {
        p.vx = entre(-9, 9);
        p.vy = entre(10, 46);
        p.dx = p.dy = 0;
      }
      ponerse('grita');
      pasar('grita');
      cuadro = requestAnimationFrame(animar);
    };

    const notar = (e) => {
      const r = area.getBoundingClientRect();
      const lejosX = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const lejosY = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const ahora = Math.hypot(lejosX, lejosY) < CERCANIA;
      if (ahora === cerca) return;
      cerca = ahora;
      if (estado !== 'posada') return;
      if (cerca) {
        clearTimeout(reloj);
        ponerse('mira');
      } else if (!quieto) {
        acechar(); // se queda mirando un rato más
      }
    };

    const ojo = new IntersectionObserver(
      ([entrada]) => {
        const aLaVista = entrada.isIntersecting;
        if (estado !== 'grita' && estado !== 'huye') clearTimeout(reloj);
        if (aLaVista) window.addEventListener('pointermove', notar, { passive: true });
        else window.removeEventListener('pointermove', notar);
        if (!aLaVista) cerca = false;
        if (estado === 'posada' && aLaVista && !quieto) acechar();
        if (aLaVista && estado === 'ida' && performance.now() - seFue > AUSENCIA) pasar('ausente');
        if (aLaVista && estado === 'ausente') reloj = setTimeout(llegar, demora);
      },
      { rootMargin: '-6% 0px -10% 0px' },
    );
    pasar('ausente');
    ojo.observe(area);
    area.addEventListener('pointerenter', huir);
    area.addEventListener('pointermove', huir, { passive: true });
    area.addEventListener('pointerdown', huir, { passive: true });
    return () => {
      ojo.disconnect();
      clearTimeout(reloj);
      cancelAnimationFrame(cuadro);
      window.removeEventListener('pointermove', notar);
      area.removeEventListener('pointerenter', huir);
      area.removeEventListener('pointermove', huir);
      area.removeEventListener('pointerdown', huir);
    };
  }, [tipo, x, escala, sobreClaro, demora]);

  return (
    <span ref={raiz} className="presencia" style={{ left: `${x}%` }} aria-hidden="true">
      <canvas ref={lienzo} />
      <span ref={zona} className="presencia-zona" />
    </span>
  );
}

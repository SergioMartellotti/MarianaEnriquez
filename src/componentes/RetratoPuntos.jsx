import { useEffect, useRef } from 'react';
import { sembrar } from '../puntos/sembrar.js';
import { crearSimulacion } from '../puntos/simulacion.js';

// Retrato hecho de puntos sueltos que se pueden correr con el puntero: se empujan, chocan entre sí
// y vuelven a su lugar. Al entrar, una luz de escáner baja y los puntos van cayendo detrás.
//
// El lienzo ocupa todo el contenedor (que tiene que tener `position: relative`), para que los
// puntos puedan irse lejos. El lugar del retrato lo da el CSS del marco (`className`).

const PASO = 1000 / 60;
const ENTRADA = 1900; // ms que tarda la luz en bajar
const RADIO = 42; // px que alcanza el puntero
const LADO_CHICO = 1.3; // px; tope del tamaño del punto en pantallas chicas

const quiereQuietud = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// `lado` es el tamaño del punto en px (se ajusta a píxeles enteros de la pantalla) y `polvo`, la
// cantidad de puntos sueltos alrededor.
export default function RetratoPuntos({ mapa, alt, className = '', lado: ladoPedido = 1.6, polvo, semilla }) {
  const lienzo = useRef(null);
  const marco = useRef(null);
  const luz = useRef(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const caja = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const quieto = quiereQuietud();

    let sim = null;
    let datos = null;
    let medidas = null; // las del dibujo que se ve
    let pedidas = null; // las del último que se pidió
    let visible = false;
    let entro = quieto; // si ya se hizo (o no corresponde) la entrada
    let comienzoEntrada = 0;
    let cuadro = 0;
    let antes = 0;
    let pendiente = 0;
    let vivo = true;
    let puntero = null; // { x, y, destinoX, destinoY }
    let golpe = null;
    let relojTamano = 0;

    const dibujar = () => {
      const franja = sim.franja();
      if (franja) ctx.putImageData(datos, 0, 0, 0, franja[0], sim.ancho, franja[1] - franja[0]);
    };

    const claveDe = (c) => `${Math.round(c.width)}x${Math.round(c.height)}@${window.devicePixelRatio || 1}`;

    const medir = () => {
      const c = caja.getBoundingClientRect();
      const m = marco.current.getBoundingClientRect();
      if (!c.width || !m.width) return null;
      const dpr = window.devicePixelRatio || 1;
      const lado = Math.max(1, Math.round((c.width < 720 ? Math.min(ladoPedido, LADO_CHICO) : ladoPedido) * dpr)) / dpr;
      return {
        lado,
        clave: claveDe(c),
        ancho: Math.ceil(c.width / lado),
        alto: Math.ceil(c.height / lado),
        marco: {
          x: Math.round((m.left - c.left) / lado),
          y: Math.round((m.top - c.top) / lado),
          ancho: Math.round(m.width / lado),
          alto: Math.round(m.height / lado),
        },
      };
    };

    // Los puntos se reparten fuera de la página y llegan un rato después de pedirlos.
    const armar = async () => {
      const nuevas = medir();
      if (!nuevas) return;
      pedidas = nuevas;
      const { lado, ancho, alto } = nuevas;
      const puntos = await sembrar({ mapa, polvo, semilla, ancho, alto, marco: nuevas.marco });
      if (!vivo || pedidas !== nuevas) return;
      medidas = nuevas;
      canvas.width = ancho;
      canvas.height = alto;
      canvas.style.width = `${ancho * lado}px`;
      canvas.style.height = `${alto * lado}px`;
      sim = crearSimulacion({ ancho, alto, puntos });
      datos = new ImageData(new Uint8ClampedArray(sim.imagen.buffer), ancho, alto);
      if (entro) {
        sim.mostrarTodo();
        dibujar();
      }
      seguir();
    };
    const sinMapa = () => {}; // queda el fondo negro; el texto de la sección no depende del retrato

    const empujarConPuntero = () => {
      if (golpe) {
        sim.empujar(golpe.x, golpe.y, (RADIO * 3) / medidas.lado, 8);
        golpe = null;
      }
      if (!puntero) return;
      const dx = puntero.destinoX - puntero.x;
      const dy = puntero.destinoY - puntero.y;
      const largo = Math.hypot(dx, dy);
      if (largo < 0.4) return;
      const radio = RADIO / medidas.lado;
      const tramos = Math.min(8, Math.ceil(largo / (radio * 0.5)));
      const envion = Math.min(1, 5 / largo) * 0.5;
      for (let t = 1; t <= tramos; t++) {
        sim.empujar(puntero.x + (dx * t) / tramos, puntero.y + (dy * t) / tramos, radio, 2.2, dx * envion, dy * envion);
      }
      puntero.x = puntero.destinoX;
      puntero.y = puntero.destinoY;
    };

    const avanzarEntrada = (ahora) => {
      if (entro) return;
      if (!comienzoEntrada) comienzoEntrada = ahora;
      const t = Math.min(1, (ahora - comienzoEntrada) / ENTRADA);
      const fila = t * (sim.alto + 2);
      sim.revelarHasta(fila);
      luz.current.style.transform = `translateY(${fila * medidas.lado}px)`;
      luz.current.style.opacity = t < 1 ? 1 : 0;
      if (t === 1) entro = true;
    };

    const correr = (ahora) => {
      cuadro = 0;
      if (!vivo || !sim || !visible) return;
      pendiente = Math.min(PASO * 3, pendiente + (antes ? ahora - antes : PASO));
      antes = ahora;
      avanzarEntrada(ahora);
      empujarConPuntero();
      while (pendiente >= PASO) {
        sim.paso();
        pendiente -= PASO;
      }
      dibujar();
      if (!entro || sim.enMovimiento()) seguir();
      else antes = 0;
    };

    function seguir() {
      if (!cuadro && vivo && sim && visible) cuadro = requestAnimationFrame(correr);
    }

    const celdaDe = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / medidas.lado, y: (e.clientY - r.top) / medidas.lado };
    };

    const alMover = (e) => {
      if (!sim || !entro) return;
      const p = celdaDe(e);
      if (puntero) {
        puntero.destinoX = p.x;
        puntero.destinoY = p.y;
      } else {
        puntero = { ...p, destinoX: p.x, destinoY: p.y };
      }
      seguir();
    };
    const alSalir = () => {
      puntero = null;
    };
    const alTocar = (e) => {
      if (!sim || !entro) return;
      golpe = celdaDe(e);
      seguir();
    };

    const alCambiarTamano = () => {
      clearTimeout(relojTamano);
      relojTamano = setTimeout(() => {
        if (claveDe(caja.getBoundingClientRect()) === pedidas?.clave) return;
        if (comienzoEntrada) entro = true;
        if (entro) luz.current.style.opacity = 0;
        armar().catch(sinMapa);
      }, 160);
    };

    const ojo = new IntersectionObserver(
      (entradas) => {
        visible = entradas.at(-1).isIntersecting;
        antes = 0;
        seguir();
      },
      { threshold: 0.2 },
    );
    const metro = new ResizeObserver(alCambiarTamano);

    // El mapa se baja y se siembra recién cuando el retrato se acerca a la pantalla: el de la cita,
    // que está al final del inicio, no le suma peso ni trabajo a la carga de la página.
    const cerca = new IntersectionObserver(
      (entradas) => {
        if (!entradas.at(-1).isIntersecting) return;
        cerca.disconnect();
        ojo.observe(caja);
        metro.observe(caja);
        armar().catch(sinMapa);
      },
      { rootMargin: '150% 0px' },
    );
    cerca.observe(caja);

    if (!quieto) {
      caja.addEventListener('pointermove', alMover, { passive: true });
      caja.addEventListener('pointerdown', alTocar, { passive: true });
      caja.addEventListener('pointerleave', alSalir);
      caja.addEventListener('pointercancel', alSalir);
    }
    return () => {
      vivo = false;
      cancelAnimationFrame(cuadro);
      clearTimeout(relojTamano);
      cerca.disconnect();
      ojo.disconnect();
      metro.disconnect();
      caja.removeEventListener('pointermove', alMover);
      caja.removeEventListener('pointerdown', alTocar);
      caja.removeEventListener('pointerleave', alSalir);
      caja.removeEventListener('pointercancel', alSalir);
    };
  }, [mapa, ladoPedido, polvo, semilla]);

  return (
    <>
      <canvas ref={lienzo} className="puntos-lienzo" aria-hidden="true" />
      <span ref={luz} className="puntos-luz" aria-hidden="true" />
      <div ref={marco} className={`puntos-marco ${className}`} role="img" aria-label={alt} />
    </>
  );
}

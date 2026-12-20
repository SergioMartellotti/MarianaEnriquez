import { useEffect, useRef } from 'react';
import { polillas } from '../puntos/polillas.js';
import { velas } from '../puntos/velas.js';

// Una presencia: algo chico, de puntos, en el borde de arriba de un contenedor (que tiene que tener
// `position: relative` y no cortar lo que sobresale). Hay dos: polillas y velas. Cada una
// sabe cómo portarse; acá solo se les avisa cuándo se ven, dónde anda el puntero y si las tocan.
//
// Es un adorno: no se lee con lector de pantalla, no recibe foco y no tapa enlaces (lo que queda
// abajo se sigue pudiendo tocar).

const presencias = { polillas, velas };

// `x` es el lugar sobre el borde, en %. Con `costado`, va en el borde derecho y `x` se cuenta de
// arriba hacia abajo.
export default function Presencia({ tipo, x = 50, cuantas, costado = false, demora = 900 }) {
  const raiz = useRef(null);
  const zona = useRef(null);

  useEffect(() => {
    const el = raiz.current;
    const area = zona.current;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // En el celular, menos polillas y más chicas: ahí las tapas quedan pegadas al borde.
    const chico = window.matchMedia('(max-width: 700px)').matches;
    const presencia = presencias[tipo]({ el, x, cuantas, chico, quieto });
    const [izquierda, arriba, derecha, abajo] = presencia.caja;
    Object.assign(area.style, {
      left: `${izquierda}px`,
      top: `${arriba}px`,
      width: `${derecha - izquierda}px`,
      height: `${abajo - arriba}px`,
    });

    const mover = (e) => {
      const r = area.getBoundingClientRect();
      const lejos = Math.hypot(
        Math.max(r.left - e.clientX, 0, e.clientX - r.right),
        Math.max(r.top - e.clientY, 0, e.clientY - r.bottom),
      );
      const puntero = { x: e.clientX - r.left + izquierda, y: e.clientY - r.top + arriba, lejos };
      presencia.mirar(puntero);
      if (lejos === 0) presencia.tocar(puntero);
    };
    // Un dedo que se levanta ya no está en ningún lado; el mouse sí.
    const soltar = (e) => {
      if (e.pointerType !== 'mouse') presencia.mirar({ x: 0, y: 0, lejos: Infinity });
    };
    const punteros = { pointermove: mover, pointerdown: mover, pointerup: soltar, pointercancel: soltar };
    const escuchar = () => {
      for (const [evento, f] of Object.entries(punteros)) window.addEventListener(evento, f, { passive: true });
    };
    const dejarDeEscuchar = () => {
      for (const [evento, f] of Object.entries(punteros)) window.removeEventListener(evento, f);
    };

    let reloj = 0;
    const ojo = new IntersectionObserver(
      ([{ isIntersecting: aLaVista }]) => {
        clearTimeout(reloj);
        if (aLaVista) {
          escuchar();
          reloj = setTimeout(presencia.entrar, demora);
        } else {
          dejarDeEscuchar();
          presencia.salir();
        }
      },
      { rootMargin: '-6% 0px -10% 0px' },
    );
    ojo.observe(area);
    return () => {
      ojo.disconnect();
      clearTimeout(reloj);
      dejarDeEscuchar();
      presencia.cortar();
    };
  }, [tipo, x, cuantas, demora]);

  return (
    <span
      ref={raiz}
      className="presencia"
      style={costado ? { left: '100%', top: `${x}%` } : { left: `${x}%` }}
      aria-hidden="true"
    >
      <span ref={zona} className="presencia-zona" />
    </span>
  );
}

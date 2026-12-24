import { useEffect, useRef, useState } from 'react';
import { atraerPolillas } from '../puntos/polillas.js';

// «Corte de luz»: guiño a los apagones del verano de 1989 de «Ese verano a oscuras» y
// «Los años intoxicados». La página queda a oscuras y solo se ve lo que alumbra la vela
// (el puntero, el dedo o el elemento que tiene el foco del teclado), y al rato la luz atrae unas
// polillas. Escape la apaga.
export default function CorteDeLuz({ cerrar }) {
  const capa = useRef(null);
  const [tactil] = useState(() => window.matchMedia('(pointer: coarse)').matches);

  useEffect(() => {
    const el = capa.current;
    const centro = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const polillas = quieto ? null : atraerPolillas(centro);
    const mover = (x, y) => {
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
      polillas?.mover(x, y);
    };
    mover(centro.x, centro.y);
    const conPuntero = (e) => mover(e.clientX, e.clientY);
    const conFoco = (e) => {
      const r = e.target.getBoundingClientRect?.();
      if (r) mover(r.left + r.width / 2, r.top + r.height / 2);
    };
    const conTecla = (e) => e.key === 'Escape' && cerrar();
    window.addEventListener('pointermove', conPuntero, { passive: true });
    window.addEventListener('pointerdown', conPuntero, { passive: true });
    document.addEventListener('focusin', conFoco);
    window.addEventListener('keydown', conTecla);
    return () => {
      polillas?.soltar();
      window.removeEventListener('pointermove', conPuntero);
      window.removeEventListener('pointerdown', conPuntero);
      document.removeEventListener('focusin', conFoco);
      window.removeEventListener('keydown', conTecla);
    };
  }, [cerrar]);

  return (
    <>
      <div ref={capa} className="corte-de-luz" aria-hidden="true" />
      <div className="corte-aviso" role="status">
        <p>Se cortó la luz. {tactil ? 'Tocá la pantalla' : 'Mové el cursor'} para alumbrar.</p>
        <button type="button" onClick={cerrar}>Que vuelva la luz</button>
      </div>
    </>
  );
}

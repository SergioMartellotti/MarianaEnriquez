import { useEffect, useRef } from 'react';

// «Corte de luz»: guiño a los apagones del verano de 1989 de «Ese verano a oscuras» y
// «Los años intoxicados». La página queda a oscuras y solo se ve lo que alumbra la vela
// (el puntero, el dedo o el elemento que tiene el foco del teclado). Escape la apaga.
export default function CorteDeLuz({ cerrar }) {
  const capa = useRef(null);

  useEffect(() => {
    const el = capa.current;
    const mover = (x, y) => {
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
    };
    mover(window.innerWidth / 2, window.innerHeight / 2);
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
        <p>Se cortó la luz, como en el verano del 89 de «Ese verano a oscuras». Mové el cursor para alumbrar.</p>
        <button type="button" onClick={cerrar}>Que vuelva la luz</button>
      </div>
    </>
  );
}

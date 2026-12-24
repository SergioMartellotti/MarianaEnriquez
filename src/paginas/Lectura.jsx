import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { libroPorSlug } from '../datos/libros.js';
import { lectura } from '../datos/lectura.js';
import { enlace } from '../ruta.js';

// Sala de lectura: al entrar se corta la luz y solo se lee lo que alumbra la linterna. No hay forma
// de prenderla, ni polillas ni velas que distraigan.
//
// La linterna sigue al mouse. Con el dedo va adonde se toca, un poco más arriba para que el dedo
// no tape la letra, y se queda ahí mientras el texto se desliza por debajo. Con el teclado va al
// elemento que tiene el foco. El texto está siempre en la página: el lector de pantalla lo lee entero.

const ANTES_DEL_CORTE = 900; // ms con luz, para que se vea la página antes de que se corte
const SOBRE_EL_DEDO = 96; // px

export default function Lectura() {
  const libro = libroPorSlug(lectura.libro);
  const oscuridad = useRef(null);
  const [cortada, setCortada] = useState(false);
  const [tactil] = useState(() => window.matchMedia('(pointer: coarse)').matches);

  useEffect(() => {
    const reloj = setTimeout(() => setCortada(true), ANTES_DEL_CORTE);
    return () => clearTimeout(reloj);
  }, []);

  useEffect(() => {
    const el = oscuridad.current;
    const alumbrar = (x, y) => {
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
    };
    alumbrar(window.innerWidth / 2, window.innerHeight * 0.45);

    const conPuntero = (e) => {
      if (e.pointerType !== 'touch') alumbrar(e.clientX, e.clientY);
      // Con el dedo, solo al tocar: si siguiera al dedo al deslizar, se movería junto con el texto.
      else if (e.type === 'pointerdown') alumbrar(e.clientX, Math.max(0, e.clientY - SOBRE_EL_DEDO));
    };
    const conFoco = (e) => {
      const r = e.target.getBoundingClientRect?.();
      // El contenido entero recibe el foco al cambiar de página: es más grande que la pantalla.
      if (r && r.height < window.innerHeight / 2) alumbrar(r.left + r.width / 2, r.top + r.height / 2);
    };
    window.addEventListener('pointermove', conPuntero, { passive: true });
    window.addEventListener('pointerdown', conPuntero, { passive: true });
    document.addEventListener('focusin', conFoco);
    return () => {
      window.removeEventListener('pointermove', conPuntero);
      window.removeEventListener('pointerdown', conPuntero);
      document.removeEventListener('focusin', conFoco);
    };
  }, []);

  const fichaDelLibro = enlace(`libros/${libro.slug}`);

  return (
    <article aria-labelledby="lectura-titulo">
      <header className="pagina-cabeza">
        <h1 id="lectura-titulo">{libro.titulo}</h1>
        <p>
          {lectura.que} ({libro.editorial}, {libro.anio}).
        </p>
        {lectura.muestra && (
          <p className="lectura-muestra">Texto de prueba: falta el fragmento, con permiso de la autora o de la editorial.</p>
        )}
      </header>
      <div className="lectura">
        <div className="lectura-texto">
          {lectura.parrafos.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
        </div>
        <p className="lectura-fin">
          <a className="enlace-fuerte" href={fichaDelLibro}>Ver el libro</a>
        </p>
      </div>

      {createPortal(
        <>
          <div ref={oscuridad} className={`lectura-oscuridad ${cortada ? 'cortada' : ''}`} aria-hidden="true" />
          {cortada && (
            <div className="corte-aviso lectura-aviso">
              <p>
                Se cortó la luz.{' '}
                {tactil ? 'Tocá donde quieras la luz y deslizá el texto.' : 'Mové el cursor para leer.'}
              </p>
              <a href={fichaDelLibro}>Salir</a>
            </div>
          )}
        </>,
        document.body,
      )}
    </article>
  );
}

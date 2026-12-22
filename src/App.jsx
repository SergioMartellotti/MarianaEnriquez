import { useCallback, useEffect, useRef, useState } from 'react';
import { Encabezado, Pie } from './componentes/Marco.jsx';
import CorteDeLuz from './componentes/CorteDeLuz.jsx';
import { useRuta } from './ruta.js';
import { paginas } from './datos/sitio.js';
import { libroPorSlug } from './datos/libros.js';
import Inicio from './paginas/Inicio.jsx';
import Obra from './paginas/Obra.jsx';
import Libro from './paginas/Libro.jsx';
import Biografia from './paginas/Biografia.jsx';
import Contacto from './paginas/Contacto.jsx';
import Lectura from './paginas/Lectura.jsx';
import NoEncontrada from './paginas/NoEncontrada.jsx';
import { PaginaAdaptaciones, PaginaIlustrados } from './paginas/Secciones.jsx';

const vistas = {
  '': Inicio,
  libros: Obra,
  adaptaciones: PaginaAdaptaciones,
  ilustrados: PaginaIlustrados,
  biografia: Biografia,
  contacto: Contacto,
  leer: Lectura,
};

// Páginas que no están en el menú.
const otrosTitulos = { leer: 'Leer a oscuras' };

export default function App() {
  const { pagina, sub } = useRuta();
  const libro = pagina === 'libros' && sub ? libroPorSlug(sub) : null;
  const existe = pagina in vistas && (!sub || libro);
  const Vista = !existe ? NoEncontrada : libro ? Libro : vistas[pagina];
  const principal = useRef(null);
  const primeraCarga = useRef(true);
  const [aOscuras, setAOscuras] = useState(false);
  const cerrarLuz = useCallback(() => setAOscuras(false), []);
  // La sala de lectura tiene su propio corte, sin polillas y sin vuelta: ahí no va el otro.
  const enLectura = pagina === 'leer';

  // Al cambiar de página: arriba de todo, título de la pestaña y foco en el contenido.
  useEffect(() => {
    const nombre = libro?.titulo ?? paginas.find((p) => p.id === pagina)?.nombre ?? otrosTitulos[pagina];
    if (pagina === 'leer') setAOscuras(false);
    document.title = !existe ? 'Página perdida · Mariana Enriquez' : nombre ? `${nombre} · Mariana Enriquez` : 'Mariana Enriquez';
    if (primeraCarga.current) {
      primeraCarga.current = false;
      return;
    }
    window.scrollTo(0, 0);
    principal.current?.focus({ preventScroll: true });
  }, [pagina, sub, existe, libro]);

  return (
    <>
      <a className="saltar" href="#contenido" onClick={(e) => { e.preventDefault(); principal.current?.focus(); }}>
        Ir al contenido
      </a>
      <Encabezado actual={pagina} aOscuras={aOscuras} alternarLuz={enLectura ? null : () => setAOscuras((v) => !v)} />
      <main id="contenido" ref={principal} tabIndex={-1} className={`pagina pagina-${pagina || 'inicio'}`}>
        <Vista key={`${pagina}/${sub}`} libro={libro} />
      </main>
      <Pie polillas={!enLectura} />
      {aOscuras && !enLectura && <CorteDeLuz cerrar={cerrarLuz} />}
    </>
  );
}

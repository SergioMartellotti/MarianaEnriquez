import { useState } from 'react';
import Logotipo from '../componentes/Logotipo.jsx';
import Xerox from '../componentes/Xerox.jsx';
import { fotos } from '../datos/sitio.js';
import { enlace } from '../ruta.js';
import {
  Cita,
  Premios,
  SeccionAdaptaciones,
  SeccionBiografia,
  SeccionContacto,
  SeccionIlustrados,
  SeccionLibros,
} from './Secciones.jsx';

// Portada como el frente de una remera de banda: el nombre en letras de thrash estampado sobre
// su retrato pasado a fotocopia, donde lo único en color es el rojo del labial.
function Portada() {
  const [lista, setLista] = useState(false);
  const bajar = () => document.getElementById('libros')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className={`portada ${lista ? 'portada-lista' : ''}`} aria-labelledby="portada-nombre">
      <div className="portada-retrato">
        <Xerox
          src={fotos.feria.src}
          alt={fotos.feria.alt}
          ancho={900}
          papel="#ece6da"
          tinta={null}
          rojo="#d0142c"
          negro={0.07}
          blanco={0.82}
          gamma={1.05}
          recorte={[0.03, 0.03, 0.94, 0.94]}
          alListo={() => setLista(true)}
        />
      </div>
      <h1 id="portada-nombre" className="portada-nombre">
        <Logotipo variante="completo" titulo="Mariana Enriquez" sombra />
      </h1>
      <div className="portada-pie">
        <p className="portada-oficio">Escritora. Buenos Aires, 1973.</p>
        <button type="button" className="portada-bajar" onClick={bajar}>
          Bajar es lo peor
          <span className="sr"> (ir a los libros)</span>
        </button>
        <a className="portada-aviso" href={enlace('adaptaciones')}>
          <span className="portada-aviso-titulo">Mis muertos tristes</span>
          La serie de Pablo Larraín basada en sus cuentos ya está en Netflix. Ver el tráiler
        </a>
      </div>
    </section>
  );
}

export default function Inicio() {
  return (
    <>
      <Portada />
      <SeccionLibros />
      <SeccionAdaptaciones />
      <SeccionIlustrados />
      <SeccionBiografia />
      <Premios />
      <Cita />
      <SeccionContacto />
    </>
  );
}

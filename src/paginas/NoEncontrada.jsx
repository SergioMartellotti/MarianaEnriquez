import Presencia from '../componentes/Presencia.jsx';
import { enlace } from '../ruta.js';

// Guiño a «Chicos que vuelven», sin nombrarlo: lo perdido a veces vuelve, pero esta página no.
export default function NoEncontrada() {
  return (
    <section className="perdida" aria-labelledby="perdida-titulo">
      <h1 id="perdida-titulo">Esta página se perdió</h1>
      <p>A veces lo perdido regresa. Esta página no.</p>
      <p className="con-presencia perdida-volver">
        <a className="boton" href={enlace('')}>Volver al inicio</a>
        <Presencia tipo="velas" x={50} />
      </p>
    </section>
  );
}

import { enlace } from '../ruta.js';

// Guiño a «Chicos que vuelven»: lo perdido a veces vuelve, pero esta página no.
export default function NoEncontrada() {
  return (
    <section className="perdida" aria-labelledby="perdida-titulo">
      <h1 id="perdida-titulo">Esta página se perdió</h1>
      <p>Como los chicos de Chicos que vuelven, a veces lo perdido regresa. Esta página no.</p>
      <p>
        <a className="boton" href={enlace('')}>Volver al inicio</a>
      </p>
    </section>
  );
}

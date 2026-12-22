import { useEffect, useState } from 'react';
import { creditos, paginas } from '../datos/sitio.js';
import { enlace } from '../ruta.js';
import Presencia from './Presencia.jsx';

export function Encabezado({ actual, aOscuras, alternarLuz }) {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => setAbierto(false), [actual]);

  return (
    <header className={`encabezado ${abierto ? 'menu-abierto' : ''}`}>
      <a className="encabezado-marca marca" href={enlace('')} aria-label="Mariana Enriquez, inicio">
        Mariana Enriquez
      </a>
      <button
        type="button"
        className="menu-boton"
        aria-expanded={abierto}
        aria-controls="menu-principal"
        onClick={() => setAbierto((v) => !v)}
      >
        {abierto ? 'Cerrar' : 'Menú'}
      </button>
      <nav id="menu-principal" className="menu" aria-label="Principal">
        <ul>
          {paginas.map((p) => (
            <li key={p.id}>
              <a href={enlace(p.id)} aria-current={actual === p.id ? 'page' : undefined}>
                {p.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {alternarLuz && (
        <button type="button" className="luz-boton" aria-pressed={aOscuras} onClick={alternarLuz}>
          {aOscuras ? 'Que vuelva la luz' : 'Corte de luz'}
        </button>
      )}
    </header>
  );
}

export function Pie({ polillas = true }) {
  return (
    <footer className="pie con-presencia">
      {polillas && <Presencia tipo="polillas" x={86} cuantas={2} />}
      <p className="pie-marca marca">
        Mariana
        <br />
        Enriquez
      </p>
      <nav className="pie-menu" aria-label="Secundario">
        <ul>
          <li><a href={enlace('')}>Inicio</a></li>
          {paginas.map((p) => (
            <li key={p.id}><a href={enlace(p.id)}>{p.nombre}</a></li>
          ))}
        </ul>
      </nav>
      <div className="pie-creditos">
        <p>
          Fotos de Mariana Enriquez, de Wikimedia Commons:{' '}
          {creditos.map((c, i) => (
            <span key={c.pagina}>
              <a href={c.pagina}>{c.autor}</a> ({c.licencia}){i < creditos.length - 1 ? '; ' : '.'}
            </span>
          ))}{' '}
          En el sitio están pasadas a fotocopia.
        </p>
        <p>Tapas e ilustraciones: de sus editoriales y artistas.</p>
      </div>
    </footer>
  );
}

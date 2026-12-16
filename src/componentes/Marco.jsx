import { useEffect, useState } from 'react';
import Logotipo from './Logotipo.jsx';
import { creditos, paginas } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

export function Encabezado({ actual, aOscuras, alternarLuz }) {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => setAbierto(false), [actual]);

  return (
    <header className={`encabezado ${abierto ? 'menu-abierto' : ''}`}>
      <a className="encabezado-marca" href={enlace('')} aria-label="Mariana Enriquez, inicio">
        <Logotipo variante="linea" titulo="" />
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
      <button type="button" className="luz-boton" aria-pressed={aOscuras} onClick={alternarLuz}>
        {aOscuras ? 'Que vuelva la luz' : 'Corte de luz'}
      </button>
    </header>
  );
}

export function Pie() {
  return (
    <footer className="pie">
      <div className="pie-marca">
        <Logotipo variante="completo" titulo="Mariana Enriquez" />
      </div>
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
        <p>Tapas e ilustraciones: de sus editoriales y artistas. Logotipo dibujado para este sitio.</p>
      </div>
    </footer>
  );
}

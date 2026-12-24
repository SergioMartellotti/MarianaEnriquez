import { useState } from 'react';
import Tapa from '../componentes/Tapa.jsx';
import { TIPOS, libros, otrosTitulos, porAnio } from '../datos/libros.js';
import { enlace } from '../ruta.js';
import { FILTROS, Filtros } from './Secciones.jsx';

// Obra completa armada como la espalda de una remera de gira: en vez de ciudades y fechas,
// los libros y sus años. A la derecha queda fija la tapa del título que se señala; en pantallas
// angostas, donde no se puede señalar, cada renglón lleva su tapa chica.
export default function Obra() {
  const [filtro, setFiltro] = useState('todos');
  const [senalado, setSenalado] = useState(porAnio[0].slug);
  const incluye = FILTROS.find((f) => f.id === filtro).incluye;
  const lista = [...porAnio, ...otrosTitulos]
    .filter(incluye)
    .sort((a, b) => b.anio - a.anio);
  const actual = libros.find((l) => l.slug === senalado && incluye(l)) ?? lista.find((l) => l.slug);

  const traducciones = libros
    .filter((l) => l.ingles)
    .map((l) => ({ ...l.ingles, original: l }))
    .sort((a, b) => a.anio - b.anio);

  return (
    <div className="obra">
      <header className="pagina-cabeza">
        <h1>Libros</h1>
        <p>
          Toda la obra, de la más nueva a la primera.{' '}
          <span className="solo-ancho">Señalá un título para ver la tapa; entrá para leer de qué se trata.</span>
        </p>
        <Filtros elegido={filtro} elegir={setFiltro} />
      </header>

      <div className="pagina-cuerpo gira">
        <ol className="gira-lista">
          {lista.map((l) => (
            <li key={l.slug ?? l.titulo}>
              {l.slug ? (
                <a
                  href={enlace(`libros/${l.slug}`)}
                  onPointerEnter={() => setSenalado(l.slug)}
                  onFocus={() => setSenalado(l.slug)}
                  className={l.slug === actual?.slug ? 'senalado' : undefined}
                >
                  <span className="gira-anio">{l.anio}</span>
                  <span className="gira-titulo">{l.titulo}</span>
                  <span className="gira-dato">
                    {TIPOS[l.tipo].singular}. {l.editorial}.
                  </span>
                  {l.tapa && (
                    <span className="gira-miniatura" aria-hidden="true">
                      <Tapa libro={l} lugar="64px" />
                    </span>
                  )}
                </a>
              ) : (
                <span className="gira-sin-ficha">
                  <span className="gira-anio">{l.anio}</span>
                  <span className="gira-titulo">{l.titulo}</span>
                  <span className="gira-dato">
                    {TIPOS[l.tipo].singular}. {l.editorial}.
                  </span>
                </span>
              )}
            </li>
          ))}
        </ol>
        {actual && (
          <aside className="gira-tapa" aria-hidden="true">
            {/* En pantallas angostas no se ve: con 1px baja la chica, que la lista ya usa. */}
            <Tapa key={actual.slug} libro={actual} carga="eager" lugar="(max-width: 820px) 1px, 420px" />
          </aside>
        )}
      </div>

      <section className="traducciones" aria-labelledby="traducciones-titulo">
        <h2 id="traducciones-titulo">En inglés</h2>
        <p>Todas con traducción de Megan McDowell.</p>
        <ul>
          {traducciones.map((t) => (
            <li key={t.titulo}>
              <span className="gira-anio">{t.anio}</span>
              <span>
                <i lang="en">{t.titulo}</i>, de <a href={enlace(`libros/${t.original.slug}`)}>{t.original.titulo}</a>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

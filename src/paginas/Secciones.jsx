import { useState } from 'react';
import Tapa from '../componentes/Tapa.jsx';
import Trailer from '../componentes/Trailer.jsx';
import Xerox from '../componentes/Xerox.jsx';
import { TIPOS, libroPorSlug, porAnio } from '../datos/libros.js';
import { adaptaciones, ilustrados, premios } from '../datos/obra-ajena.js';
import { cita, contacto, fotos } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

export const FILTROS = [
  { id: 'todos', nombre: 'Todos', incluye: () => true },
  { id: 'novelas', nombre: 'Novelas', incluye: (l) => l.tipo === 'novela' || l.tipo === 'nouvelle' },
  { id: 'cuentos', nombre: 'Cuentos', incluye: (l) => l.tipo === 'cuentos' },
  { id: 'cronicas', nombre: 'Crónicas y ensayos', incluye: (l) => l.tipo === 'cronica' || l.tipo === 'ensayo' },
  { id: 'ilustrados', nombre: 'Ilustrados', incluye: (l) => l.tipo === 'ilustrado' || l.tipo === 'grafica' },
];

export function Filtros({ elegido, elegir, etiqueta = 'Filtrar libros' }) {
  return (
    <div className="filtros" role="group" aria-label={etiqueta}>
      {FILTROS.map((f) => (
        <button key={f.id} type="button" aria-pressed={elegido === f.id} onClick={() => elegir(f.id)}>
          {f.nombre}
        </button>
      ))}
    </div>
  );
}

const nombreTipo = (libro) => TIPOS[libro.tipo].singular;

// ——— Libros ———

function Destacado({ libro, tambien }) {
  return (
    <article className="destacado" aria-labelledby="destacado-titulo">
      <div className="destacado-fondo" style={{ backgroundImage: `url("${libro.tapa}")` }} aria-hidden="true" />
      <a className="destacado-tapa" href={enlace(`libros/${libro.slug}`)} tabIndex={-1} aria-hidden="true">
        <Tapa libro={libro} carga="eager" />
      </a>
      <div className="destacado-texto">
        <p className="destacado-novedad">Nuevo, {libro.fecha}</p>
        <h3 id="destacado-titulo">
          <a href={enlace(`libros/${libro.slug}`)}>{libro.titulo}</a>
        </h3>
        <p className="destacado-datos">
          Cuentos con ilustraciones de {libro.ilustrador}. {libro.editorial}.
        </p>
        <p>{libro.sinopsis[0]}</p>
        {libro.cuentos && (
          <p className="destacado-cuentos">
            Incluye {libro.cuentos.slice(0, -1).map((c) => `«${c}»`).join(', ')} y «{libro.cuentos.at(-1)}».
          </p>
        )}
        {tambien && (
          <p className="destacado-tambien">
            También en 2026: <a href={enlace(`libros/${tambien.slug}`)}>{tambien.titulo}</a>, {tambien.sinopsis[0].split(':')[0].toLowerCase()}.
          </p>
        )}
      </div>
    </article>
  );
}

export function Estante({ lista }) {
  return (
    <ul className="estante">
      {lista.map((libro) => (
        <li key={libro.slug}>
          <a href={enlace(`libros/${libro.slug}`)}>
            <span className="estante-tapa">
              <Tapa libro={libro} />
            </span>
            <span className="estante-titulo">{libro.titulo}</span>
            <span className="estante-dato">
              {nombreTipo(libro)}, {libro.anio}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SeccionLibros() {
  const [filtro, setFiltro] = useState('todos');
  const incluye = FILTROS.find((f) => f.id === filtro).incluye;
  const conTapa = porAnio.filter((l) => l.tapa && incluye(l));
  return (
    <section id="libros" className="seccion seccion-libros" aria-labelledby="libros-titulo">
      <header className="seccion-cabeza">
        <h2 id="libros-titulo">Libros</h2>
        <p>Novelas, cuentos y crónicas, de 1995 a hoy. Traducidos a más de treinta idiomas.</p>
      </header>
      <Destacado libro={libroPorSlug('nunca-cruces-ese-umbral')} tambien={libroPorSlug('conversacion-con-la-oscuridad')} />
      <div className="estante-barra">
        <Filtros elegido={filtro} elegir={setFiltro} />
        <a className="enlace-fuerte" href={enlace('libros')}>Ver la obra completa</a>
      </div>
      <Estante lista={conTapa} />
    </section>
  );
}

// ——— Adaptaciones ———

function Ficha({ filas }) {
  return (
    <dl className="ficha">
      {filas.filter(([, v]) => v).map(([nombre, valor]) => (
        <div key={nombre}>
          <dt>{nombre}</dt>
          <dd>{valor}</dd>
        </div>
      ))}
    </dl>
  );
}

const listaCuentos = (cuentos) => cuentos.map((c) => `«${c}»`).join(', ').replace(/, ([^,]*)$/, ' y $1');

export function SeccionAdaptaciones({ completa = false }) {
  const [serie, ...peliculas] = adaptaciones;
  const Titulo = completa ? 'h1' : 'h2';
  return (
    <section className="seccion seccion-adaptaciones" aria-labelledby="adaptaciones-titulo">
      <header className="seccion-cabeza">
        <Titulo id="adaptaciones-titulo">Adaptaciones</Titulo>
        <p>Sus cuentos en Netflix y en el cine.</p>
      </header>

      <article className="serie" aria-labelledby="serie-titulo">
        <Trailer id={serie.youtube} titulo={serie.titulo} />
        <div className="serie-texto">
          <p className="serie-donde">Serie de {serie.direccion} en {serie.donde}</p>
          <h3 id="serie-titulo">{serie.titulo}</h3>
          <p className="serie-sinopsis">{serie.sinopsis}</p>
          <Ficha
            filas={[
              ['Formato', serie.formato],
              ['Estreno', serie.estreno],
              ['Guion', serie.guion],
              ['Con', serie.elenco.join(', ')],
              ['Basada en', <>{listaCuentos(serie.basada)}, de <a href={enlace(`libros/${serie.libro}`)}>Un lugar soleado para gente sombría</a> y <a href={enlace('libros/los-peligros-de-fumar-en-la-cama')}>Los peligros de fumar en la cama</a></>],
            ]}
          />
          <a className="boton" href={serie.enlace}>Ver en Netflix</a>
        </div>
      </article>

      <ul className="peliculas">
        {peliculas.map((p) => {
          const libro = libroPorSlug(p.libro);
          return (
            <li key={p.slug} className="pelicula">
              <span className="pelicula-anio">{p.anio}</span>
              <div className="pelicula-texto">
                <h3>{p.titulo}</h3>
                <p>{p.sinopsis}</p>
                <Ficha
                  filas={[
                    ['Formato', p.formato],
                    ['Dirección', p.direccion],
                    ['Con', p.elenco?.join(', ')],
                    ['Recorrido', p.estreno],
                    ['Basada en', <>{p.slug === 'bajar-es-lo-peor' ? 'Su primera novela' : listaCuentos(p.basada)}, de <a href={enlace(`libros/${libro.slug}`)}>{libro.titulo}</a></>],
                  ]}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ——— Ilustrados ———

export function SeccionIlustrados({ completa = false }) {
  const Titulo = completa ? 'h1' : 'h2';
  return (
    <section className="seccion seccion-ilustrados" aria-labelledby="ilustrados-titulo">
      <header className="seccion-cabeza">
        <Titulo id="ilustrados-titulo">Sus cuentos, dibujados</Titulo>
        <p>
          Cuatro artistas pusieron imágenes a su terror. Cada panel lleva los colores de su libro, medidos sobre la tapa:
          de ahí sale también el negro, el hueso y el rojo de este sitio.
        </p>
      </header>
      <ul className="ilustrados">
        {ilustrados.map((il) => {
          const libro = libroPorSlug(il.libro);
          return (
            <li key={il.ilustrador} className={`ilustrado ilustrado-${libro.slug}`}>
              <a className="ilustrado-tapa" href={enlace(`libros/${libro.slug}`)} tabIndex={-1} aria-hidden="true">
                <Tapa libro={libro} />
              </a>
              <div className="ilustrado-texto">
                <h3>{il.ilustrador}</h3>
                <p className="ilustrado-libro">
                  <a href={enlace(`libros/${libro.slug}`)}>{libro.titulo}{libro.subtitulo ? `. ${libro.subtitulo}` : ''}</a>, {il.anio}
                </p>
                <p>{il.estilo}</p>
                <ul className="paleta" aria-label={`Colores de la tapa de ${libro.titulo}`}>
                  {il.paleta.map((c) => (
                    <li key={c} style={{ '--muestra': c }} title={c}>
                      <span className="sr">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ——— Biografía (página de fanzine) ———

export const bioCorta = [
  'Mariana Enriquez nació en Buenos Aires en 1973 y creció en Valentín Alsina, en el conurbano sur. Una abuela correntina le contaba las supersticiones de su provincia; la otra, gallega, era anticlerical y muy racional. En La Plata estudió Periodismo, leyó a Stephen King y a Lovecraft y anduvo por la escena punk.',
  'Escribió su primera novela, Bajar es lo peor, a los diecinueve años, y la publicó a los veintiuno. Fue subeditora de Radar, el suplemento cultural de Página/12, y escribió sobre rock, cine y libros durante décadas.',
  'Sus cuentos y novelas cruzan el terror con la historia argentina: los desaparecidos, la pobreza del conurbano, las crisis, los santos paganos y los fantasmas de todos los días. Nuestra parte de noche ganó el Premio Herralde en 2019. Desde 2025 vive en Tasmania, Australia.',
];

export function SeccionBiografia() {
  return (
    <section className="seccion fanzine" aria-labelledby="bio-titulo">
      <div className="fanzine-hoja">
        <h2 id="bio-titulo">Biografía</h2>
        <figure className="fanzine-foto">
          <Xerox
            src={fotos.calaveras.src}
            alt={fotos.calaveras.alt}
            ancho={420}
            tinta="#0d0c0b"
            papel={null}
            negro={0.1}
            blanco={0.78}
            gamma={1.15}
            recorte={[0.08, 0.04, 0.84, 0.7]}
          />
          <figcaption>
            {fotos.calaveras.lugar}. Foto de {fotos.calaveras.autor}.
          </figcaption>
        </figure>
        <div className="fanzine-texto">
          {bioCorta.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <a className="enlace-fuerte" href={enlace('biografia')}>Leer la biografía completa</a>
        </div>
      </div>
    </section>
  );
}

export function Premios({ titulo = 'h2' }) {
  const Titulo = titulo;
  return (
    <section className="seccion seccion-premios" aria-labelledby="premios-titulo">
      <Titulo id="premios-titulo">Premios</Titulo>
      <ul className="premios">
        {premios.map((p) => (
          <li key={p.nombre}>
            <span className="premio-anio">{p.anio}</span>
            <span className="premio-nombre">{p.nombre}</span>
            <span className="premio-detalle">{p.detalle}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Cita() {
  return (
    <figure className="cita">
      <blockquote>
        <p>{cita.texto}</p>
      </blockquote>
      <figcaption>{cita.autor}</figcaption>
    </figure>
  );
}

// ——— Contacto ———

export function SeccionContacto({ completa = false }) {
  const Titulo = completa ? 'h1' : 'h2';
  const correo = (valor, texto) =>
    valor ? <a href={`mailto:${valor}`}>{valor}</a> : <span className="pendiente">{texto}</span>;
  return (
    <section className="seccion seccion-contacto" aria-labelledby="contacto-titulo">
      <header className="seccion-cabeza">
        <Titulo id="contacto-titulo">Contacto</Titulo>
        <p>Para entrevistas, presentaciones, derechos y traducciones.</p>
      </header>
      <div className="contacto-bloques">
        <div>
          <h3>Agencia literaria</h3>
          <p>Derechos de traducción, cine y series.</p>
          <p>{correo(contacto.agencia, 'Falta el correo de la agencia')}</p>
        </div>
        <div>
          <h3>Prensa</h3>
          <p>Entrevistas y pedidos de fotos.</p>
          <p>{correo(contacto.prensa, 'Falta el correo de prensa')}</p>
        </div>
        <div>
          <h3>Editoriales</h3>
          <ul className="editoriales">
            <li><a href="https://www.anagrama-ed.es/autor/enriquez-mariana-1418">Anagrama</a>, en castellano</li>
            <li><a href="https://www.penguinrandomhouse.com/authors/2136029/mariana-enriquez/">Hogarth</a>, en inglés (Estados Unidos)</li>
            <li><a href="https://granta.com/">Granta</a>, en inglés (Reino Unido)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// ——— Páginas que son una sola sección ———

export function PaginaAdaptaciones() {
  return <SeccionAdaptaciones completa />;
}

export function PaginaIlustrados() {
  return <SeccionIlustrados completa />;
}

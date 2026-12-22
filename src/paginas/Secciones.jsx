import Presencia from '../componentes/Presencia.jsx';
import Tapa from '../componentes/Tapa.jsx';
import Trailer from '../componentes/Trailer.jsx';
import { libroPorSlug } from '../datos/libros.js';
import { adaptaciones, ilustrados, premios } from '../datos/obra-ajena.js';
import { contacto } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

// Las páginas enteras de adaptaciones, ilustrados y contacto, y las piezas que comparten con el
// inicio y la biografía. El inicio, que muestra un adelanto de cada una, está en Inicio.jsx.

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

export function PaginaAdaptaciones() {
  const [serie, ...peliculas] = adaptaciones;
  return (
    <section className="seccion seccion-adaptaciones" aria-labelledby="adaptaciones-titulo">
      <header className="seccion-cabeza">
        <h1 id="adaptaciones-titulo">Adaptaciones</h1>
        <p>Sus cuentos en Netflix y en el cine.</p>
      </header>

      <article className="serie serie-completa" aria-labelledby="serie-titulo">
        <Trailer id={serie.youtube} titulo={serie.titulo} />
        <div className="serie-texto">
          <p className="serie-donde">Serie de {serie.direccion} en {serie.donde}</p>
          <h2 id="serie-titulo">{serie.titulo}</h2>
          <p className="serie-sinopsis">{serie.sinopsis}</p>
          <a className="boton" href={serie.enlace}>Ver en Netflix</a>
        </div>
        <Ficha
          filas={[
            ['Formato', serie.formato],
            ['Estreno', serie.estreno],
            ['Guion', serie.guion],
            ['Con', serie.elenco.join(', ')],
            ['Basada en', <>{listaCuentos(serie.basada)}, de <a href={enlace(`libros/${serie.libro}`)}>Un lugar soleado para gente sombría</a> y <a href={enlace('libros/los-peligros-de-fumar-en-la-cama')}>Los peligros de fumar en la cama</a></>],
          ]}
        />
      </article>

      <ul className="peliculas">
        {peliculas.map((p) => {
          const libro = libroPorSlug(p.libro);
          return (
            <li key={p.slug} className="pelicula con-presencia">
              {p.slug === 'la-virgen-de-la-tosquera' && <Presencia tipo="velas" x={88} />}
              <span className="pelicula-anio">{p.anio}</span>
              <div className="pelicula-texto">
                <h2>{p.titulo}</h2>
                <p>{p.sinopsis}</p>
                <Ficha
                  filas={[
                    ['Formato', p.formato],
                    ['Dirección', p.direccion],
                    ['Con', p.elenco?.join(', ')],
                    ['Recorrido', p.estreno],
                    ['Basada en', <>{p.novela ? 'Su primera novela,' : `${listaCuentos(p.basada)}, de`} <a href={enlace(`libros/${libro.slug}`)}>{libro.titulo}</a></>],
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

// Un panel con la tapa y los colores del libro. Lo que va adentro se lee debajo del estilo.
// `Titulo` es h3 en el inicio, debajo del h2 de la sección, y h2 en la página de ilustrados.
export function PanelIlustrado({ ilustrado, children, Titulo = 'h3' }) {
  const libro = libroPorSlug(ilustrado.libro);
  return (
    <article className={`ilustrado ilustrado-${libro.slug} con-presencia`}>
      {libro.slug === 'el-ano-de-la-rata' && <Presencia tipo="polillas" x={82} cuantas={3} />}
      <a className="ilustrado-tapa" href={enlace(`libros/${libro.slug}`)} tabIndex={-1} aria-hidden="true">
        <Tapa libro={libro} />
      </a>
      <div className="ilustrado-texto">
        <Titulo>{ilustrado.ilustrador}</Titulo>
        <p className="ilustrado-libro">
          <a href={enlace(`libros/${libro.slug}`)}>{libro.titulo}{libro.subtitulo ? `. ${libro.subtitulo}` : ''}</a>, {ilustrado.anio}
        </p>
        <p>{ilustrado.estilo}</p>
        {children}
      </div>
    </article>
  );
}

function Paleta({ colores, libro }) {
  return (
    <ul className="paleta" aria-label={`Colores de la tapa de ${libro}`}>
      {colores.map((c) => (
        <li key={c} style={{ '--muestra': c }} title={c}>
          <span className="sr">{c}</span>
        </li>
      ))}
    </ul>
  );
}

export function PaginaIlustrados() {
  return (
    <section className="seccion seccion-ilustrados" aria-labelledby="ilustrados-titulo">
      <header className="seccion-cabeza">
        <h1 id="ilustrados-titulo">Sus cuentos, dibujados</h1>
        <p>
          Cuatro artistas pusieron imágenes a su terror. Cada panel lleva los colores de su libro, medidos sobre la tapa:
          de ahí sale también el negro, el hueso y el rojo de este sitio.
        </p>
      </header>
      <ul className="ilustrados">
        {ilustrados.map((il) => (
          <li key={il.ilustrador}>
            <PanelIlustrado ilustrado={il} Titulo="h2">
              <Paleta colores={il.paleta} libro={libroPorSlug(il.libro).titulo} />
            </PanelIlustrado>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ——— Premios ———

export function ListaPremios({ lista }) {
  return (
    <ul className="premios">
      {lista.map((p) => (
        <li key={p.nombre}>
          <span className="premio-anio">{p.anio}</span>
          <span className="premio-nombre">{p.nombre}</span>
          <span className="premio-detalle">{p.detalle}</span>
        </li>
      ))}
    </ul>
  );
}

export function Premios() {
  return (
    <section className="seccion seccion-premios" aria-labelledby="premios-titulo">
      <h2 id="premios-titulo">Premios</h2>
      <ListaPremios lista={premios} />
    </section>
  );
}

// ——— Contacto ———

export function PaginaContacto() {
  const correo = (valor, texto) =>
    valor ? <a href={`mailto:${valor}`}>{valor}</a> : <span className="pendiente">{texto}</span>;
  return (
    <section className="seccion seccion-contacto" aria-labelledby="contacto-titulo">
      <header className="seccion-cabeza">
        <h1 id="contacto-titulo">Contacto</h1>
        <p>Para entrevistas, presentaciones, derechos y traducciones.</p>
      </header>
      <div className="contacto-bloques">
        <div>
          <h2>Agencia literaria</h2>
          <p>Derechos de traducción, cine y series.</p>
          <p className="contacto-agencia">
            <a href={contacto.agencia.web}>{contacto.agencia.nombre}</a>, en {contacto.agencia.lugar}
          </p>
          {contacto.agencia.correo && <p>{correo(contacto.agencia.correo)}</p>}
        </div>
        <div>
          <h2>Prensa</h2>
          <p>Entrevistas y pedidos de fotos.</p>
          <p>{correo(contacto.prensa, 'Falta el correo de prensa')}</p>
        </div>
        <div>
          <h2>Editoriales</h2>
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

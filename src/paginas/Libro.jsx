import Presencia from '../componentes/Presencia.jsx';
import Tapa from '../componentes/Tapa.jsx';
import { TIPOS, porAnio } from '../datos/libros.js';
import { lectura } from '../datos/lectura.js';
import { adaptaciones, ilustrados } from '../datos/obra-ajena.js';
import { enlace } from '../ruta.js';

// Qué aparece en la tapa de algunos libros. Las velas, arriba; las polillas, al costado, para no tapar el nombre.
const presencias = {
  'las-cosas-que-perdimos-en-el-fuego': { tipo: 'velas', x: 64 },
  'los-peligros-de-fumar-en-la-cama': { tipo: 'velas', x: 64, cuantas: 2 },
  'un-lugar-soleado-para-gente-sombria': { tipo: 'polillas', costado: true, x: 78, cuantas: 2 },
  'el-ano-de-la-rata': { tipo: 'polillas', costado: true, x: 58 },
};

// Ficha de un libro, con la idea de stephenking.com: la tapa nítida sobre la misma tapa
// agrandada y desenfocada.
export default function Libro({ libro }) {
  const i = porAnio.findIndex((l) => l.slug === libro.slug);
  const anterior = porAnio[i + 1];
  const siguiente = porAnio[i - 1];
  const adaptacion = adaptaciones.find((a) => a.slug === libro.adaptacion);
  const ilustrado = ilustrados.find((il) => il.libro === libro.slug);

  return (
    <article className="libro" aria-labelledby="libro-titulo">
      {libro.tapa && (
        <div className="libro-fondo" style={{ backgroundImage: `url("${libro.tapa}")` }} aria-hidden="true" />
      )}
      <div className="libro-cuerpo">
        <p className="libro-volver">
          <a href={enlace('libros')}>Todos los libros</a>
        </p>
        <header className="libro-cabeza">
          <h1 id="libro-titulo">{libro.titulo}</h1>
          {libro.subtitulo && <p className="libro-subtitulo">{libro.subtitulo}</p>}
          <p className="libro-tipo">
            {TIPOS[libro.tipo].singular}, {libro.anio}
          </p>
        </header>
        <div className="libro-tapa con-presencia">
          <Tapa libro={libro} carga="eager" />
          {presencias[libro.slug] && <Presencia {...presencias[libro.slug]} />}
        </div>
        <div className="libro-texto">
          {libro.sinopsis.map((p) => <p key={p.slice(0, 24)} className="libro-sinopsis">{p}</p>)}

          {libro.cuentos && (
            <section className="libro-cuentos" aria-labelledby="cuentos-titulo">
              <h2 id="cuentos-titulo">{libro.cuentosParcial ? 'Algunos de sus cuentos' : 'Cuentos'}</h2>
              <ul>
                {libro.cuentos.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </section>
          )}

          <dl className="ficha">
            <div>
              <dt>Editorial</dt>
              <dd>{libro.editorial}</dd>
            </div>
            {libro.ilustrador && (
              <div>
                <dt>Ilustraciones</dt>
                <dd><a href={enlace('ilustrados')}>{libro.ilustrador}</a></dd>
              </div>
            )}
            {libro.paginas && (
              <div>
                <dt>Páginas</dt>
                <dd>{libro.paginas}</dd>
              </div>
            )}
            {libro.ingles && (
              <div>
                <dt>En inglés</dt>
                <dd><i lang="en">{libro.ingles.titulo}</i> ({libro.ingles.anio}), traducción de Megan McDowell</dd>
              </div>
            )}
            {libro.premios && (
              <div>
                <dt>Premios</dt>
                <dd>{libro.premios.join('. ')}.</dd>
              </div>
            )}
            {adaptacion && (
              <div>
                <dt>Adaptación</dt>
                <dd>
                  <a href={enlace('adaptaciones')}>{adaptacion.titulo}</a>, {adaptacion.formato.split(',')[0].toLowerCase()} de {adaptacion.anio}
                  {adaptacion.direccion ? `, de ${adaptacion.direccion}` : ''}
                </dd>
              </div>
            )}
          </dl>

          {ilustrado && (
            <ul className="paleta paleta-libro" aria-label={`Colores de la tapa, según ${ilustrado.ilustrador}`}>
              {ilustrado.paleta.map((c) => (
                <li key={c} style={{ '--muestra': c }} title={c}><span className="sr">{c}</span></li>
              ))}
            </ul>
          )}

          <div className="libro-acciones">
            {libro.enlace && (
              <a className="boton" href={libro.enlace}>Ver en la editorial</a>
            )}
            {lectura.libro === libro.slug && (
              <a className="enlace-fuerte" href={enlace('leer')}>{lectura.boton}</a>
            )}
          </div>
        </div>
      </div>

      <nav className="libro-vecinos" aria-label="Otros libros">
        {anterior ? (
          <a href={enlace(`libros/${anterior.slug}`)} rel="prev">
            <span>Anterior</span> {anterior.titulo}
          </a>
        ) : <span />}
        {siguiente && (
          <a href={enlace(`libros/${siguiente.slug}`)} rel="next">
            <span>Siguiente</span> {siguiente.titulo}
          </a>
        )}
      </nav>
    </article>
  );
}

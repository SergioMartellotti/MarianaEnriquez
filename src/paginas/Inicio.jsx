import Presencia from '../componentes/Presencia.jsx';
import RetratoPuntos from '../componentes/RetratoPuntos.jsx';
import Tapa from '../componentes/Tapa.jsx';
import Trailer from '../componentes/Trailer.jsx';
import Xerox from '../componentes/Xerox.jsx';
import { TIPOS, libroPorSlug } from '../datos/libros.js';
import { adaptaciones, ilustrados, premios } from '../datos/obra-ajena.js';
import { cita, fotos, inicio, retratos } from '../datos/sitio.js';
import { enlace } from '../ruta.js';
import { ListaPremios, PanelIlustrado } from './Secciones.jsx';

// El inicio es un pantallazo: de cada tema muestra una sola cosa e invita a su página, donde está
// todo. Qué se muestra se elige en `inicio`, en datos/sitio.js.

// Portada como el frente de una remera de banda: el nombre arriba y, debajo, su retrato hecho de
// puntos sueltos. Al pasar el puntero los puntos se corren, chocan y vuelven.
function Portada() {
  const bajar = () => document.getElementById('libros')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section className="portada" aria-labelledby="portada-nombre">
      <RetratoPuntos {...retratos.pentagrama} className="portada-marco" />
      <h1 id="portada-nombre" className="portada-nombre">
        <span>Mariana</span> <span>Enriquez</span>
      </h1>
      <div className="portada-pie">
        <div className="portada-izquierda">
          <p className="portada-oficio">Escritora. Buenos Aires, 1973.</p>
          <button type="button" className="portada-bajar" onClick={bajar}>
            Bajar es lo peor
            <span className="sr"> (ir a los libros)</span>
          </button>
        </div>
        <a className="portada-aviso" href={enlace('adaptaciones')}>
          <span className="portada-aviso-titulo">Mis muertos tristes</span>
          La serie de Pablo Larraín basada en sus cuentos ya está en Netflix. Ver el tráiler
        </a>
      </div>
    </section>
  );
}

function Destacado({ libro }) {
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
      </div>
    </article>
  );
}

function Libros() {
  return (
    <section id="libros" className="seccion seccion-libros" aria-labelledby="libros-titulo">
      <header className="seccion-cabeza">
        <h2 id="libros-titulo">Libros</h2>
        <p>Novelas, cuentos y crónicas, de 1995 a hoy. Traducidos a más de treinta idiomas.</p>
      </header>
      <div className="con-presencia">
        <Destacado libro={libroPorSlug(inicio.destacado)} />
        <Presencia tipo="sentada" x={52} />
      </div>
      <ul className="estante">
        {inicio.estante.map(libroPorSlug).map((libro) => (
          <li key={libro.slug}>
            <a href={enlace(`libros/${libro.slug}`)}>
              <span className="estante-tapa">
                <Tapa libro={libro} />
              </span>
              <span className="estante-titulo">{libro.titulo}</span>
              <span className="estante-dato">
                {TIPOS[libro.tipo].singular}, {libro.anio}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="invitacion">
        <a className="boton" href={enlace('libros')}>Ver todos los libros</a>
      </p>
    </section>
  );
}

function Adaptaciones() {
  const [serie, ...peliculas] = adaptaciones;
  return (
    <section className="seccion seccion-adaptaciones" aria-labelledby="adaptaciones-titulo">
      <header className="seccion-cabeza">
        <h2 id="adaptaciones-titulo">Adaptaciones</h2>
        <p>Sus cuentos en Netflix y en el cine.</p>
      </header>
      <article className="serie" aria-labelledby="serie-titulo">
        <div className="con-presencia">
          <Trailer id={serie.youtube} titulo={serie.titulo} />
          <Presencia tipo="asomada" x={74} />
        </div>
        <div className="serie-texto">
          <p className="serie-donde">Serie de {serie.direccion} en {serie.donde}</p>
          <h3 id="serie-titulo">{serie.titulo}</h3>
          <p className="serie-sinopsis">{serie.resumen}</p>
          <p className="serie-tambien">En cine, {peliculas.map((p) => p.titulo).join(' y ')}.</p>
          <a className="boton" href={enlace('adaptaciones')}>Ver las adaptaciones</a>
        </div>
      </article>
    </section>
  );
}

function Ilustrados() {
  const elegido = ilustrados.find((il) => il.libro === inicio.ilustrado);
  const otros = ilustrados.filter((il) => il !== elegido).map((il) => il.ilustrador);
  return (
    <section className="seccion seccion-ilustrados" aria-labelledby="ilustrados-titulo">
      <header className="seccion-cabeza">
        <h2 id="ilustrados-titulo">Sus cuentos, dibujados</h2>
        <p>Cuatro artistas pusieron imágenes a su terror.</p>
      </header>
      <PanelIlustrado ilustrado={elegido}>
        <p>También la ilustraron {otros.slice(0, -1).join(', ')} y {otros.at(-1)}.</p>
        <a className="boton" href={enlace('ilustrados')}>Ver los libros ilustrados</a>
      </PanelIlustrado>
    </section>
  );
}

function Biografia() {
  const { calaveras } = fotos;
  return (
    <section className="seccion fanzine con-presencia" aria-labelledby="bio-titulo">
      <Presencia tipo="tres" x={78} />
      <div className="fanzine-hoja">
        <h2 id="bio-titulo">Biografía</h2>
        <figure className="fanzine-foto">
          <Xerox
            src={calaveras.src}
            alt={calaveras.alt}
            ancho={420}
            tinta="#0d0c0b"
            papel={null}
            negro={0.1}
            blanco={0.78}
            gamma={1.15}
            recorte={[0.08, 0.04, 0.84, 0.7]}
          />
          <figcaption>
            {calaveras.lugar}. Foto de {calaveras.autor}.
          </figcaption>
        </figure>
        <div className="fanzine-texto">
          <p>
            Nació en Buenos Aires en 1973 y creció en Valentín Alsina, en el conurbano sur, entre las supersticiones
            correntinas de una abuela y el anticlericalismo gallego de la otra.
          </p>
          <p>
            Sus cuentos y novelas cruzan el terror con la historia argentina: los desaparecidos, las crisis, los santos
            paganos y los fantasmas de todos los días.
          </p>
          <a className="boton" href={enlace('biografia')}>Leer la biografía</a>
        </div>
      </div>
    </section>
  );
}

function Premios() {
  return (
    <section className="seccion seccion-premios" aria-labelledby="premios-titulo">
      <h2 id="premios-titulo">Premios</h2>
      <ListaPremios lista={premios.filter((p) => p.principal)} />
      <a className="enlace-fuerte" href={enlace('biografia')}>Ver todos los premios</a>
    </section>
  );
}

function Cita() {
  return (
    <figure className="cita">
      <RetratoPuntos {...retratos.rulos} className="cita-marco" lado={1.2} polvo={0.001} semilla={19} />
      <blockquote>
        <p>{cita.texto}</p>
      </blockquote>
      <figcaption>{cita.autor}</figcaption>
    </figure>
  );
}

function Contacto() {
  return (
    <section className="seccion seccion-contacto" aria-labelledby="contacto-titulo">
      <header className="seccion-cabeza">
        <h2 id="contacto-titulo">Contacto</h2>
        <p>
          Entrevistas, presentaciones, derechos y traducciones.
          <br />
          <a className="enlace-fuerte" href={enlace('contacto')}>Ver a quién escribir</a>
        </p>
      </header>
    </section>
  );
}

export default function Inicio() {
  return (
    <>
      <Portada />
      <Libros />
      <Adaptaciones />
      <Ilustrados />
      <Biografia />
      <Premios />
      <Cita />
      <Contacto />
    </>
  );
}

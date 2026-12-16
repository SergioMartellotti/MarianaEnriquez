import Xerox from '../componentes/Xerox.jsx';
import { fotos } from '../datos/sitio.js';
import { enlace } from '../ruta.js';
import { Premios } from './Secciones.jsx';

// Biografía completa, impresa como un fanzine fotocopiado: papel gris, tóner negro.
// Fuentes: Anagrama, Wikipedia y entrevistas (Infobae, La Voz de Galicia, Rolling Stone).
const bio = [
  {
    titulo: 'Valentín Alsina, La Plata',
    parrafos: [
      'Mariana Enriquez nació en Buenos Aires el 6 de diciembre de 1973 y creció en Valentín Alsina, en el partido de Lanús. Su familia junta gente de Corrientes, Misiones, Paraguay y Galicia. Su abuela Hilda, correntina, le contaba las supersticiones de su provincia; su abuela Carmen, gallega, era anticlerical y muy racional.',
      'A fines de los ochenta la familia se mudó a La Plata. Ahí llegaron Stephen King, Lovecraft, el rock y la escena punk. Estudió Periodismo y Comunicación Social en la Universidad Nacional de La Plata.',
    ],
  },
  {
    titulo: 'Bajar es lo peor',
    parrafos: [
      'Escribió su primera novela a los diecinueve años. Bajar es lo peor salió en 1995, cuando tenía veintiuno, se volvió un libro de culto y en 2002 llegó al cine. Después vinieron Cómo desaparecer completamente (2004), los cuentos de Los peligros de fumar en la cama (2009) y la nouvelle Chicos que vuelven (2010).',
      'En paralelo hizo carrera en el periodismo: fue subeditora de Radar, el suplemento cultural de Página/12, y escribió en Rolling Stone, Anfibia, TXT y La Mano, casi siempre sobre rock y cultura popular. Ese trabajo está reunido en El otro lado (2020). También escribió un libro de amor a Suede, la banda británica que la acompaña desde la adolescencia.',
    ],
  },
  {
    titulo: 'Terror argentino',
    parrafos: [
      'Con Las cosas que perdimos en el fuego (2016) su nombre empezó a circular en el mundo. Sus cuentos sacan el horror de lo cotidiano y de la historia del país: los desaparecidos de la dictadura, la pobreza del conurbano, las crisis económicas, los santos paganos, las casas abandonadas, los chicos perdidos.',
      'Nuestra parte de noche (2019), una novela de casi setecientas páginas sobre una sociedad secreta que invoca a la Oscuridad, ganó el Premio Herralde y el de la Crítica. En 2024 publicó Un lugar soleado para gente sombría, que ganó el World Fantasy Award, y en 2026 Nunca cruces ese umbral, con Santiago Caruso, y el ensayo Conversación con la oscuridad.',
      'Entre sus lecturas de cabecera están Silvina Ocampo, a quien le dedicó el perfil La hermana menor, Borges, Arlt, Puig, Onetti, Bolaño, Shirley Jackson, Faulkner y Toni Morrison. Le gustan los cementerios: los recorrió en cuatro continentes para Alguien camina sobre tu tumba.',
    ],
  },
  {
    titulo: 'Hoy',
    parrafos: [
      'Su obra está traducida a más de treinta idiomas; en inglés la traduce Megan McDowell. Sus cuentos llegaron al cine con La virgen de la tosquera, de Laura Casabé, y a Netflix con Mis muertos tristes, de Pablo Larraín. Desde 2025 vive en Tasmania, Australia, y escribe a la mañana: dice que no necesita la noche para escribir cosas oscuras.',
    ],
  },
];

export default function Biografia() {
  return (
    <div className="biografia">
      <div className="fanzine fanzine-pagina">
        <div className="fanzine-hoja">
          <h1>Biografía</h1>
          <figure className="fanzine-foto fanzine-foto-grande">
            <Xerox
              src={fotos.pensativa.src}
              alt={fotos.pensativa.alt}
              ancho={520}
              tinta="#0d0c0b"
              papel={null}
              negro={0.12}
              blanco={0.86}
              gamma={1.2}
            />
            <figcaption>{fotos.pensativa.lugar}. Foto de {fotos.pensativa.autor}.</figcaption>
          </figure>
          <div className="fanzine-texto fanzine-texto-largo">
            {bio.map((b) => (
              <section key={b.titulo}>
                <h2>{b.titulo}</h2>
                {b.parrafos.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </section>
            ))}
            <p>
              <a className="enlace-fuerte" href={enlace('libros')}>Ver todos sus libros</a>
            </p>
          </div>
        </div>
      </div>
      <Premios />
    </div>
  );
}

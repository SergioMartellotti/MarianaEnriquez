// Logotipo «a lo thrash»: letras de trazos rectos y puntas cortadas en diagonal, con una hoja
// que sale de la primera letra (arriba a la izquierda) y otra de la última (abajo a la derecha),
// como en los logos de las bandas de metal de los ochenta. Es dibujo propio, no una fuente.
//
// Cada letra se arma en una grilla de 100 de alto: la base está en y = 100 y la línea de
// mayúsculas en y = 0. Las puntas sobresalen PUNTA unidades por arriba y por abajo.

const T = 18; // grosor del trazo
const PUNTA = 10; // cuánto sobresalen las puntas
const ESPACIO = 7; // aire entre letras
const INTERLINEA = 30; // aire entre MARIANA y ENRIQUEZ

const tallo = (x) => [[x, -PUNTA], [x + T, 0], [x + T, 100], [x, 100 + PUNTA]];
const talloDerecho = (x) => [[x, 0], [x + T, -PUNTA], [x + T, 100 + PUNTA], [x, 100]];

// Bordes paralelos de las patas de la A: a qué x está el borde interno en cada altura.
const PENDIENTE_A = 42 / (100 + 2 * PUNTA + 8);
const internoA = (y) => T + 4 + (100 - y) * PENDIENTE_A;

const LETRAS = {
  M: () => ({
    ancho: 86,
    formas: [
      { puntos: tallo(0) },
      { puntos: talloDerecho(86 - T) },
      { puntos: [[15, 0], [33, 0], [43, 27], [53, 0], [71, 0], [43, 76]] },
    ],
  }),
  A: () => {
    const arriba = 56;
    const abajo = 72;
    const cima = Math.max(36, 100 - (42 - T - 4) / PENDIENTE_A);
    return {
      ancho: 84,
      formas: [
        {
          puntos: [
            [0, 100 + PUNTA], [42, -PUNTA - 8], [84, 100 + PUNTA], [84 - T - 4, 100],
            [84 - internoA(abajo), abajo], [internoA(abajo), abajo], [T + 4, 100],
          ],
          huecos: [[[internoA(arriba), arriba], [42, cima], [84 - internoA(arriba), arriba]]],
        },
      ],
    };
  },
  R: () => ({
    ancho: 68,
    formas: [
      {
        puntos: [
          [0, -PUNTA], [52, 0], [68, 14], [68, 42], [56, 54], [68, 100 + PUNTA], [48, 100],
          [36, 60], [T, 60], [T, 100], [0, 100 + PUNTA],
        ],
        huecos: [[[T, T], [46, T], [50, 22], [50, 38], [46, 42], [T, 42]]],
      },
    ],
  }),
  I: () => ({
    ancho: T,
    formas: [{ puntos: [[0, 0], [T / 2, -PUNTA - 5], [T, 0], [T, 100], [T / 2, 100 + PUNTA + 5], [0, 100]] }],
  }),
  N: () => ({
    ancho: 72,
    formas: [
      { puntos: tallo(0) },
      { puntos: talloDerecho(72 - T) },
      { puntos: [[T - 4, 0], [T + 14, 0], [72 - T + 4, 100], [72 - T - 14, 100]] },
    ],
  }),
  E: () => ({
    ancho: 58,
    formas: [
      { puntos: tallo(0) },
      { puntos: [[T, 0], [58, -PUNTA], [50, T], [T, T]] },
      { puntos: [[T, 43], [46, 43], [40, 59], [T, 59]] },
      { puntos: [[T, 100 - T], [50, 100 - T], [58, 100 + PUNTA], [T, 100]] },
    ],
  }),
  Q: () => ({
    ancho: 74,
    formas: [
      {
        puntos: [[16, 0], [58, 0], [74, 16], [74, 84], [58, 100], [16, 100], [0, 84], [0, 16]],
        huecos: [[
          [T + 6, T], [74 - T - 6, T], [74 - T, T + 6], [74 - T, 100 - T - 6],
          [74 - T - 6, 100 - T], [T + 6, 100 - T], [T, 100 - T - 6], [T, T + 6],
        ]],
      },
      { puntos: [[34, 70], [50, 62], [90, 118], [66, 106]] },
    ],
  }),
  U: () => ({
    ancho: 70,
    formas: [
      {
        puntos: [
          [0, -PUNTA], [T, 0], [T, 78], [T + 8, 100 - T], [70 - T - 8, 100 - T], [70 - T, 78],
          [70 - T, 0], [70, -PUNTA], [70, 84], [54, 100], [16, 100], [0, 84],
        ],
      },
    ],
  }),
  Z: () => ({
    ancho: 66,
    formas: [
      { puntos: [[0, -PUNTA], [66, 0], [66, T], [0, T]] },
      { puntos: [[66 - T - 12, T], [66, T], [T + 12, 100 - T], [0, 100 - T]] },
      { puntos: [[0, 100 - T], [66, 100 - T], [74, 100 + PUNTA * 0.4], [0, 100 + PUNTA]] },
    ],
  }),
};

// Hoja que sale de arriba a la izquierda de la primera letra, y su gemela girada media vuelta
// que sale de abajo a la derecha de la última.
const hojaIzquierda = (largo) => [[-largo, -PUNTA + 3], [T, -PUNTA - 3], [T, T - 6], [0, T]];
const hojaDerecha = (x, largo) => [[x - 4, 100 - T], [x + largo, 100 + 1], [x - 8, 100 + PUNTA], [x - 4, 100]];

// Todo va en un solo trazado con relleno «nonzero»: los contornos giran en sentido horario
// (así las piezas que se pisan se suman) y los huecos al revés (así se restan).
const area = (p) => p.reduce((s, [x, y], i) => {
  const [x2, y2] = p[(i + 1) % p.length];
  return s + x * y2 - x2 * y;
}, 0);
const orientar = (p, horario) => ((area(p) > 0) === horario ? p : [...p].reverse());
const ruta = (puntos) => `M${puntos.map(([x, y]) => `${+x.toFixed(2)} ${+y.toFixed(2)}`).join('L')}Z`;

function armarLinea(texto, x0, y0) {
  let x = x0;
  const caminos = [];
  [...texto].forEach((letra, i) => {
    const { ancho, formas } = LETRAS[letra]();
    formas.forEach(({ puntos, huecos = [] }) => {
      const mover = (p) => p.map(([px, py]) => [px + x, py + y0]);
      caminos.push(ruta(orientar(mover(puntos), true)));
      huecos.forEach((h) => caminos.push(ruta(orientar(mover(h), false))));
    });
    x += ancho + (i < texto.length - 1 ? ESPACIO : 0);
  });
  return { caminos, ancho: x - x0 };
}

function armarLogotipo({ hojas, enUnaLinea }) {
  const largo = hojas ? 92 : 0;
  if (enUnaLinea) {
    const primera = armarLinea('MARIANA', 0, 0);
    const corrida = primera.ancho + 34;
    const segunda = armarLinea('ENRIQUEZ', corrida, 0);
    return {
      caminos: [...primera.caminos, ...segunda.caminos],
      caja: [-2, -PUNTA - 10, corrida + segunda.ancho + 6, 100 + 2 * PUNTA + 18],
    };
  }
  const primera = armarLinea('MARIANA', 0, 0);
  const altoLinea = 100 + 2 * PUNTA + INTERLINEA;
  const segunda = armarLinea('ENRIQUEZ', 0, altoLinea);
  const ancho = Math.max(primera.ancho, segunda.ancho);
  const caminos = [...primera.caminos, ...segunda.caminos];
  if (hojas) {
    caminos.push(ruta(orientar(hojaIzquierda(largo), true)));
    caminos.push(ruta(orientar(hojaDerecha(segunda.ancho, largo).map(([x, y]) => [x, y + altoLinea]), true)));
  }
  return { caminos, caja: [-largo - 4, -PUNTA - 10, ancho + 2 * largo + 8, altoLinea + 100 + 2 * PUNTA + 22] };
}

const COMPLETO = armarLogotipo({ hojas: true });
const UNA_LINEA = armarLogotipo({ enUnaLinea: true });

// variante: «completo» (dos líneas con hojas, para la portada) o «linea» (encabezado y pie).
export default function Logotipo({ variante = 'completo', className = '', titulo = 'Mariana Enriquez', sombra = false }) {
  const { caminos, caja } = variante === 'linea' ? UNA_LINEA : COMPLETO;
  const trazo = caminos.join('');
  return (
    <svg
      className={`logotipo logotipo-${variante} ${className}`}
      viewBox={caja.join(' ')}
      role={titulo ? 'img' : undefined}
      aria-label={titulo || undefined}
      aria-hidden={titulo ? undefined : 'true'}
      focusable="false"
    >
      {sombra && <path className="logotipo-sombra" d={trazo} transform="translate(5 6)" />}
      <path className="logotipo-tinta" d={trazo} />
    </svg>
  );
}

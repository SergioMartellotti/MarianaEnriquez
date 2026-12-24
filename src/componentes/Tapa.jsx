import { useState } from 'react';
import { tapaChica } from '../datos/libros.js';

// Tapa de un libro. Viene en dos tamaños y el navegador elige según `lugar`, el ancho que va a
// ocupar (el atributo `sizes`): la chica es para las listas. Con las medidas se le guarda el espacio
// mientras carga, así el texto de al lado no salta.
//
// Si no hay imagen (o no carga), se arma una tapa tipográfica fotocopiada, como la de un fanzine o
// un casete pirata: así ningún libro queda con un hueco.
export default function Tapa({ libro, className = '', carga = 'lazy', lugar = '(max-width: 820px) 90vw, 560px' }) {
  // Si falla la chica se prueba solo con la grande, y si tampoco está, va la tipográfica.
  const [fallos, setFallos] = useState(0);
  const { tapa, medidas, titulo, subtitulo, editorial, anio } = libro;

  if (!tapa || fallos > 1) {
    return (
      <span className={`tapa tapa-tipografica ${className}`} role="img" aria-label={`Tapa de ${titulo}`}>
        <span className="tapa-tipografica-autora">Mariana Enriquez</span>
        <span className="tapa-tipografica-titulo">{titulo}</span>
        {subtitulo && <span className="tapa-tipografica-sub">{subtitulo}</span>}
        <span className="tapa-tipografica-pie">
          {editorial.split(' (')[0].split(' y ')[0]}, {anio}
        </span>
      </span>
    );
  }

  const [ancho, alto] = medidas;
  return (
    <img
      className={`tapa ${libro.apaisada ? 'tapa-apaisada' : ''} ${className}`}
      src={tapa}
      srcSet={fallos ? undefined : `${tapaChica(libro)} 240w, ${tapa} ${ancho}w`}
      sizes={fallos ? undefined : lugar}
      width={ancho}
      height={alto}
      style={{ '--proporcion': ancho / alto }}
      alt={`Tapa de ${titulo}`}
      loading={carga}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFallos((n) => n + 1)}
    />
  );
}

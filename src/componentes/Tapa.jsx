import { useState } from 'react';

// Tapa de un libro. Si no hay imagen (o no carga), se arma una tapa tipográfica en tinta y hueso,
// como la etiqueta de un casete pirata: así ningún libro queda con un hueco.
export default function Tapa({ libro, className = '', carga = 'lazy' }) {
  const [fallo, setFallo] = useState(false);
  const { tapa, titulo, subtitulo, editorial, anio } = libro;

  if (!tapa || fallo) {
    return (
      <span className={`tapa tapa-tipografica ${className}`} role="img" aria-label={`Tapa de ${titulo}`}>
        <span className="tapa-tipografica-autora">Mariana Enriquez</span>
        <span className="tapa-tipografica-titulo">{titulo}</span>
        {subtitulo && <span className="tapa-tipografica-sub">{subtitulo}</span>}
        <span className="tapa-tipografica-pie">
          {editorial.split(' (')[0].split(' · ')[0]}, {anio}
        </span>
      </span>
    );
  }

  return (
    <img
      className={`tapa ${libro.apaisada ? 'tapa-apaisada' : ''} ${className}`}
      src={tapa}
      alt={`Tapa de ${titulo}`}
      loading={carga}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFallo(true)}
    />
  );
}

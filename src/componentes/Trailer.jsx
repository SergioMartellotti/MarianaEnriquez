import { useState } from 'react';

// Tráiler de YouTube que no carga nada de YouTube hasta que se lo pide: primero se ve la imagen
// del video (pasada a blanco y negro) y un botón; al tocarlo aparece el reproductor.
export default function Trailer({ id, titulo }) {
  const [activo, setActivo] = useState(false);

  if (activo) {
    return (
      <div className="trailer">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=es`}
          title={`Tráiler de ${titulo}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="trailer">
      <img
        className="trailer-imagen"
        src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
        alt=""
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
        }}
      />
      <button type="button" className="trailer-boton" onClick={() => setActivo(true)}>
        <span className="trailer-triangulo" aria-hidden="true" />
        <span>
          Ver el tráiler<span className="sr"> de {titulo}</span>
        </span>
      </button>
    </div>
  );
}

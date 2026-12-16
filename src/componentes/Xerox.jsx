import { useEffect, useState } from 'react';

// Convierte una foto en «fotocopia»: blanco y negro de un solo bit, tramado como las fotocopias
// de fanzine (difusión de Atkinson). Con `rojo`, los rojos intensos (el labial de la portada)
// quedan en color y todo lo demás pasa a tinta.
//
// La foto se procesa en el navegador. Si el servidor de la imagen no permite leerla (CORS),
// se muestra la foto original con un filtro de contraste, sin romper nada.
// Cuando las fotos estén en /public se puede procesar una sola vez al publicar.

const cache = new Map();

function cargar(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

const hexARgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

function esRojo(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max < 90 || max !== r) return false;
  const sat = (max - min) / max;
  if (sat < 0.6) return false;
  const tono = ((g - b) / (max - min)) * 60; // entre -60 y 60 cuando el rojo manda
  return tono > -22 && tono < 16;
}

async function procesar(src, { ancho, negro, blanco, gamma, tinta, papel, rojo, recorte }) {
  const img = await cargar(src);
  const [rx, ry, rw, rh] = recorte ?? [0, 0, 1, 1];
  const sx = rx * img.naturalWidth;
  const sy = ry * img.naturalHeight;
  const sw = rw * img.naturalWidth;
  const sh = rh * img.naturalHeight;
  const w = Math.round(ancho);
  const h = Math.round((ancho * sh) / sw);
  const lienzo = document.createElement('canvas');
  lienzo.width = w;
  lienzo.height = h;
  const ctx = lienzo.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  const datos = ctx.getImageData(0, 0, w, h); // falla acá si la imagen no permite CORS
  const p = datos.data;

  const luz = new Float32Array(w * h);
  const base = new Float32Array(w * h);
  const mascara = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = p[i * 4];
    const g = p[i * 4 + 1];
    const b = p[i * 4 + 2];
    let l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    l = Math.min(1, Math.max(0, (l - negro) / (blanco - negro)));
    luz[i] = Math.pow(l, gamma) * 255;
    base[i] = luz[i];
    if (rojo && esRojo(r, g, b)) mascara[i] = 1;
  }

  // Difusión de Atkinson: reparte solo 6/8 del error, por eso las luces y las sombras se «queman»
  // como en una fotocopia gastada.
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const viejo = luz[i];
      const nuevo = viejo < 128 ? 0 : 255;
      luz[i] = nuevo;
      const e = (viejo - nuevo) / 8;
      if (x + 1 < w) luz[i + 1] += e;
      if (x + 2 < w) luz[i + 2] += e;
      if (y + 1 < h) {
        if (x > 0) luz[i + w - 1] += e;
        luz[i + w] += e;
        if (x + 1 < w) luz[i + w + 1] += e;
      }
      if (y + 2 < h) luz[i + 2 * w] += e;
    }
  }

  const colorTinta = tinta ? [...hexARgb(tinta), 255] : [0, 0, 0, 0];
  const colorPapel = papel ? [...hexARgb(papel), 255] : [0, 0, 0, 0];
  const colorRojo = rojo ? [...hexARgb(rojo), 255] : null;
  for (let i = 0; i < w * h; i++) {
    let c = luz[i] > 127 ? colorPapel : colorTinta;
    // El rojo va pleno: solo las sombras más hondas del labial quedan en tinta.
    if (colorRojo && mascara[i]) c = base[i] > 22 ? colorRojo : colorTinta;
    p.set(c, i * 4);
  }
  ctx.putImageData(datos, 0, 0);
  const blob = await new Promise((resolve) => lienzo.toBlob(resolve, 'image/png'));
  return { url: URL.createObjectURL(blob), w, h };
}

export default function Xerox({
  src,
  alt,
  className = '',
  ancho = 640,
  negro = 0.08,
  blanco = 0.85,
  gamma = 1,
  tinta = null, // color de los puntos oscuros; null = transparente
  papel = '#ece6da', // color de los puntos claros; null = transparente
  rojo = null, // color para los rojos intensos; null = sin color
  recorte = null, // [x, y, ancho, alto] en proporciones de la foto
  alListo,
}) {
  const clave = JSON.stringify([src, ancho, negro, blanco, gamma, tinta, papel, rojo, recorte]);
  const [resultado, setResultado] = useState(() => cache.get(clave) ?? null);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    let vivo = true;
    if (cache.has(clave)) {
      setResultado(cache.get(clave));
      return undefined;
    }
    procesar(src, { ancho, negro, blanco, gamma, tinta, papel, rojo, recorte })
      .then((r) => {
        cache.set(clave, r);
        if (vivo) setResultado(r);
      })
      .catch(() => vivo && setFallo(true));
    return () => {
      vivo = false;
    };
  }, [clave]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (resultado || fallo) alListo?.();
  }, [resultado, fallo]); // eslint-disable-line react-hooks/exhaustive-deps

  if (fallo) {
    return <img className={`xerox xerox-respaldo ${className}`} src={src} alt={alt} />;
  }
  if (!resultado) {
    return <span className={`xerox xerox-cargando ${className}`} role="img" aria-label={alt} />;
  }
  return (
    <img className={`xerox ${className}`} src={resultado.url} alt={alt} width={resultado.w} height={resultado.h} />
  );
}

import { useEffect, useState } from 'react';

// Rutas con «#» para que funcione en GitHub Pages sin configuración extra:
//   #/agenda   #/proyectos/malena-azul   #/videos?v=CÓDIGO&c=armonia
const leer = () => {
  const crudo = window.location.hash.replace(/^#\/?/, '');
  const [camino, consulta = ''] = crudo.split('?');
  const [pagina = '', sub = ''] = camino.split('/');
  return { pagina, sub, params: new URLSearchParams(consulta), crudo };
};

export function useRuta() {
  const [ruta, setRuta] = useState(leer);
  useEffect(() => {
    const cambiar = () => setRuta(leer());
    window.addEventListener('hashchange', cambiar);
    return () => window.removeEventListener('hashchange', cambiar);
  }, []);
  return ruta;
}

export const enlace = (pagina = '', params) => {
  const q = params ? `?${new URLSearchParams(params)}` : '';
  return `#/${pagina}${q}`;
};

// Cambia los parámetros sin sumar una entrada al historial ni mover el scroll.
export const reemplazarParams = (pagina, params) => {
  const limpio = Object.fromEntries(Object.entries(params).filter(([, v]) => v));
  const nuevo = enlace(pagina, Object.keys(limpio).length ? limpio : undefined);
  if (window.location.hash !== nuevo) {
    window.history.replaceState(null, '', nuevo);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
};

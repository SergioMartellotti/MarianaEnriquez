// Los relojes de una presencia, para poder cortarlos todos juntos cuando se va de la página.
export function crearTiempo() {
  const relojes = new Set();
  let cuadro = 0;

  const parar = () => {
    cancelAnimationFrame(cuadro);
    cuadro = 0;
  };
  return {
    // Devuelve cómo cancelarlo.
    luego(ms, hacer) {
      const reloj = setTimeout(() => {
        relojes.delete(reloj);
        hacer();
      }, ms);
      relojes.add(reloj);
      return () => {
        clearTimeout(reloj);
        relojes.delete(reloj);
      };
    },
    // Llama a `hacer` cada `ms`, a saltos, como una animación cuadro por cuadro.
    latir(ms, hacer) {
      parar();
      let antes = -Infinity;
      const paso = (ahora) => {
        cuadro = requestAnimationFrame(paso);
        if (ahora - antes < ms) return;
        antes = ahora;
        hacer(ahora);
      };
      cuadro = requestAnimationFrame(paso);
    },
    parar,
    cortar() {
      parar();
      relojes.forEach(clearTimeout);
      relojes.clear();
    },
  };
}

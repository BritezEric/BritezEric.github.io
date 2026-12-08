// Las barras se ven completas sin JS; con JS crecen una vez al entrar en pantalla.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const listas = document.querySelectorAll('.barras');
  document.documentElement.classList.add('preparado');
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
    }
  }, { threshold: 0.3 });
  listas.forEach((l) => obs.observe(l));
}

function elegirTema(nombre) {
  document.querySelectorAll('link[data-tema]').forEach(hoja => {
    if (hoja.dataset.tema === nombre) {
      // Los controles propios no dependen del menú nativo de temas.
      hoja.rel = 'stylesheet';
      hoja.removeAttribute('title');
      hoja.disabled = false;
    } else {
      hoja.disabled = true;
      hoja.rel = 'alternate stylesheet';
      hoja.title = hoja.dataset.tema;
    }
  });
  document.querySelectorAll('button[data-elegir]').forEach(boton => {
    boton.setAttribute('aria-pressed', String(boton.dataset.elegir === nombre));
  });
  document.getElementById('estado').textContent = 'Tema activo: ' + nombre;
}
document.querySelectorAll('button[data-elegir]').forEach(boton => {
  boton.addEventListener('click', () => elegirTema(boton.dataset.elegir));
});
elegirTema('Tienda');

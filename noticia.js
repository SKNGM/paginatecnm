document.addEventListener('DOMContentLoaded', function () {
  var page = document.body.dataset.page || 'noticia';
  var storageKey = 'noticia-contenido-' + page;
  var editables = document.querySelectorAll('[data-key]');
  var aviso = document.getElementById('aviso');
  var btnGuardar = document.getElementById('btnGuardar');
  var btnRestablecer = document.getElementById('btnRestablecer');

  function cargarGuardado() {
    var datos = {};
    try { datos = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch (e) { datos = {}; }
    editables.forEach(function (el) {
      var key = el.dataset.key;
      if (typeof datos[key] === 'string') el.innerText = datos[key];
    });
  }

  function mostrarAviso(mensaje) {
    if (!aviso) return;
    aviso.textContent = mensaje;
    aviso.classList.add('mostrar');
    window.clearTimeout(mostrarAviso._t);
    mostrarAviso._t = window.setTimeout(function () { aviso.classList.remove('mostrar'); }, 2500);
  }

  function guardarCambios() {
    var datos = {};
    editables.forEach(function (el) { datos[el.dataset.key] = el.innerText; });
    try {
      localStorage.setItem(storageKey, JSON.stringify(datos));
      mostrarAviso('Cambios guardados en este navegador ✓');
    } catch (e) {
      mostrarAviso('No se pudieron guardar los cambios en este navegador.');
    }
  }

  function restablecerContenido() {
    try { localStorage.removeItem(storageKey); } catch (e) {}
    window.location.reload();
  }

  cargarGuardado();
  if (btnGuardar) btnGuardar.addEventListener('click', guardarCambios);
  if (btnRestablecer) btnRestablecer.addEventListener('click', restablecerContenido);

  editables.forEach(function (el) {
    el.addEventListener('paste', function (e) {
      e.preventDefault();
      var texto = (e.clipboardData || window.clipboardData).getData('text/plain');
      document.execCommand('insertText', false, texto);
    });
  });
});

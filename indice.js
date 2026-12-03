/* Opción de ocultar el índice lateral para que la página ocupe todo el ancho.
   La elección se guarda en el navegador (apuntes-indice = "oculto"). */
(function () {
  'use strict';
  var D = document.documentElement, K = 'apuntes-indice';
  function leer() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function guardar(v) { try { v ? localStorage.setItem(K, v) : localStorage.removeItem(K); } catch (e) {} }
  if (leer() === 'oculto') D.setAttribute('data-sin-indice', '');

  var css = ''
    + 'html[data-sin-indice] nav.toc,html[data-sin-indice] nav.side,html[data-sin-indice] #side{display:none!important}'
    + 'html[data-sin-indice] .wrap,html[data-sin-indice] .shell,html[data-sin-indice] .layout{grid-template-columns:minmax(0,1fr)!important;max-width:min(1560px,100%)!important}'
    + 'html[data-sin-indice] .wrap>main,html[data-sin-indice] .shell>main{max-width:none!important}'
    + '.ix-oc{display:flex;align-items:center;gap:6px;width:100%;margin:0 0 10px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;'
    + 'background:var(--surface);color:var(--muted);font:600 13px/1.2 var(--display,system-ui),sans-serif;cursor:pointer;text-align:left}'
    + '.ix-oc:hover{color:var(--fg);border-color:var(--accent)}'
    + '.ix-ve{display:none;position:fixed;z-index:40;left:0;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;rotate:180deg;'
    + 'padding:14px 8px;border:1px solid var(--line);border-left:0;border-radius:10px 0 0 10px;background:var(--surface);color:var(--fg);'
    + 'font:700 13px/1 var(--display,system-ui),sans-serif;letter-spacing:.06em;cursor:pointer;box-shadow:var(--shadow)}'
    + '.ix-ve:hover{color:var(--accent)}'
    + 'html[data-sin-indice] .ix-ve{display:block}'
    + '@media (max-width:860px){.ix-oc,.ix-ve{display:none!important}}'
    + '@media print{.ix-oc,.ix-ve{display:none!important}}';
  var st = document.createElement('style'); st.id = 'indice-css'; st.textContent = css; document.head.appendChild(st);

  function poner(oculto) {
    oculto ? D.setAttribute('data-sin-indice', '') : D.removeAttribute('data-sin-indice');
    guardar(oculto ? 'oculto' : null);
  }
  function montar() {
    var toc = document.querySelector('nav.toc, nav.side, #side');
    if (!toc || document.querySelector('.ix-oc')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ix-oc';
    b.setAttribute('aria-label', 'Ocultar el índice lateral y usar todo el ancho');
    b.textContent = '« Ocultar índice';
    b.addEventListener('click', function () { poner(true); });
    toc.insertBefore(b, toc.firstChild);
    var v = document.createElement('button');
    v.type = 'button'; v.className = 'ix-ve';
    v.setAttribute('aria-label', 'Mostrar el índice lateral');
    v.textContent = '☰ Índice';
    v.addEventListener('click', function () { poner(false); });
    document.body.appendChild(v);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', montar) : montar();
})();

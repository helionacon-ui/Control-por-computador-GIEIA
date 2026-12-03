/* Selector de aspecto: clásico o minimalista, tema y fondo oscuro.
   La elección se guarda en el navegador y vale para todas las asignaturas. */
(function () {
  'use strict';
  var D = document.documentElement;
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }

  var PIEL = { clasico: 'Clásico', min: 'Minimalista', cuaderno: 'Cuaderno', poster: 'Póster', parciales: 'Dos parciales' };
  /* Pieles con la temática original: siempre en oscuro. */
  var OSCURAS = { cuaderno: 1, poster: 1, parciales: 1 };
  var TEMA = { auto: 'Automático', light: 'Claro', dark: 'Oscuro' };
  var FONDO = [
    ['calido', 'Cálido'], ['grafito', 'Grafito'], ['elevado', 'Elevado'],
    ['oled', 'Negro OLED'], ['pizarra', 'Pizarra']
  ];

  var estado = {
    piel: (function () { var p = leer('apuntes-piel'); return p && PIEL[p] && p !== 'clasico' ? p : 'clasico'; })(),
    tema: (function () { var t = leer('apuntes-tema'); return t === 'dark' || t === 'light' ? t : 'auto'; })(),
    fondo: (function () { var f = leer('apuntes-fondo'); return FONDO.some(function (x) { return x[0] === f; }) ? f : 'calido'; })()
  };

  /* Instalada como aplicación, la barra de estado toma el color del fondo de la guía. */
  function barra() {
    try {
      var c = getComputedStyle(D).getPropertyValue('--bg').trim();
      if (!c) return;
      var m = document.querySelector('meta[name="theme-color"]');
      if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
      m.setAttribute('content', c);
    } catch (e) {}
  }

  function aplicar() {
    estado.piel === 'clasico' ? D.removeAttribute('data-piel') : D.setAttribute('data-piel', estado.piel);
    if (OSCURAS[estado.piel]) D.setAttribute('data-theme', 'dark');
    else estado.tema === 'auto' ? D.removeAttribute('data-theme') : D.setAttribute('data-theme', estado.tema);
    D.setAttribute('data-fondo', estado.fondo);
    barra();
    guardar('apuntes-piel', estado.piel === 'clasico' ? null : estado.piel);
    guardar('apuntes-tema', estado.tema === 'auto' ? null : estado.tema);
    guardar('apuntes-fondo', estado.fondo);
    pintar();
  }

  /* ---------- armado ---------- */
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pl-b';
  btn.setAttribute('aria-label', 'Cambiar el aspecto de la guía');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
    '<path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>';

  var pan = document.createElement('div');
  pan.className = 'pl-p';
  pan.setAttribute('role', 'dialog');
  pan.setAttribute('aria-label', 'Aspecto de la guía');
  pan.hidden = true;

  function fila(titulo, nombre, pares, actual, cb) {
    var w = document.createElement('div');
    w.className = 'pl-f';
    var h = document.createElement('p');
    h.className = 'pl-t';
    h.textContent = titulo;
    w.appendChild(h);
    var g = document.createElement('div');
    g.className = 'pl-g';
    pares.forEach(function (par) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pl-o' + (par[0] === actual ? ' on' : '');
      b.textContent = par[1];
      b.dataset.v = par[0];
      b.setAttribute('aria-pressed', par[0] === actual ? 'true' : 'false');
      b.addEventListener('click', function () { cb(par[0]); });
      g.appendChild(b);
    });
    w.appendChild(g);
    w.dataset.k = nombre;
    return w;
  }

  function pintar() {
    pan.textContent = '';
    var tit = document.createElement('p');
    tit.className = 'pl-h';
    tit.textContent = 'Aspecto';
    pan.appendChild(tit);
    pan.appendChild(fila('Estilo', 'piel', Object.keys(PIEL).map(function (k) { return [k, PIEL[k]]; }), estado.piel,
      function (v) { estado.piel = v; aplicar(); }));
    if (!OSCURAS[estado.piel]) {
      pan.appendChild(fila('Tema', 'tema', [['auto', TEMA.auto], ['light', TEMA.light], ['dark', TEMA.dark]], estado.tema,
        function (v) { estado.tema = v; aplicar(); }));
    }
    if (estado.piel === 'min') {
      pan.appendChild(fila('Fondo oscuro', 'fondo', FONDO, estado.fondo,
        function (v) { estado.fondo = v; aplicar(); }));
    }
    var n = document.createElement('p');
    n.className = 'pl-n';
    n.textContent = OSCURAS[estado.piel]
      ? 'Cuaderno, Póster y Dos parciales usan siempre la paleta oscura original de Control por Computador.'
      : estado.piel === 'min'
        ? 'El fondo oscuro se ve al usar el tema oscuro. Se guarda para todas las asignaturas.'
        : 'El clásico es el de siempre. El estilo elegido se queda guardado en este navegador.';
    pan.appendChild(n);
    var gal = document.createElement('a');
    gal.className = 'pl-gal';
    gal.href = 'estilos.html';
    gal.textContent = 'Ver la galería de estilos →';
    pan.appendChild(gal);
  }

  function abrir(v) {
    pan.hidden = !v;
    btn.setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) { var p = pan.querySelector('.pl-o'); if (p) p.focus(); }
  }

  btn.addEventListener('click', function (e) { e.stopPropagation(); abrir(pan.hidden); });
  pan.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('click', function () { if (!pan.hidden) abrir(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !pan.hidden) { abrir(false); btn.focus(); }
  });

  /* Varias guías ya tienen botones flotantes abajo a la derecha:
     el selector se coloca encima del más alto, nunca sobre ellos. */
  var caja = null, vecinos = [];

  function censar() {
    vecinos = [];
    var todos = document.body.getElementsByTagName('*');
    for (var i = 0; i < todos.length; i++) {
      var el = todos[i];
      if (caja && caja.contains(el)) continue;
      var s = window.getComputedStyle(el);
      if (s.position !== 'fixed') continue;
      var r = el.getBoundingClientRect();
      if (r.width > 20 && r.width < 130 && r.right > window.innerWidth - 150) vecinos.push(el);
    }
  }

  function colocar() {
    if (!caja) return;
    var suelo = window.innerHeight, alto = suelo;
    for (var i = 0; i < vecinos.length; i++) {
      var r = vecinos[i].getBoundingClientRect();
      if (r.height > 0 && r.bottom > suelo - 260 && r.top < alto) alto = r.top;
    }
    caja.style.bottom = alto < suelo
      ? 'calc(' + Math.round(suelo - alto + 10) + 'px + env(safe-area-inset-bottom,0px))'
      : '';
  }

  /* Marca los bloques de cada parcial (los usa la piel «Dos parciales»). */
  function etiquetar() {
    var cr = document.querySelector('.crumb');
    var m = cr && /Parcial\s*([12])/i.exec(cr.textContent);
    if (m) D.setAttribute('data-parcial', m[1]);
    var otro = 0;
    [].forEach.call(document.querySelectorAll('.an-ic > h3.an-grp'), function (h) {
      if (h.getAttribute('data-gr')) return;
      var tx = h.textContent, g = h.nextElementSibling, cl = [];
      var k = /parcial\s*1/i.test(tx) ? 1 : /parcial\s*2/i.test(tx) ? 2 : 0;
      if (k) { cl.push('pp' + k); h.setAttribute('data-pp', 'PARCIAL ' + k); }
      else if (/empezar/i.test(tx)) cl.push('ppe');
      else { cl.push('ppo', otro % 2 ? 'c2' : 'c1'); otro++; if (/examen/i.test(tx)) cl.push('ppx'); }
      h.setAttribute('data-gr', cl.join(' '));
      cl.forEach(function (c) { h.classList.add(c); if (g && g.classList.contains('an-cards')) g.classList.add(c); });
    });
    /* números sin la «T» para el póster */
    [].forEach.call(document.querySelectorAll('.an-card .ac'), function (c) {
      if (!c.getAttribute('data-n')) c.setAttribute('data-n', c.textContent.trim().replace(/^T(?=\d)/, ''));
    });
  }
  /* Pestañas de la libreta (solo se ven con la piel «Cuaderno»). */
  var COL = { T0: '#4fd1ae', T1: '#3fb59a', T3: '#5ac3c9', T4: '#6cc8e6', T5: '#7fb7f0', T6: '#9aa9f4', T7: '#b39cf0' };
  function pestanas() {
    [].forEach.call(document.querySelectorAll('.an-card .ac'), function (c) {
      var k = c.textContent.trim(); if (COL[k]) c.parentNode.style.setProperty('--tcol', COL[k]);
    });
    if (document.querySelector('.cd-tabs')) return;
    var L = [['index.html', 'Portada', '#4fd1ae'], ['tema-1-2.html', 'T1–2', COL.T1], ['tema-3.html', 'T3', COL.T3], ['tema-4.html', 'T4', COL.T4],
      ['tema-5.html', 'T5', COL.T5], ['tema-6.html', 'T6', COL.T6], ['tema-7.html', 'T7', COL.T7],
      ['examenes.html', 'Exámenes', '#f0b45a'], ['formulario.html', 'Formulario', '#c9d6d2'], ['estilos.html', 'Estilos', '#e8d98a']];
    var aqui = (location.pathname.split('/').pop() || 'index.html');
    var n = document.createElement('nav');
    n.className = 'cd-tabs';
    n.setAttribute('aria-label', 'Pestañas de la libreta');
    L.forEach(function (x) {
      var a = document.createElement('a');
      a.href = x[0]; a.textContent = x[1]; a.style.setProperty('--c', x[2]);
      if (x[0] === aqui) { a.className = 'on'; a.setAttribute('aria-current', 'page'); }
      n.appendChild(a);
    });
    document.body.appendChild(n);
  }

  window.ApuntesPiel = {
    estilos: PIEL,
    actual: function () { return estado.piel; },
    poner: function (v) { if (PIEL[v]) { estado.piel = v; aplicar(); } }
  };

  function montar() {
    etiquetar(); pestanas();
    setTimeout(function () { etiquetar(); pestanas(); }, 400);
    setTimeout(function () { etiquetar(); pestanas(); }, 1500);
    caja = document.createElement('div');
    caja.className = 'pl-w';
    caja.appendChild(pan);
    caja.appendChild(btn);
    document.body.appendChild(caja);
    pintar();
    D.setAttribute('data-fondo', estado.fondo);
    barra();
    try {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener ? mq.addEventListener('change', barra) : mq.addListener(barra);
    } catch (e) {}
    censar();
    colocar();
    setTimeout(function () { censar(); colocar(); }, 900);
    var t = null;
    function luego() { clearTimeout(t); t = setTimeout(colocar, 120); }
    window.addEventListener('resize', luego);
    window.addEventListener('scroll', luego, { passive: true });
  }
  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', montar)
    : montar();
})();

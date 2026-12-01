# HANDOFF

## 1. Objetivo
Mejorar la guía de Control por Computador (repo helionacon-ui/Control-por-computador-GIEIA, Pages) para el examen: métodos con ejemplos de examen, herramientas interactivas, apuntes de clase integrados, menos texto visible y lecciones en vídeo interactivas.

## 2. Dónde me quedé
Todo terminado y publicado en main y gh-pages (último commit f6f38aa); verificado en la web publicada. Árbol de trabajo limpio.
Pendiente, solo si el usuario lo aprueba: llevar «Lo esencial en 1 minuto» y la teoría plegada a las demás guías. Sigue sin respuesta qué es la «referencia de Salva» en Microprocesadores (no se encontró ninguna persona con ese nombre).

## 3. Archivos en uso
- metodos-p1.html: métodos de examen T1–T4 (propiedades, convolución, BIBO, frecuencia, Shannon, Z y ROC).
- metodos-p2.html: T5–T6 (métodos A y B de X(s)→X(z) y mapa s→z; métodos 1–6: FT pulso, lazo, filtro, Jury, Schur‑Cohn, rango de K).
- entrenador-p2.html, examen-p2.html, chuleta-p2.html: entrenador, examen rápido autocorregido y chuleta imprimible.
- lecciones.html: 7 lecciones interactivas (data-anim l-conv, l-alias, l-smap, l-zoh, l-schur, l-rloc, l-tustin).
- p2lab.js / p2lab.css: generador de ejercicios, examen, calculadora de FT pulso (#ftc) y lugar de las raíces (#rl, en tema-7).
- anim-cxc.js (v=9): motor de animaciones; spec `schur`; Player con `spec.stops` (preguntas) y `spec.lesson`.
- tema-1-2…tema-7.html: tarjeta .min1 y details.fold (teoría plegada) con #fold-css y #fold-js.
- sw.js (CACHE cxc-v54) y search-index.js: precaché e índice del buscador.
- Generadores (fuera del repo): /home/claude/manim/cxc_metodos.py (+ cxc_t5a.py), cxc_metodos_p1.py, cxc_p2pages.py, cxc_lecciones.py, cxc_fold.py (idempotente). Publicar con /home/claude/manim/pushall.sh "<msg>" <rutas absolutas>.

## 4. Qué cambió
- Páginas nuevas: metodos-p1, metodos-p2, entrenador-p2, examen-p2, chuleta-p2, lecciones; enlaces ★ en el menú de todas las páginas.
- tema-6.html y metodos-p2.html: animación de Schur‑Cohn. tema-7.html: lugar de las raíces interactivo.
- Temas: «Lo esencial en 1 minuto»; «Desde cero», «Más a fondo» y «Desarrollo teórico» plegados.
- app.js (v=37): plotSVG respeta stroke-width y opacidad; rejilla de cuantización tenue.
- style.css (v=20261201d): `.ln:not([stroke-width])`. asig-nav.js (v=20261201c): fondo con opacidad .03/.045 y fórmulas anchas (/*mjxwide*/). Estos dos cambios se aplicaron también a las demás guías y al portal GIEIA-UPCT.
- MathJax de CxC: inlineMath/displayMath con \( \) y \[ \] (antes mostraba \[ \] sin renderizar).

## 5. Qué falló y por qué
- El fondo suavizado no se veía: asig-nav.js quedaba en caché sin versión; se resolvió con ?v= en las URL.
- La rejilla seguía fuerte: la regla CSS `.ln{stroke-width:2}` pisaba el atributo stroke-width.
- Chuleta al imprimir: con visibility:hidden salía recortada y gris; se cambió a :has(#chuleta).
- «\(0<K<2,39\)» se rompía: «<K» se interpretaba como etiqueta HTML; usar &lt; o \lt.
- Playwright: «page.screenshot: Clipped area is either empty or outside the resulting image» al usar boundingBox con fullPage; se usa top+scrollY.
- WebFetch a github.io: URL_NOT_ON_ALLOWLIST; se verifica desde el navegador integrado.
- gh api pages/builds: 403 «Access to this GitHub API path is not permitted through this proxy».

## 6. Siguiente paso
Preguntar al usuario si aplica cxc_fold.py (adaptando el dict MIN por asignatura) a las demás guías, y pedirle la frase exacta de «Salva» en Microprocesadores.

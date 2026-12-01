/* Contenido de los reels de Control por Computador: un reel por subapartado. */
(function () {
function q(a1, a0) { var d = a1 * a1 - 4 * a0; return d >= 0 ? [[(-a1 + Math.sqrt(d)) / 2, 0], [(-a1 - Math.sqrt(d)) / 2, 0]] : [[-a1 / 2, Math.sqrt(-d) / 2], [-a1 / 2, -Math.sqrt(-d) / 2]]; }
function nf(v, d) { return v.toFixed(d).replace('.', ',').replace('-', '−'); }
var PI = Math.PI;
function sq(N) { return function (t) { var th = t * 4 * PI, v = 0; for (var k = 0; k < N; k++) v += Math.sin((2 * k + 1) * th) / (2 * k + 1); return 4 / PI * v; }; }
var K = function (u) { return 3 * u; };
window.REELS = [
/* ================= T1–2 ================= */
{ id: 't1-cuantizar', tema: 'T1–2', title: 'Muestrear y cuantizar', link: 'tema-1-2.html', scenes: [
  { t: 'title', kick: 'TEMA 1', text: 'De la señal al número', sub: 'Dos pasos: tiempo y amplitud', d: 4, cap: 'Un ordenador no guarda señales continuas: guarda números.' },
  { t: 'curve', head: 'Muestrear: x[n] = x(nT)', fns: [{ fn: function (t) { return Math.sin(2 * PI * 2 * t) * .9 + .2 * Math.sin(2 * PI * 5 * t); }, c: 'mut', samples: 16 }], d: 7, cap: 'Muestrear = quedarte con el valor cada T segundos. Los puntos son lo que guarda el A/D.' },
  { t: 'formula', label: 'Cuantizar: redondear a niveles', f: 'Δ = 2A / 2^{b}', note: 'Con b bits hay 2^{b} niveles. Ejemplo: A = 1,5 V y 3 bits → Δ = 0,375 V.', f2: 'error máximo = Δ/2', d: 8, cap: 'Más bits → escalones más finos → menos error de cuantización.' },
  { t: 'table', head: 'Cada bit cuenta', rows: [['3 bits', 'Δ = 0,375 V'], ['8 bits', 'Δ = 11,7 mV'], ['12 bits', 'Δ = 0,73 mV'], ['SNR', '≈ 6,02·b + 1,76 dB']], d: 7, cap: 'Cada bit más divide el escalón entre dos y suma unos 6 dB de relación señal-ruido.' },
  { t: 'end', items: ['Muestrear: x[n] = x(nT)', 'Cuantizar: Δ = 2A/2^{b}', 'Error máximo: Δ/2'], d: 6 } ] },
{ id: 't1-periodica', tema: 'T1–2', title: '¿Es periódica cos(Ωn)?', link: 'tema-1-2.html#t1-periodicidad-de-secuencias', scenes: [
  { t: 'title', kick: 'TEMA 1', text: 'No toda sinusoide discreta se repite', d: 4, cap: 'En discreto, cos(Ωn) solo es periódica si se cumple una condición.' },
  { t: 'formula', label: 'La condición', f: 'Ω / 2π = k / N', note: 'Tiene que ser un número racional. El periodo es el N de la fracción simplificada.', d: 7, cap: 'Si Ω/2π es racional, la secuencia vuelve a empezar cada N muestras.' },
  { t: 'stems', head: 'cos(πn/4): Ω/2π = 1/8 → N = 8', rows: [{ label: 'x[n]', v: Array.apply(null, Array(17)).map(function (_, n) { return Math.cos(PI * n / 4); }), neg: true, c: 'c2' }], d: 7, cap: 'Cada 8 muestras se repite exactamente igual.' },
  { t: 'table', head: 'Ejemplos de examen', rows: [['cos(πn/4)', 'N = 8', 'c6'], ['cos(3πn/5)', '3/10 → N = 10', 'c6'], ['cos(n)', '1/2π: no periódica', 'bad'], ['cos(0,5n)', '1/4π: no periódica', 'bad']], d: 8, cap: 'Si aparece π en el ángulo suele ser periódica; si no, casi nunca.' },
  { t: 'end', items: ['Periódica ⇔ Ω/2π racional', 'Periodo: el denominador N', 'cos(n) no es periódica'], d: 6 } ] },
{ id: 't2-propiedades', tema: 'T1–2', title: 'Las 4 propiedades de un sistema', link: 'metodos-p1.html#p1', scenes: [
  { t: 'title', kick: 'TEMA 2', text: 'Lineal, invariante, causal, estable', d: 4, cap: 'Cuatro preguntas con truco rápido para cada una.' },
  { t: 'steps', head: 'El truco de cada una', items: ['Lineal: si ves x², |x| o «+ constante» → no', 'Invariante: si la n multiplica fuera de x[·] → no', 'Causal: si usa x[n+1] (futuro) → no', 'Estable: Σ|h[n]| finita'], d: 10, cap: 'Mira la ecuación y busca el detalle que rompe cada propiedad.' },
  { t: 'table', head: 'Practica', rows: [['y = n·x[n]', 'no invariante', 'bad'], ['y = x[n+1]', 'no causal', 'bad'], ['y = x²[n]', 'no lineal', 'bad'], ['y = 0,5y[n−1] + x[n]', 'LTI y estable', 'c6']], d: 9, cap: 'La última es LTI: h[n] = 0,5ⁿ y Σ0,5ⁿ = 2, finita → estable.' },
  { t: 'end', items: ['Lineal + invariante = LTI', 'LTI: todo sale de h[n]', 'Estable: Σ|h| < ∞'], d: 6 } ] },
{ id: 't2-convolucion', tema: 'T1–2', title: 'Convolución en 40 s', link: 'metodos-p1.html#p2', scenes: [
  { t: 'title', kick: 'TEMA 2', ts: 40, text: 'y[n] = Σ x[k]·h[n−k]', sub: 'Voltear, desplazar, multiplicar, sumar', d: 4, cap: 'La salida de un LTI es la convolución de la entrada con h[n].' },
  { t: 'steps', head: 'La receta', items: ['Voltea h: h[−k]', 'Desplázala n muestras: h[n − k]', 'Multiplica muestra a muestra con x[k]', 'Suma todo: ese número es y[n]'], d: 9, cap: 'Se repite para cada n.' },
  { t: 'stems', head: 'x = [1, 2, 3] ∗ h = [1, −1, 2]', rows: [{ label: 'x[n]', v: [1, 2, 3, 0, 0], c: 'c2', vals: ['1', '2', '3', '', ''] }, { label: 'h[n]', v: [1, -1, 2, 0, 0], c: 'c3', neg: true, vals: ['1', '−1', '2', '', ''] }, { label: 'y[n]', v: [1, 1, 3, 1, 6], c: 'c5', vals: ['1', '1', '3', '1', '6'] }], d: 9, cap: 'Longitud 3 + 3 − 1 = 5. Resultado: y = [1, 1, 3, 1, 6].' },
  { t: 'formula', label: 'Con exponenciales: suma geométrica', f: 'aⁿ ∗ bⁿ = (a^{n+1} − b^{n+1})/(a − b)', note: 'Para n ≥ 0. Si a = b: (n + 1)·aⁿ.', d: 8, cap: 'La pregunta típica: h = 0,8ⁿ y x = 0,5ⁿ → y[2] = 1,29.' },
  { t: 'end', items: ['Voltear, desplazar, multiplicar, sumar', 'Longitud: L₁ + L₂ − 1', 'Exponenciales: suma geométrica'], d: 6 } ] },
{ id: 't2-bibo', tema: 'T1–2', title: 'Estabilidad BIBO en 30 s', link: 'metodos-p1.html#p3', scenes: [
  { t: 'formula', label: 'Entrada acotada → salida acotada', f: 'Σ |h[n]| < ∞', note: 'Si |x| ≤ M, entonces |y| ≤ M·Σ|h|.', d: 7, cap: 'Un LTI es estable si y solo si la suma de |h[n]| es finita.' },
  { t: 'table', head: '¿Estable?', rows: [['0,8ⁿ·1[n]', 'Σ = 5 ✓', 'c6'], ['1[n]', 'Σ = ∞ ✗', 'bad'], ['(−1,2)ⁿ·1[n]', 'Σ = ∞ ✗', 'bad'], ['1/(n+1)', 'armónica: ∞ ✗', 'bad']], d: 9, cap: 'Trampa: que h[n] → 0 no basta. 1/(n+1) tiende a 0 pero su suma es infinita.' },
  { t: 'end', items: ['Estable ⇔ Σ|h[n]| < ∞', 'h → 0 no es suficiente', 'Exponencial |a| < 1: estable'], d: 6 } ] },
/* ================= T3 ================= */
{ id: 't3-fourier', tema: 'T3', title: 'Serie de Fourier', link: 'tema-3.html', scenes: [
  { t: 'formula', label: 'Toda señal periódica es una suma de senos', f: 'x(t) = Σ C_{k} e^{jkω₀t}', note: 'ω₀ = 2π/T. Los C_{k} dicen cuánto hay de cada armónico.', d: 7, cap: 'Una onda cuadrada, por ejemplo, solo tiene armónicos impares.' },
  { t: 'curve', head: 'Onda cuadrada con 1, 3 y 15 armónicos', fns: [{ fn: sq(1), c: 'c4', w: 2, label: '1' }, { fn: sq(3), c: 'c2', w: 2.5, label: '3', delay: .25 }, { fn: sq(15), c: 'c5', w: 3, label: '15', delay: .5 }], ymax: 1.3, d: 9, cap: 'Cuantos más armónicos, más cuadrada. Junto a los saltos queda un pico del 9 %: el fenómeno de Gibbs.' },
  { t: 'formula', label: 'El tren de impulsos', f: 'p(t) = (1/T) Σ e^{jkω₀t}', note: 'Todos sus coeficientes valen 1/T. En frecuencia es otro tren de impulsos.', d: 8, cap: 'Por eso muestrear copia el espectro: siguiente reel.' },
  { t: 'end', items: ['Periódica → suma de armónicos', 'Saltos → infinitos armónicos', 'Tren de impulsos: C_{k} = 1/T'], d: 6 } ] },
{ id: 't3-espectro', tema: 'T3', title: 'Muestrear = copiar el espectro', link: 'metodos-p1.html#p5', scenes: [
  { t: 'formula', label: 'Lo que hace el muestreo en frecuencia', f: 'X*(ω) = (1/T) Σ X(ω − kω_{s})', note: 'Copias del espectro cada ω_{s} = 2π/T, escaladas por 1/T.', d: 7, cap: 'Multiplicar por un tren de impulsos en el tiempo = copiar el espectro en frecuencia.' },
  { t: 'spectrum', head: 'Bajamos la frecuencia de muestreo…', ws0: 200, ws1: 80, d: 10, cap: 'Mientras las copias no se toquen, un filtro paso bajo recupera la señal. Cuando se solapan, ya no.' },
  { t: 'formula', label: 'Teorema de Shannon', f: 'ω_{s} > 2 ω_{1}', note: 'ω₁ = ancho de banda de la señal. 2ω₁ es la frecuencia de Nyquist.', d: 7, cap: 'Ejemplo: señal de 100 Hz → muestrear a más de 200 Hz.' },
  { t: 'end', items: ['Muestrear copia el espectro', 'Shannon: ω_{s} > 2ω_{1}', 'Si no, aliasing'], d: 6 } ] },
{ id: 't3-aliasing', tema: 'T3', title: 'Aliasing', link: 'lecciones.html#l-alias', scenes: [
  { t: 'curve', head: '8 Hz muestreada a 10 Hz', fns: [{ fn: function (t) { return Math.cos(2 * PI * 8 * t); }, c: 'mut', w: 1.6, samples: 10, sc: 'c5' }, { fn: function (t) { return Math.cos(2 * PI * 2 * t); }, c: 'c3', w: 3, dash: [8, 6], delay: .55, label: 'parece de 2 Hz' }], d: 9, cap: 'Las muestras (rosas) de 8 Hz son idénticas a las de una señal de 2 Hz (morada).' },
  { t: 'formula', label: 'La frecuencia aparente', f: 'f_{alias} = |f − k·f_{s}|', note: 'Con el k que la deja entre 0 y f_{s}/2.', d: 7, cap: 'Se pliega alrededor de f_{s}/2.' },
  { t: 'table', head: 'Calcúlalo', rows: [['8 Hz con fs = 10', '2 Hz'], ['70 Hz con fs = 100', '30 Hz'], ['10 Hz con fs = 10', '0 Hz (constante)'], ['4 Hz con fs = 10', '4 Hz (bien)', 'c6']], d: 8, cap: 'Se evita con un filtro antialiasing antes del A/D.' },
  { t: 'end', items: ['f > f_{s}/2 → se pliega', 'f_{alias} = |f − k·f_{s}|', 'Filtro antialiasing antes del A/D'], d: 6 } ] },
{ id: 't3-reconstruir', tema: 'T3', title: 'Reconstruir: sinc y ZOH', link: 'tema-3.html', scenes: [
  { t: 'steps', head: 'Dos formas de volver a continua', items: ['Ideal: filtro paso bajo → suma de sinc', 'Real: retenedor de orden cero (ZOH)', 'El ZOH mantiene cada muestra hasta la siguiente'], d: 8, cap: 'El filtro ideal no existe en la práctica: el D/A usa una escalera.' },
  { t: 'curve', head: 'La escalera del ZOH', fns: [{ fn: function (t) { return Math.sin(2 * PI * 1.5 * t); }, c: 'mut', w: 2 }, { fn: function (t) { var n = Math.floor(t * 12) / 12; return Math.sin(2 * PI * 1.5 * n); }, c: 'c3', w: 3, delay: .2, label: 'ZOH' }], d: 8, cap: 'De media la escalera va T/2 por detrás: el ZOH es casi un retardo de T/2.' },
  { t: 'formula', label: 'El ZOH en Laplace', f: 'G_{ZOH}(s) = (1 − e^{−sT}) / s', note: 'Resta fase ≈ ωT/2. Por eso conviene muestrear rápido.', d: 7, cap: 'Esta fórmula vuelve en el tema 5 al discretizar plantas.' },
  { t: 'end', items: ['Ideal: paso bajo (sinc)', 'Real: ZOH, una escalera', 'ZOH ≈ retardo de T/2'], d: 6 } ] },
/* ================= T4 ================= */
{ id: 't4-z', tema: 'T4', title: 'La transformada Z', link: 'tema-4.html', scenes: [
  { t: 'formula', label: 'Definición', f: 'X(z) = Σ x[n]·z^{−n}', note: 'Es a las secuencias lo que Laplace a las señales continuas.', d: 7, cap: 'Cada muestra x[n] queda multiplicada por z^{−n}.' },
  { t: 'table', head: 'La tabla que hay que saber', rows: [['δ[n]', '1'], ['1[n]', 'z/(z − 1)'], ['aⁿ·1[n]', 'z/(z − a)'], ['n·1[n]', 'z/(z − 1)²']], d: 9, cap: 'Con estas cuatro y las propiedades sale casi todo.' },
  { t: 'formula', label: 'La propiedad estrella', f: 'x[n − 1] → z^{−1}·X(z)', note: 'Retrasar una muestra = multiplicar por z^{−1}. Así se resuelven las ecuaciones en diferencias.', d: 7, cap: 'Por eso z^{−1} es el bloque «retardo» de los diagramas.' },
  { t: 'end', items: ['X(z) = Σ x[n] z^{−n}', 'aⁿ → z/(z − a)', 'Retardo = z^{−1}'], d: 6 } ] },
{ id: 't4-roc', tema: 'T4', title: 'La región de convergencia', link: 'metodos-p1.html#p6', scenes: [
  { t: 'circle', head: 'aⁿ·1[n]: fuera del polo', roc: 'out', r1: .6, poles: [[.6, 0]], d: 7, cap: 'Una señal causal converge fuera del círculo de su polo más grande.' },
  { t: 'circle', head: '−aⁿ·1[−n−1]: dentro del polo', roc: 'in', r1: .6, poles: [[.6, 0]], d: 7, cap: 'La misma X(z) = z/(z − a), pero a izquierdas: converge dentro.' },
  { t: 'circle', head: 'Mezcla: un anillo', roc: 'ann', r1: .35, r2: 1.25, poles: [[.35, 0], [1.25, 0]], d: 7, cap: '0,5ⁿ·1[n] − 2ⁿ·1[−n−1]: anillo 0,5 < |z| < 2. Contiene |z| = 1 → estable, pero no causal.' },
  { t: 'end', items: ['Causal: ROC fuera', 'Estable: ROC contiene |z| = 1', 'Misma X(z), distinta ROC'], d: 6 } ] },
{ id: 't4-inversa', tema: 'T4', title: 'Z inversa por fracciones', link: 'tema-4.html#t4-receta-de-la-z-inversa', scenes: [
  { t: 'formula', label: 'Ejemplo', f: 'X(z) = z / ((z − 1)(z − 0,5))', note: 'Truco: divide entre z antes de hacer fracciones simples.', d: 6, cap: 'Así cada fracción queda con la forma z/(z − a) de la tabla.' },
  { t: 'steps', head: 'Paso a paso', items: ['X/z = 1/((z − 1)(z − 0,5))', '= 2/(z − 1) − 2/(z − 0,5)', 'X = 2z/(z − 1) − 2z/(z − 0,5)', 'x[n] = 2 − 2·0,5ⁿ'], d: 10, cap: 'Coeficientes: 1/(1 − 0,5) = 2 y 1/(0,5 − 1) = −2.' },
  { t: 'stems', head: 'x[n] = 2 − 2·0,5ⁿ', rows: [{ label: 'x[n]', v: [0, 1, 1.5, 1.75, 1.875, 1.94, 1.97, 1.98, 1.99], c: 'c2', max: 2.2, vals: ['0', '1', '1,5', '1,75', '1,88', '', '', '', ''], curve: function () { return 2; }, cc: 'c4' }], d: 7, cap: 'Tiende a 2: lo confirmamos con el valor final en el siguiente reel.' },
  { t: 'end', items: ['Divide X(z) entre z', 'Fracciones simples', 'Tabla: z/(z − a) → aⁿ'], d: 6 } ] },
{ id: 't4-final', tema: 'T4', title: 'Teorema del valor final', link: 'tema-4.html', scenes: [
  { t: 'formula', label: '¿A qué valor llega?', f: 'x[∞] = lím_{z→1} (1 − z^{−1})·X(z)', note: 'Solo vale si (1 − z^{−1})X(z) tiene los polos dentro del círculo.', d: 8, cap: 'Te da el valor final sin calcular toda la secuencia.' },
  { t: 'steps', head: 'Con el ejemplo anterior', items: ['(1 − z^{−1}) = (z − 1)/z', '(z − 1)/z · z/((z − 1)(z − 0,5))', '= 1/(z − 0,5) → en z = 1: 2'], d: 9, cap: 'x[∞] = 2, igual que en la gráfica.' },
  { t: 'end', items: ['x[∞] = lím (1 − z^{−1})X(z)', 'Comprueba antes la estabilidad', 'Sirve para el error en régimen'], d: 6 } ] },
/* ================= T5 ================= */
{ id: 't5-muestreadores', tema: 'T5', title: '¿Dónde van los muestreadores?', link: 'metodos-p2.html#m1', scenes: [
  { t: 'blocks', head: 'La regla que lo decide todo', cols: [['T', 'G₁(s)', 'G₂(s)', 'T'], ['T', 'G₁(s)', 'T', 'G₂(s)', 'T']], titles: ['sin muestreador en medio', 'con muestreador en medio'], results: ['(G₁G₂)(z)', 'G₁(z)·G₂(z)'], d: 10, cap: 'Entre dos muestreadores, todo pasa a z de una vez.' },
  { t: 'formula', label: 'El error número uno', f: '(G₁G₂)(z) ≠ G₁(z)·G₂(z)', note: 'Con 1/(s+1) y 2/(s+2): 0,465z/(…) frente a 2z²/(…). Mismos polos, otro numerador.', d: 8, cap: 'Pasar a z un producto no es multiplicar los dos ya pasados.' },
  { t: 'end', items: ['Mira dónde están los T', 'Sin T en medio: (G₁G₂)(z)', 'Con T en medio: G₁(z)G₂(z)'], d: 6 } ] },
{ id: 't5-zoh', tema: 'T5', title: 'ZOH + planta', link: 'metodos-p2.html#m1', scenes: [
  { t: 'formula', label: 'Siempre la misma fórmula', f: 'G(z) = (1 − z^{−1})·Z{G(s)/s}', note: 'El ZOH va pegado a la planta: es un solo bloque.', d: 7, cap: 'El (1 − z^{−1}) es lo que queda del (1 − e^{−sT}) del ZOH.' },
  { t: 'steps', head: 'a/(s + a) con ZOH', items: ['G/s = a/(s(s + a)) = 1/s − 1/(s + a)', 'Tabla: z/(z − 1) − z/(z − p), p = e^{−aT}', 'Por (1 − z^{−1}) y simplifica', 'G(z) = (1 − p)/(z − p)'], d: 10, cap: 'El resultado más usado del parcial.' },
  { t: 'formula', label: 'El otro clásico, T = 1 s', f: '1/(s(s+1)) → (0,368z + 0,264)/((z−1)(z−0,368))', fs: 30, d: 7, cap: 'Te lo encontrarás en los problemas de rango de K.' },
  { t: 'end', items: ['(1 − z^{−1})·Z{G/s}', 'a/(s+a) → (1 − p)/(z − p)', 'p = e^{−aT}'], d: 6 } ] },
{ id: 't5-lazo', tema: 'T5', title: 'Lazo cerrado en 3 ecuaciones', link: 'metodos-p2.html#m2', scenes: [
  { t: 'blocks', head: 'El lazo de examen', items: ['T', { t: 'G_{c}(z)', c: 'c6' }, { t: 'ZOH', c: 'c4' }, 'G_{p}(s)', 'T'], d: 7, cap: 'Error muestreado → controlador digital → ZOH → planta, y la salida vuelve restando.' },
  { t: 'steps', head: 'Una ecuación por cada señal con *', items: ['E* = R* − Y*', 'U* = G_{c}·E*', 'Y* = G(z)·U*', 'Sustituye y despeja Y*'], d: 9, cap: 'No hace falta memorizar: siempre se hace igual.' },
  { t: 'formula', label: 'Resultado', f: 'Y/R = G_{c}G / (1 + G_{c}G)', note: 'Polinomio característico: 1 + G_{c}G = 0.', d: 7, cap: '«Directa / (1 + lazo)», igual que en continuo pero en z.' },
  { t: 'end', items: ['E*, U*, Y*', 'Y/R = G_{c}G/(1 + G_{c}G)', 'Estabilidad: 1 + G_{c}G = 0'], d: 6 } ] },
{ id: 't5-residuos', tema: 'T5', title: 'De X(s) a X(z) por residuos', link: 'metodos-p2.html#a1', scenes: [
  { t: 'formula', label: 'El atajo (integral de Jury)', f: 'X(z) = Σ Res[ X(s)·z/(z − e^{sT}) ]', fs: 32, note: 'Sumas un residuo por cada polo de X(s). Sin series geométricas.', d: 8, cap: 'Es lo mismo que muestrear y sumar la serie, pero en dos líneas.' },
  { t: 'steps', head: '1/(s(s + 2)) con T = 0,5', items: ['Polo 0: (1/2)·z/(z − 1)', 'Polo −2: −(1/2)·z/(z − e^{−1})', 'Suma con e^{−1} = 0,368', 'X(z) = 0,316z/((z − 1)(z − 0,368))'], d: 10, cap: 'Residuo de polo simple: quita el factor del polo y sustituye.' },
  { t: 'end', items: ['Un residuo por polo', 'Polo doble: derivar una vez', 'Comprueba con la tabla'], d: 6 } ] },
{ id: 't5-mapa', tema: 'T5', title: 'El mapa z = e^{sT}', link: 'metodos-p2.html#a2', scenes: [
  { t: 'formula', label: 'Cada polo de s cae en z = e^{sT}', f: '|z| = e^{σT}    ∠z = ωT', note: 'El módulo lo decide σ; el ángulo, ω.', d: 7, cap: 'Semiplano izquierdo de s → dentro del círculo unidad de z.' },
  { t: 'circle', head: 'σ va de −2 a +0,6 (ω = 2, T = 0,5)', trail: true, poles: function (u) { var s = -2 + 2.6 * u, r = Math.exp(s * .5); return [[r * Math.cos(1), r * Math.sin(1)], [r * Math.cos(1), -r * Math.sin(1)]]; }, readout: function (u) { var s = -2 + 2.6 * u; return 'σ = ' + nf(s, 2) + '   |z| = ' + nf(Math.exp(s * .5), 2); }, d: 10, cap: 'Cuando σ cruza 0, el polo sale del círculo: inestable.' },
  { t: 'end', items: ['σ < 0 → dentro del círculo', 'σ = 0 → sobre |z| = 1', 'σ > 0 → fuera: inestable'], d: 6 } ] },
/* ================= T6 ================= */
{ id: 't6-filtro', tema: 'T6', title: 'El filtro de 10 segundos', link: 'metodos-p2.html#m3', scenes: [
  { t: 'formula', label: 'Antes de hacer cuentas', f: '|a_{0}/a_{n}| = |p₁|·|p₂|···|p_{n}|', note: 'Es el producto de los módulos de los polos.', d: 7, cap: 'Si todos los polos tienen módulo < 1, el producto también.' },
  { t: 'table', head: 'Aplícalo', rows: [['3z¹⁶ − 7z¹⁰ + z − 6', '2 → inestable', 'bad'], ['z¹⁰⁰ − 20z³⁰ + 2', '2 → inestable', 'bad'], ['2z³ + z² − z + 1', '0,5 → candidato', 'c4'], ['z² − 2,2z + 0,4', '0,4 → ¡raíz en 2!', 'c4']], d: 9, cap: '≥ 1: inestable seguro. < 1: solo candidato, hay que seguir.' },
  { t: 'end', items: ['|a₀/aₙ| ≥ 1 → inestable', '< 1 → seguir con Jury o Schur', 'No calcules raíces'], d: 6 } ] },
{ id: 't6-jury', tema: 'T6', title: 'Jury de grado 2', link: 'metodos-p2.html#m4', scenes: [
  { t: 'formula', label: 'P(z) = z² + a₁z + a₀ es estable si…', f: '① |a₀| < 1   ② P(1) > 0   ③ P(−1) > 0', fs: 30, note: 'Las tres a la vez. Si el coeficiente principal no es 1, divide antes.', d: 8, cap: 'Tres comprobaciones y ya.' },
  { t: 'table', head: 'z² − 1,2z + 0,5', rows: [['① |0,5| < 1', '✓', 'c6'], ['② 1 − 1,2 + 0,5 = 0,3', '✓', 'c6'], ['③ 1 + 1,2 + 0,5 = 2,7', '✓', 'c6'], ['Conclusión', 'ESTABLE', 'c6']], d: 9, cap: 'Polos 0,6 ± 0,37j, de módulo 0,71.' },
  { t: 'table', head: 'z² + 0,3z − 0,9', rows: [['① 0,9 < 1', '✓', 'c6'], ['② 1 + 0,3 − 0,9 = 0,4', '✓', 'c6'], ['③ 1 − 0,3 − 0,9 = −0,2', '✗', 'bad'], ['Conclusión', 'INESTABLE', 'bad']], d: 8, cap: 'Falla la ③: hay una raíz por debajo de −1 (−1,11).' },
  { t: 'end', items: ['|a₀| < 1', 'P(1) > 0', 'P(−1) > 0'], d: 6 } ] },
{ id: 't6-schur', tema: 'T6', title: 'Schur‑Cohn en 45 s', link: 'lecciones.html#l-schur', scenes: [
  { t: 'steps', head: 'Bajar de grado sin cambiar la respuesta', items: ['Filtro: |a₀| ≥ |aₙ| → inestable', 'p* = coeficientes al revés', 'k = a₀/aₙ (con signo)', 'p ← (p − k·p*)/z: un grado menos', 'Repite hasta grado 1'], d: 10, cap: 'Es mecánico, como Ruffini.' },
  { t: 'table', head: 'z² − 2,2z + 0,4   (k = 0,4)', rows: [['p', '1   −2,2   0,4'], ['p*', '0,4   −2,2   1'], ['k·p*', '0,16   −0,88   0,4'], ['p − k·p*', '0,84   −1,32   0', 'c4']], d: 10, cap: 'El último coeficiente siempre sale 0: lo quitas.' },
  { t: 'formula', label: 'Grado 1', f: 'p₁ = 0,84z − 1,32', note: '|a₀/a₁| = 1,32/0,84 = 1,57 ≥ 1', f2: 'INESTABLE (una raíz es 2)', d: 7, cap: 'El filtro decía «candidato»; Schur‑Cohn lo caza.' },
  { t: 'end', items: ['Al revés, por k, resta', 'Quita el 0 y repite', 'Grado 1: |a₀/a₁| < 1'], d: 6 } ] },
{ id: 't6-rangok', tema: 'T6', title: '¿Para qué K es estable?', link: 'metodos-p2.html#m6', scenes: [
  { t: 'formula', label: 'Planta 1/(s(s+1)), ZOH, T = 1, G_{c} = K', f: 'z² + (0,368K − 1,368)z + (0,368 + 0,264K)', fs: 27, note: 'Polinomio característico: 1 + K·G(z) = 0.', d: 7, cap: 'Cada condición de Jury es una desigualdad en K.' },
  { t: 'table', head: 'Jury con K', rows: [['① 0,368 + 0,264K < 1', 'K < 2,39'], ['② P(1) = 0,632K > 0', 'K > 0'], ['③ P(−1) = 2,736 − 0,104K > 0', 'K < 26,3'], ['Intersección', '0 < K < 2,39', 'c4']], d: 10, cap: 'Manda la más restrictiva.' },
  { t: 'circle', head: 'K sube de 0 a 3', trail: true, poles: function (u) { var k = K(u); return q(.368 * k - 1.368, .368 + .264 * k); }, readout: function (u) { var k = K(u); return 'K = ' + nf(k, 2) + (k < 2.392 ? '  estable' : '  inestable'); }, d: 10, cap: 'En K ≈ 2,39 los polos tocan el círculo y salen.' },
  { t: 'end', items: ['Polinomio con K dentro', 'Jury → 3 desigualdades', 'Intersección: 0 < K < 2,39'], d: 6 } ] },
{ id: 't6-error', tema: 'T6', title: 'Transitorio y error final', link: 'tema-6.html', scenes: [
  { t: 'formula', label: 'Dónde está el polo dice cómo responde', f: 'r = e^{−σT}     θ = ω_{d}T', note: 'Más cerca del borde → tarda más. Más ángulo → oscila más rápido.', d: 7, cap: 'r pequeño: rápido. θ grande: oscila mucho.' },
  { t: 'formula', label: 'Error ante un escalón (realimentación unitaria)', f: 'e_{∞} = 1/(1 + K_{p})', note: 'K_{p} = lím_{z→1} G_{c}(z)G(z)', f2: 'tipo 1 (polo en z = 1) → error 0', d: 9, cap: 'Un integrador en el lazo elimina el error ante escalón.' },
  { t: 'end', items: ['Transitorio: r y θ del polo', 'e∞ = 1/(1 + Kp)', 'Polo en z = 1 → error 0'], d: 6 } ] },
/* ================= T7 ================= */
{ id: 't7-tustin', tema: 'T7', title: 'Tustin en 40 s', link: 'lecciones.html#l-tustin', scenes: [
  { t: 'formula', label: 'Diseñas en s y pasas a z', f: 's = (2/T)·(z − 1)/(z + 1)', note: 'Sustituyes s en el controlador continuo y simplificas.', d: 7, cap: 'Es el método de emulación más usado.' },
  { t: 'steps', head: 'Lo que tienes que saber', items: ['Lleva todo el semiplano izquierdo dentro del círculo', 'Estable en s → estable en z', 'No tiene aliasing', 'Deforma las frecuencias altas (warping)'], d: 9, cap: 'Si importa una frecuencia concreta ω₁, se corrige con prewarping.' },
  { t: 'formula', label: 'Prewarping', f: 's = (ω₁ / tan(ω₁T/2))·(z − 1)/(z + 1)', fs: 30, d: 7, cap: 'Así esa frecuencia queda exacta.' },
  { t: 'end', items: ['s = (2/T)(z − 1)/(z + 1)', 'Conserva la estabilidad', 'Warping: prewarping'], d: 6 } ] },
{ id: 't7-lugar', tema: 'T7', title: 'Lugar de las raíces en z', link: 'tema-7.html#rl-fig', scenes: [
  { t: 'steps', head: 'Igual que en s, cambia la frontera', items: ['Polos de lazo abierto: donde empieza (K = 0)', 'Ceros: donde acaba (K → ∞)', 'Frontera de estabilidad: |z| = 1', 'K crítico: cuando cruza el círculo'], d: 9, cap: 'Las mismas reglas de trazado que en continuo.' },
  { t: 'circle', head: '1/(s(s+1)), ZOH, T = 1', trail: true, poles: function (u) { var k = K(u); return q(.368 * k - 1.368, .368 + .264 * k); }, readout: function (u) { return 'K = ' + nf(K(u), 2); }, d: 10, cap: 'Arrancan en 1 y 0,368, se juntan, se hacen complejos y salen en K ≈ 2,39.' },
  { t: 'formula', label: 'Ojo', f: 'Más T → K crítico más bajo', note: 'Muestrear despacio desestabiliza: en continuo este lazo sería estable para todo K.', d: 7, cap: 'Pruébalo en el simulador del tema 7.' },
  { t: 'end', items: ['Empieza en polos, acaba en ceros', 'Frontera: el círculo unidad', 'Muestrear lento resta estabilidad'], d: 6 } ] },
{ id: 't7-deadbeat', tema: 'T7', title: 'Ragazzini y deadbeat', link: 'tema-7.html', scenes: [
  { t: 'formula', label: 'Eliges el lazo cerrado H(z) que quieres', f: 'G_{c} = (1/G)·H/(1 − H)', note: 'Y despejas el controlador. Eso es Ragazzini.', d: 7, cap: 'Síntesis directa: primero el resultado, luego el controlador.' },
  { t: 'formula', label: 'Deadbeat: llegar en d muestras', f: 'H(z) = z^{−d}', note: 'Con G = (1 − p)/(z − p) y d = 1:', f2: 'G_{c} = (z − p)/((1 − p)(z − 1))', d: 9, cap: 'Tiene un integrador (z − 1): sin él no habría error cero.' },
  { t: 'stems', head: 'Respuesta al escalón: y[k] = 1[k − 1]', rows: [{ label: 'y[k]', v: [0, 1, 1, 1, 1, 1, 1, 1], c: 'c6', max: 1.3, vals: ['0', '1', '1', '1', '', '', '', ''] }], d: 7, cap: 'Llega en una sola muestra y se queda. Ojo: la señal de control puede ser enorme.' },
  { t: 'end', items: ['G_{c} = (1/G)·H/(1 − H)', 'Deadbeat: H = z^{−d}', 'Necesita integrador'], d: 6 } ] }
];
})();

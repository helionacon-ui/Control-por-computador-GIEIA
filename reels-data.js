/* Contenido de los reels de Control por Computador: un reel por subapartado. */
(function () {
function q(a1, a0) { var d = a1 * a1 - 4 * a0; return d >= 0 ? [[(-a1 + Math.sqrt(d)) / 2, 0], [(-a1 - Math.sqrt(d)) / 2, 0]] : [[-a1 / 2, Math.sqrt(-d) / 2], [-a1 / 2, -Math.sqrt(-d) / 2]]; }
function nf(v, d) { return v.toFixed(d).replace('.', ',').replace('-', '−'); }
var PI = Math.PI;
function sq(N) { return function (t) { var th = t * 4 * PI, v = 0; for (var k = 0; k < N; k++) v += Math.sin((2 * k + 1) * th) / (2 * k + 1); return 4 / PI * v; }; }
var K = function (u) { return 3 * u; };
window.REELS = [
/* ================= Base matemática ================= */
{ id: 'b-geom-finita', tema: 'Base', title: 'Suma geométrica finita', link: 'tema-1-2.html', scenes: [
  { t: 'title', kick: 'BASE', text: '1 + r + r² + … + r^{N−1}', ts: 36, sub: 'La suma que aparece en todo el temario', d: 5, cap: 'Cada término es el anterior multiplicado por r: eso la hace geométrica.' },
  { t: 'steps', head: 'El truco: restarla consigo misma', items: ['S = 1 + r + r² + … + r^{N−1}', 'r·S = r + r² + … + r^{N−1} + r^{N}', 'S − r·S = 1 − r^{N}  (todo lo de en medio se va)', 'S = (1 − r^{N}) / (1 − r)'], d: 13, cap: 'Al restar, solo sobreviven el primer término de S y el último de r·S.' },
  { t: 'formula', label: 'Fórmula general', f: 'Σ_{n=0}^{N−1} rⁿ = (1 − r^{N}) / (1 − r)', note: 'Válida para cualquier r ≠ 1. Si r = 1, todos los términos valen 1 y la suma es N.', d: 8, cap: 'Regla para recordarla: (primero − el que vendría después) / (1 − razón).' },
  { t: 'table', head: 'Compruébalo: r = 0,5 y N = 4', rows: [['A mano', '1 + 0,5 + 0,25 + 0,125'], ['Suma', '1,875'], ['Fórmula', '(1 − 0,5⁴)/(1 − 0,5)'], ['= 0,9375/0,5', '1,875 ✓', 'c6']], d: 9, cap: 'Siempre que puedas, comprueba con los dos o tres primeros términos.' },
  { t: 'end', items: ['S − rS elimina el centro', 'S = (1 − r^{N})/(1 − r)', 'Si r = 1: S = N'], d: 6 } ] },
{ id: 'b-geom-infinita', tema: 'Base', title: 'Suma geométrica infinita y |r| < 1', link: 'tema-1-2.html', scenes: [
  { t: 'formula', label: '¿Qué pasa si N → ∞?', f: 'S_{N} = (1 − r^{N}) / (1 − r)', note: 'Todo depende de r^{N}: si se hace 0, la suma tiene límite; si no, no.', d: 8, cap: 'El único término que cambia con N es r^{N}.' },
  { t: 'stems', head: 'Sumas parciales con r = 0,5', rows: [{ label: 'S_{N}', v: [1, 1.5, 1.75, 1.875, 1.9375, 1.969, 1.984, 1.992], c: 'c2', max: 2.2, vals: ['1', '1,5', '1,75', '1,88', '1,94', '', '', ''], curve: function () { return 2; }, cc: 'c4' }], d: 9, cap: 'Cada paso recorre la mitad de lo que falta hasta 2, pero nunca lo pasa.' },
  { t: 'formula', label: 'La condición de convergencia', f: 'Σ_{n=0}^{∞} rⁿ = 1/(1 − r)   ⇔   |r| < 1', note: 'Con |r| < 1, r^{N} → 0. Con |r| ≥ 1 no tiende a 0 y la suma no converge.', d: 9, cap: 'Esta desigualdad, |r| < 1, es la que da la ROC de la Z y la estabilidad BIBO.' },
  { t: 'table', head: 'Practica', rows: [['r = 0,5', '1/0,5 = 2', 'c6'], ['r = −0,5', '1/1,5 = 0,667', 'c6'], ['r = 0,9', '1/0,1 = 10', 'c6'], ['r = 1', 'crece sin fin: ∞', 'bad'], ['r = −1', '1, 0, 1, 0…: no converge', 'bad']], d: 10, cap: 'Cuanto más cerca de 1, más grande la suma: el sistema «tarda» más en olvidar.' },
  { t: 'formula', label: 'Si empieza en n = k', f: 'Σ_{n=k}^{∞} rⁿ = r^{k} / (1 − r)', note: 'Saca factor común r^{k} y lo que queda es la suma de siempre.', d: 8, cap: 'Ejemplo: Σ desde 2 de 0,5ⁿ = 0,25/0,5 = 0,5.' },
  { t: 'end', items: ['Σ rⁿ = 1/(1 − r)', 'Solo si |r| < 1', 'Desde k: r^{k}/(1 − r)'], d: 6 } ] },
{ id: 'b-geom-usos', tema: 'Base', title: 'Dónde aparece la suma geométrica', link: 'tema-4.html', scenes: [
  { t: 'steps', head: '1 · Estabilidad BIBO de h = aⁿ·1[n]', items: ['Σ|h[n]| = Σ |a|ⁿ', 'Es geométrica con r = |a|', 'Converge ⇔ |a| < 1', 'Vale 1/(1 − |a|) → estable'], d: 10, cap: 'Por eso un polo con |a| < 1 es estable: la serie de |h| converge.' },
  { t: 'steps', head: '2 · Transformada Z de aⁿ·1[n]', items: ['X(z) = Σ aⁿ z^{−n} = Σ (a·z^{−1})ⁿ', 'Geométrica con r = a/z', 'Converge ⇔ |a/z| < 1 ⇔ |z| > |a|', 'X(z) = 1/(1 − a z^{−1}) = z/(z − a)'], d: 11, cap: 'La desigualdad |r| < 1, despejada, es la región de convergencia.' },
  { t: 'steps', head: '3 · Convolución aⁿ ∗ bⁿ', items: ['y[n] = Σ_{k=0}^{n} aᵏ b^{n−k}', '= bⁿ · Σ_{k=0}^{n} (a/b)ᵏ  (finita, n + 1 términos)', '= bⁿ · (1 − (a/b)^{n+1}) / (1 − a/b)', '= (b^{n+1} − a^{n+1}) / (b − a)'], d: 12, cap: 'Aquí es la finita: va de 0 a n.' },
  { t: 'end', items: ['BIBO: r = |a|', 'Z: r = a/z → ROC', 'Convolución: la finita'], d: 6 } ] },
{ id: 'b-triangular', tema: 'Base', title: 'Desigualdad triangular', link: 'metodos-p1.html#p3', scenes: [
  { t: 'formula', label: 'El módulo de una suma nunca supera la suma de módulos', f: '|a + b| ≤ |a| + |b|', note: 'Como en un triángulo: un lado nunca mide más que los otros dos juntos.', d: 8, cap: 'Funciona con reales y con complejos; se cumple con igualdad si apuntan en la misma dirección.' },
  { t: 'formula', label: 'Con muchos términos', f: '|Σ x_{k}| ≤ Σ |x_{k}|', note: 'Aplicándola término a término. Ojo: al revés no vale.', d: 7, cap: 'Las cancelaciones solo pueden hacer la suma más pequeña, nunca más grande.' },
  { t: 'steps', head: 'Así se demuestra BIBO', items: ['|y[n]| = |Σ h[k]·x[n − k]|', '≤ Σ |h[k]|·|x[n − k]|   (triangular)', '≤ Σ |h[k]|·M   (entrada acotada |x| ≤ M)', '= M·Σ|h[k]|: finita si Σ|h| < ∞'], d: 13, cap: 'Tres desigualdades seguidas y queda demostrado que la salida está acotada.' },
  { t: 'steps', head: 'Y por qué la ROC son anillos', items: ['|Σ x[n] z^{−n}| ≤ Σ |x[n]|·|z|^{−n}', 'La cota solo depende de |z|, no del ángulo', 'Si converge en un punto, converge en todo su círculo', 'Por eso las ROC son círculos y anillos'], d: 12, cap: 'La convergencia de la Z depende del módulo de z, nunca de su ángulo.' },
  { t: 'end', items: ['|a + b| ≤ |a| + |b|', 'BIBO: |y| ≤ M·Σ|h|', 'ROC: depende solo de |z|'], d: 6 } ] },
{ id: 'b-complejos', tema: 'Base', title: 'Complejos: módulo y ángulo', link: 'tema-4.html', scenes: [
  { t: 'formula', label: 'Un complejo es un módulo y un ángulo', f: 'z = r·e^{jθ} = r(cos θ + j sen θ)', note: 'r = |z| = √(a² + b²) y θ = atan(b/a) si z = a + jb.', d: 9, cap: 'En el plano z, el módulo decide si un polo es estable y el ángulo cuánto oscila.' },
  { t: 'table', head: 'Reglas que se usan siempre', rows: [['|e^{jθ}|', '1 (está sobre el círculo)'], ['|z₁·z₂|', '|z₁|·|z₂|'], ['|z₁/z₂|', '|z₁| / |z₂|'], ['ángulo de z₁·z₂', 'θ₁ + θ₂']], d: 10, cap: 'Multiplicar complejos: multiplicas módulos y sumas ángulos.' },
  { t: 'steps', head: 'Ejemplo: z = 0,6 ± 0,8j', items: ['r = √(0,36 + 0,64) = 1', 'Está justo sobre el círculo unidad', 'θ = atan(0,8/0,6) = 53,1°', 'Oscila sin crecer ni decaer: límite de estabilidad'], d: 11, cap: 'Con 0,3 ± 0,4j el módulo sería 0,5: estable.' },
  { t: 'formula', label: 'Por qué funciona el filtro |a₀/aₙ|', f: '|a₀/aₙ| = |p₁|·|p₂|···|pₙ|', note: 'El término independiente es el producto de las raíces; en módulo, producto de módulos.', d: 8, cap: 'Si todos los |p| son < 1, el producto también: si sale ≥ 1, algún polo está fuera.' },
  { t: 'end', items: ['z = r·e^{jθ}', '|z₁z₂| = |z₁||z₂|', 'r < 1 estable · θ: oscilación'], d: 6 } ] },
{ id: 'b-fracciones', tema: 'Base', title: 'Fracciones simples en 30 s', link: 'tema-4.html#t4-receta-de-la-z-inversa', scenes: [
  { t: 'formula', label: 'Separar en sumandos sencillos', f: '1/((z − 1)(z − 0,5)) = A/(z − 1) + B/(z − 0,5)', fs: 28, note: 'Cada sumando tiene un solo polo: se invierte con la tabla.', d: 8, cap: 'Es el paso clave de la Z inversa y de pasar de X(s) a X(z).' },
  { t: 'steps', head: 'El truco de tapar', items: ['A: tapa (z − 1) y pon z = 1', 'A = 1/(1 − 0,5) = 2', 'B: tapa (z − 0,5) y pon z = 0,5', 'B = 1/(0,5 − 1) = −2'], d: 11, cap: 'Funciona para polos simples. Comprueba: 2/(z−1) − 2/(z−0,5) da el original.' },
  { t: 'steps', head: 'Casos especiales', items: ['Polo doble (z − p)²: hay A/(z − p) + B/(z − p)²', 'B se tapa igual; A se saca derivando o con un valor de z', 'Polos complejos: salen conjugados, calcula uno', 'Grado arriba ≥ grado abajo: divide primero'], d: 11, cap: 'En la Z, divide X(z) entre z antes de empezar.' },
  { t: 'end', items: ['Tapar y sustituir', 'Comprueba sumando', 'En Z: divide antes entre z'], d: 6 } ] },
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
{ id: 't1-diferencias', tema: 'T1–2', title: 'Programar una ecuación en diferencias', link: 'tema-1-2.html', scenes: [
  { t: 'title', kick: 'TEMA 2', ts: 36, text: 'y[n] = 0,5·y[n−1] + x[n]', sub: 'Así lo calcula el micro, muestra a muestra', d: 4, cap: 'Un controlador digital es justo esto: una ecuación que se repite cada T.' },
  { t: 'steps', head: 'El bucle de cada periodo', items: ['Lee la entrada: x = A/D()', 'Calcula: y = 0,5·y_ant + x', 'Escribe la salida: D/A(y)', 'Guarda: y_ant = y', 'Espera a la siguiente T'], d: 10, cap: 'La «memoria» del sistema es la variable y_ant: eso es el z^{−1}.' },
  { t: 'table', head: 'Con un escalón (x = 1)', rows: [['n = 0', 'y = 0 + 1 = 1'], ['n = 1', 'y = 0,5 + 1 = 1,5'], ['n = 2', 'y = 0,75 + 1 = 1,75'], ['n = 3', 'y = 0,875 + 1 = 1,875']], d: 9, cap: 'Cada paso suma la mitad de lo que faltaba.' },
  { t: 'stems', head: 'y[n] = 2 − 0,5ⁿ', rows: [{ label: 'y[n]', v: [1, 1.5, 1.75, 1.875, 1.94, 1.97, 1.98, 1.99], c: 'c2', max: 2.2, vals: ['1', '1,5', '1,75', '1,88', '', '', '', ''], curve: function () { return 2; }, cc: 'c4' }], d: 7, cap: 'Tiende a 2 = 1/(1 − 0,5): la ganancia estática.' },
  { t: 'end', items: ['Leer, calcular, escribir, guardar', 'y_ant es el z^{−1}', 'Ganancia estática: 1/(1 − 0,5) = 2'], d: 6 } ] },
{ id: 't1-autofuncion', tema: 'T1–2', title: 'zⁿ entra, zⁿ sale', link: 'tema-1-2.html', scenes: [
  { t: 'formula', label: 'La propiedad que justifica la Z', f: 'x[n] = zⁿ  →  y[n] = H(z)·zⁿ', note: 'Una exponencial atraviesa un LTI sin cambiar de forma: solo se multiplica por un número.', d: 8, cap: 'Por eso se dice que las exponenciales son autofunciones de los LTI.' },
  { t: 'steps', head: 'Ejemplo: y[n] = 0,5·y[n−1] + x[n]', items: ['H(z) = z/(z − 0,5)', 'Entrada x[n] = 2ⁿ', 'H(2) = 2/1,5 = 4/3', 'Salida: y[n] = (4/3)·2ⁿ'], d: 10, cap: 'Sin convoluciones: evalúas H en el número de la exponencial.' },
  { t: 'formula', label: 'Con una sinusoide: z = e^{jΩ}', f: 'cos(Ωn) → |H(e^{jΩ})|·cos(Ωn + ∠H)', note: 'Misma frecuencia; cambian la amplitud y la fase.', d: 8, cap: 'Así nace la respuesta en frecuencia de un sistema discreto.' },
  { t: 'end', items: ['zⁿ → H(z)·zⁿ', 'Evalúa H en el número', 'z = e^{jΩ}: respuesta en frecuencia'], d: 6 } ] },
{ id: 't1-parimpar', tema: 'T1–2', title: 'Parte par y parte impar', link: 'tema-1-2.html', scenes: [
  { t: 'formula', label: 'Toda secuencia se parte en dos', f: 'x_{p} = (x[n] + x[−n])/2    x_{i} = (x[n] − x[−n])/2', fs: 28, note: 'La par es simétrica respecto a n = 0; la impar, antisimétrica. Sumadas dan x[n].', d: 8, cap: 'Primero dibuja x[−n]: es x[n] reflejada en el eje vertical.' },
  { t: 'stems', head: 'x = [1, 2, 3] en n = 0, 1, 2   (eje n = −2 … 2)', rows: [{ label: 'x[n]', v: [0, 0, 1, 2, 3], c: 'c2', vals: ['0', '0', '1', '2', '3'] }, { label: 'x_{p}', v: [1.5, 1, 1, 1, 1.5], c: 'c6', vals: ['1,5', '1', '1', '1', '1,5'] }, { label: 'x_{i}', v: [-1.5, -1, 0, 1, 1.5], c: 'c3', neg: true, vals: ['−1,5', '−1', '0', '1', '1,5'] }], d: 10, cap: 'Comprueba: en n = 2, 1,5 + 1,5 = 3. En n = −2, 1,5 − 1,5 = 0.' },
  { t: 'steps', head: 'Para no fallar', items: ['La impar vale siempre 0 en n = 0', 'La par en n = 0 es x[0]', 'Suma las dos: debe salir x[n]'], d: 8, cap: 'Tres comprobaciones de 5 segundos.' },
  { t: 'end', items: ['x_{p} = (x[n] + x[−n])/2', 'x_{i} = (x[n] − x[−n])/2', 'x_{i}[0] = 0 siempre'], d: 6 } ] },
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
{ id: 't3-practico', tema: 'T3', title: '¿Qué T elijo en la práctica?', link: 'tema-3.html', scenes: [
  { t: 'formula', label: 'Shannon es el mínimo, no la receta', f: 'ω_{s} ≈ 10 a 30 · ω_{B}', note: 'ω_{B}: ancho de banda del lazo cerrado. Shannon solo pide más de 2.', d: 8, cap: 'En control se muestrea mucho más rápido de lo que pide Shannon.' },
  { t: 'formula', label: 'El motivo: el ZOH resta fase', f: 'φ_{ZOH} ≈ ω·T/2', note: 'Es el retardo de media muestra. Fase que pierdes = margen que pierdes.', d: 8, cap: 'Cuanto más grande es T, más fase se come el retenedor.' },
  { t: 'table', head: 'A ω_{c} = 2 rad/s', rows: [['T = 0,05 s', '2,9°', 'c6'], ['T = 0,1 s', '5,7°', 'c6'], ['T = 0,5 s', '28,6°', 'c4'], ['T = 1 s', '57,3°', 'bad']], d: 9, cap: 'Con T = 1 s pierdes casi 60° de margen: el lazo puede volverse inestable.' },
  { t: 'end', items: ['Shannon: ω_{s} > 2ω_{B}', 'En control: 10 a 30 veces', 'ZOH: pierde ωT/2 de fase'], d: 6 } ] },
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
{ id: 't4-directa', tema: 'T4', title: 'Z directa paso a paso', link: 'tema-4.html#t4-z-directa-paso', scenes: [
  { t: 'title', kick: 'TEMA 4', text: 'Z{0,5ⁿ·1[n]}', sub: 'Sin tabla, solo con la serie geométrica', d: 4, cap: 'Si sabes sumar una serie geométrica, sabes hacer cualquier Z directa.' },
  { t: 'steps', head: 'Cuatro líneas', items: ['X(z) = Σ 0,5ⁿ·z^{−n} (n ≥ 0)', '= Σ (0,5·z^{−1})ⁿ', '= 1/(1 − 0,5z^{−1})  si |0,5z^{−1}| < 1', '= z/(z − 0,5),   ROC: |z| > 0,5'], d: 10, cap: 'La condición de la serie es la ROC: no la olvides.' },
  { t: 'formula', label: 'La serie que lo hace todo', f: 'Σ_{n≥0} rⁿ = 1/(1 − r)   si |r| < 1', note: 'Si la suma empieza en n = 1: r/(1 − r).', d: 7, cap: 'La misma suma sale en BIBO, en convolución y aquí.' },
  { t: 'end', items: ['Junta todo en (·)ⁿ', 'Suma geométrica: 1/(1 − r)', '|r| < 1 es la ROC'], d: 6 } ] },
{ id: 't4-division', tema: 'T4', title: 'Z inversa por división larga', link: 'tema-4.html', scenes: [
  { t: 'formula', label: 'Cuando solo piden las primeras muestras', f: 'X(z) = z/(z² − 1,5z + 0,5)', note: 'Pásalo a potencias de z^{−1} y divide: cada término del cociente es una muestra.', d: 7, cap: 'No hace falta la fórmula cerrada: x[0], x[1], x[2]… salen solos.' },
  { t: 'steps', head: 'Truco: hazlo como recurrencia', items: ['X·(1 − 1,5z^{−1} + 0,5z^{−2}) = z^{−1}', 'x[n] = 1,5x[n−1] − 0,5x[n−2] + δ[n−1]', 'x[0] = 0,  x[1] = 1', 'x[2] = 1,5,  x[3] = 1,75'], d: 10, cap: 'Es la división larga escrita como bucle: mucho menos propensa a errores.' },
  { t: 'stems', head: 'Las mismas que por fracciones', rows: [{ label: 'x[n]', v: [0, 1, 1.5, 1.75, 1.875, 1.94], c: 'c2', max: 2.2, vals: ['0', '1', '1,5', '1,75', '1,88', ''] }], d: 7, cap: 'Coincide con 2 − 2·0,5ⁿ: dos métodos, mismo resultado.' },
  { t: 'end', items: ['Pasa a z^{−1}', 'Escríbelo como recurrencia', 'Sirve para las primeras muestras'], d: 6 } ] },
{ id: 't4-condiciones', tema: 'T4', title: 'Condiciones iniciales con la Z', link: 'tema-4.html', scenes: [
  { t: 'formula', label: 'La Z unilateral recuerda el pasado', f: 'y[n−1] → z^{−1}Y(z) + y[−1]', note: 'Ese y[−1] es la condición inicial: entra como un término más.', d: 8, cap: 'Es como la derivada en Laplace, que arrastra y(0).' },
  { t: 'steps', head: 'y[n] = 0,5y[n−1] + 1[n],  y[−1] = 4', items: ['Y = 0,5(z^{−1}Y + 4) + z/(z − 1)', 'Y(1 − 0,5z^{−1}) = 2 + z/(z − 1)', 'Libre: 2z/(z − 0,5) → 2·0,5ⁿ', 'Forzada: 2 − 0,5ⁿ'], d: 11, cap: 'La libre sale de y[−1]; la forzada, de la entrada.' },
  { t: 'stems', head: 'y[n] = 2 + 0,5ⁿ', rows: [{ label: 'y[n]', v: [3, 2.5, 2.25, 2.125, 2.06, 2.03, 2.02], c: 'c2', max: 3.2, vals: ['3', '2,5', '2,25', '2,13', '', '', ''], curve: function () { return 2; }, cc: 'c4' }], d: 7, cap: 'Compruébalo: y[0] = 0,5·4 + 1 = 3. La libre se apaga y queda 2.' },
  { t: 'end', items: ['y[n−1] → z^{−1}Y + y[−1]', 'Libre + forzada', 'Comprueba y[0] a mano'], d: 6 } ] },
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
{ id: 't5-existe', tema: 'T5', title: '¿Existe Y(z)/R(z)?', link: 'tema-5.html#t5-existe-la-funcion-de-transferencia-pulso', scenes: [
  { t: 'blocks', head: 'Mira la entrada', cols: [['R(s)', 'G(s)', 'T'], ['R(s)', 'T', 'G(s)', 'T']], titles: ['sin T en la entrada', 'con T en la entrada'], results: ['Y = (RG)(z)', 'Y = G(z)·R(z)'], d: 10, cap: 'Si la entrada entra en continuo a la planta, queda pegada a G y no se puede separar.' },
  { t: 'formula', label: 'Consecuencia', f: 'Y(z) = (RG)(z)  →  no hay Y/R', note: 'Puedes calcular la salida para una R concreta, pero no una función de transferencia.', d: 8, cap: 'Pregunta típica de test: «¿existe la FT pulso?». Busca el muestreador de la entrada.' },
  { t: 'end', items: ['Muestreador en la entrada → FT', 'Sin él: (RG)(z)', 'Salida sí, FT no'], d: 6 } ] },
{ id: 't5-pid', tema: 'T5', title: 'PID digital', link: 'tema-5.html#t5-pid-digital-programa-5-5', scenes: [
  { t: 'formula', label: 'Cada término, discretizado', f: 'u[k] = K_{p}e[k] + K_{i}T·Σe + K_{d}(e[k] − e[k−1])/T', fs: 25, note: 'La integral es una suma; la derivada, una resta entre dos muestras.', d: 9, cap: 'Integral por rectángulos y derivada por Euler hacia atrás.' },
  { t: 'formula', label: 'En z', f: 'G_{c}(z) = K_{p} + K_{i}T·z/(z − 1) + K_{d}(z − 1)/(Tz)', fs: 26, note: 'El integrador pone un polo en z = 1: error cero ante escalón.', d: 8, cap: 'z/(z − 1) es la suma acumulada; (z − 1)/z, la diferencia.' },
  { t: 'steps', head: 'Forma incremental (la que se programa)', items: ['Δu = u[k] − u[k−1]', 'Solo usa e[k], e[k−1], e[k−2]', 'No guarda la suma: no se dispara', 'u[k] = u[k−1] + Δu'], d: 9, cap: 'Es la forma de velocidad: más robusta frente a saturaciones.' },
  { t: 'end', items: ['Integral → Σ, derivada → resta', 'Integrador: polo en z = 1', 'Programa la forma incremental'], d: 6 } ] },
{ id: 't5-zmod', tema: 'T5', title: 'Lo que pasa entre muestras', link: 'tema-5.html#t5-respuesta-entre-muestras-transformada-z-', scenes: [
  { t: 'curve', head: 'Las muestras dicen «todo va bien»…', fns: [{ fn: function (t) { return 1 - Math.exp(-4 * t); }, c: 'mut', w: 0, samples: 4, sc: 'c6' }, { fn: function (t) { var w = 8 * PI; return 1 - Math.exp(-4 * t) * (Math.cos(w * t) + 4 / w * Math.sin(w * t)); }, c: 'c5', w: 3, delay: .5, label: 'salida real' }], ymax: 1.6, d: 10, cap: 'Si la oscilación tiene justo el periodo T, las muestras caen siempre en el mismo sitio y no la ven.' },
  { t: 'formula', label: 'La Z modificada', f: 'y(kT + mT),   0 ≤ m < 1', note: 'Desplazas el instante de muestreo una fracción m de periodo y vuelves a transformar.', d: 8, cap: 'Barriendo m de 0 a 1 reconstruyes la salida entera.' },
  { t: 'formula', label: 'Ejemplo de tabla', f: 'Z_{m}{1/(s + a)} = e^{−amT} / (z − e^{−aT})', fs: 28, note: 'Con m = 0 recuperas la Z normal, multiplicada por z^{−1}.', d: 8, cap: 'Mismos polos que la Z normal; cambia el numerador.' },
  { t: 'end', items: ['Las muestras pueden ocultar oscilaciones', 'Z modificada: y(kT + mT)', 'Mismos polos, otro numerador'], d: 6 } ] },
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
{ id: 't6-jury3', tema: 'T6', title: 'Jury de grado 3', link: 'tema-6.html#t6-ejemplo-tabla-de-jury-de-grado-3-program', scenes: [
  { t: 'formula', label: 'P(z) = a₃z³ + a₂z² + a₁z + a₀', f: 'P(1) > 0   −P(−1) > 0   |a₀| < a₃   |b₀| > |b₂|', fs: 26, note: 'b₀ = a₀² − a₃²     b₂ = a₀a₂ − a₃a₁', d: 9, cap: 'Las tres primeras son como en grado 2; la cuarta sale de una fila de la tabla.' },
  { t: 'table', head: 'z³ − 1,2z² + 0,47z − 0,06', rows: [['P(1) = 0,21', '> 0 ✓', 'c6'], ['−P(−1) = 2,73', '> 0 ✓', 'c6'], ['|a₀| = 0,06 < 1', '✓', 'c6'], ['|b₀| = 0,996 > |b₂| = 0,398', '✓ ESTABLE', 'c6']], d: 11, cap: 'Polos 0,5, 0,4 y 0,3: todos dentro, como dice Jury.' },
  { t: 'steps', head: 'Orden para ahorrar tiempo', items: ['Primero P(1) y P(−1): son las más rápidas', 'Después |a₀| < aₙ', 'Si todo pasa, la fila b', 'Si falla una, ya has terminado'], d: 8, cap: 'Con grado n: (−1)ⁿ·P(−1) > 0.' },
  { t: 'end', items: ['P(1) > 0,  (−1)ⁿP(−1) > 0', '|a₀| < aₙ', '|b₀| > |b₂|'], d: 6 } ] },
{ id: 't6-bilineal', tema: 'T6', title: 'Bilineal + Routh', link: 'tema-6.html#t6-jury-general-y-transformacion-bilineal-p', scenes: [
  { t: 'formula', label: 'Lleva el círculo al semiplano', f: 'z = (1 + w)/(1 − w)', note: 'Dentro del círculo en z ⇔ semiplano izquierdo en w. Ahí ya vale Routh.', d: 8, cap: 'Así reutilizas lo que ya sabes de continuo.' },
  { t: 'steps', head: 'z² − 1,2z + 0,5', items: ['Sustituye y multiplica por (1 − w)²', '(1 + w)² − 1,2(1 − w²) + 0,5(1 − w)²', '= 2,7w² + 1·w + 0,3', 'Grado 2, todos positivos → ESTABLE'], d: 11, cap: 'Curiosidad: 2,7 es P(−1) y 0,3 es P(1).' },
  { t: 'end', items: ['z = (1 + w)/(1 − w)', 'Multiplica por (1 − w)ⁿ', 'Routh en w'], d: 6 } ] },
{ id: 't6-especificaciones', tema: 'T6', title: 'De ζ y ωₙ a polos en z', link: 'tema-6.html', scenes: [
  { t: 'steps', head: 'ζ = 0,5,  ωₙ = 2 rad/s,  T = 0,2 s', items: ['En s: −ζωₙ ± jωₙ√(1 − ζ²) = −1 ± 1,73j', 'Módulo en z: r = e^{−1·0,2} = 0,82', 'Ángulo: θ = 1,73·0,2 = 0,35 rad (19,8°)', 'z = 0,77 ± 0,28j'], d: 11, cap: 'Siempre lo mismo: pasa a s y aplica z = e^{sT}.' },
  { t: 'circle', head: 'Los polos deseados', poles: [[.77, .28], [.77, -.28]], d: 7, cap: 'Cerca del 1 y con poco ángulo: lento y poco oscilante, como pide ζ = 0,5.' },
  { t: 'table', head: 'Leer las especificaciones', rows: [['Rapidez', 'r = e^{−ζωₙT}'], ['Oscilación', 'θ = ωₙ√(1 − ζ²)·T'], ['Muestras por ciclo', '2π/θ ≈ 18'], ['Asentamiento 2 %', '4/(ζωₙ) = 4 s = 20 T']], d: 9, cap: 'Si sale menos de unas 8 muestras por ciclo, T es demasiado grande.' },
  { t: 'end', items: ['Especificación → polo en s', 'z = e^{sT}', 'r: rapidez · θ: oscilación'], d: 6 } ] },
{ id: 't6-tipos', tema: 'T6', title: 'Error ante rampa: Kᵥ', link: 'tema-6.html', scenes: [
  { t: 'table', head: 'Error según el tipo (polos en z = 1)', rows: [['tipo 0', '1/(1 + Kₚ)  ·  ∞'], ['tipo 1', '0  ·  1/Kᵥ'], ['tipo 2', '0  ·  0'], ['error ante', 'escalón · rampa', 'c4']], d: 10, cap: 'Cada integrador quita un escalón de dificultad.' },
  { t: 'formula', label: 'La constante de velocidad', f: 'Kᵥ = lím_{z→1} (1 − z^{−1})·G_{c}(z)G(z) / T', fs: 28, note: 'El /T es lo que la distingue de la de continuo.', d: 8, cap: 'Error ante rampa unitaria: e∞ = 1/Kᵥ.' },
  { t: 'steps', head: 'El ejemplo clásico, T = 1', items: ['(1 − z^{−1}) cancela el (z − 1)', 'En z = 1: K·0,632/0,632 = K', 'Kᵥ = K,  e∞ = 1/K', 'Pero estable solo si K < 2,39'], d: 10, cap: 'Más K, menos error… hasta que el lazo se vuelve inestable.' },
  { t: 'end', items: ['Tipo = polos en z = 1', 'Kᵥ = lím (1 − z^{−1})GcG/T', 'e rampa = 1/Kᵥ'], d: 6 } ] },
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
{ id: 't7-reglas', tema: 'T7', title: 'Ragazzini: las 3 reglas', link: 'metodos-p2.html#m7', scenes: [
  { t: 'formula', label: 'Eliges el lazo cerrado y despejas', f: 'G_{c} = (1/G)·H/(1 − H)', note: 'H(z) = N(z)/D(z): D sale de los polos que piden las especificaciones.', d: 8, cap: 'Pero no vale cualquier H: tiene que cumplir tres reglas.' },
  { t: 'table', head: 'Las reglas', rows: [['R1 causalidad', 'μ(H) ≥ μ(G)'], ['R2 estabilidad', 'no cancelar lo de fuera', 'c4'], ['R3 error nulo', 'H(1) = 1', 'c6']], d: 10, cap: 'μ = grado del denominador − grado del numerador (grado relativo).' },
  { t: 'steps', head: 'Ejemplo: polos de G en 1 y 0,9048', items: ['μ(G) = 1 → N de grado ≤ 1', 'Polo z = 1 en el borde → 1 − H tiene el cero z = 1', 'H(1) = 1 → N(1) = D(1) = 0,5828', 'N = 0,2963(z + 0,9672) → G_{c} = 6,12(z − 0,9048)/(z − 0,0812)'], d: 14, try: 1, tryq: 'Grado relativo de G: ¿qué grado máximo puede tener N(z)?', cap: 'Polos deseados: z² − 0,785z + 0,3678 (ζ = 0,5, ωₙ = 10, T = 0,1).' },
  { t: 'circle', head: 'Polos deseados del lazo cerrado', poles: [[.3925, .4623], [.3925, -.4623]], d: 7, cap: 'Módulo 0,607 = e^{−0,5}: decaen rápido. Ángulo 0,87 rad: oscilan poco.' },
  { t: 'end', items: ['R1: μ(H) ≥ μ(G)', 'R2: lo de fuera del disco no se cancela', 'R3: H(1) = 1'], d: 6 } ] },
{ id: 't7-deadbeat', tema: 'T7', title: 'Ragazzini y deadbeat', link: 'tema-7.html', scenes: [
  { t: 'formula', label: 'Eliges el lazo cerrado H(z) que quieres', f: 'G_{c} = (1/G)·H/(1 − H)', note: 'Y despejas el controlador. Eso es Ragazzini.', d: 7, cap: 'Síntesis directa: primero el resultado, luego el controlador.' },
  { t: 'formula', label: 'Deadbeat: llegar en d muestras', f: 'H(z) = z^{−d}', note: 'Con G = (1 − p)/(z − p) y d = 1:', f2: 'G_{c} = (z − p)/((1 − p)(z − 1))', d: 9, cap: 'Tiene un integrador (z − 1): sin él no habría error cero.' },
  { t: 'stems', head: 'Respuesta al escalón: y[k] = 1[k − 1]', rows: [{ label: 'y[k]', v: [0, 1, 1, 1, 1, 1, 1, 1], c: 'c6', max: 1.3, vals: ['0', '1', '1', '1', '', '', '', ''] }], d: 7, cap: 'Llega en una sola muestra y se queda. Ojo: la señal de control puede ser enorme.' },
  { t: 'end', items: ['G_{c} = (1/G)·H/(1 − H)', 'Deadbeat: H = z^{−d}', 'Necesita integrador'], d: 6 } ] },
{ id: 't7-emulacion', tema: 'T7', title: 'Euler, Euler atrás o Tustin', link: 'tema-7.html#t7-diseno-por-emulacion-programa-7-1-priori', scenes: [
  { t: 'table', head: 'Tres sustituciones de s', rows: [['Euler adelante', 's = (z − 1)/T'], ['Euler atrás', 's = (z − 1)/(Tz)'], ['Tustin', 's = (2/T)(z − 1)/(z + 1)']], d: 8, cap: 'Las tres aproximan la derivada; cambian en qué parte del plano z dejan los polos.' },
  { t: 'table', head: 'C(s) = 1/(s + 1),  T = 0,1', rows: [['Euler adelante', '0,1/(z − 0,9)'], ['Euler atrás', '0,091z/(z − 0,909)'], ['Tustin', '0,048(z + 1)/(z − 0,905)'], ['Exacto e^{−T}', 'polo en 0,905', 'c6']], d: 10, cap: 'Con T pequeño las tres se parecen; Tustin es la más cercana.' },
  { t: 'steps', head: 'Lo que pregunta el examen', items: ['Euler adelante: puede volver inestable algo estable', 'Euler atrás: siempre estable, pero deforma', 'Tustin: estable ⇔ estable, sin aliasing', 'Comprueba ganancia estática: C(z = 1) = C(s = 0)'], d: 10, cap: 'Las tres cumplen la última: en z = 1 dan lo mismo que en s = 0.' },
  { t: 'end', items: ['Adelante: riesgo de inestabilidad', 'Atrás: siempre estable', 'Tustin: la más usada'], d: 6 } ] },
{ id: 't7-receta', tema: 'T7', title: 'Diseño completo en 4 pasos', link: 'tema-7.html#t7-receta', scenes: [
  { t: 'steps', head: 'La receta de examen', items: ['Planta con ZOH a z', 'Elige K por la especificación de error', 'Comprueba estabilidad con Jury', 'Mira dónde quedan los polos'], d: 9, cap: 'Las tres primeras ya las has visto; la cuarta es la que más se olvida.' },
  { t: 'steps', head: 'Piden error ante rampa ≤ 0,5', items: ['G = (0,368z + 0,264)/((z − 1)(z − 0,368))', 'Kᵥ = K ≥ 2 → K = 2', 'Jury: 0 < K < 2,39 → estable ✓', 'P(z) = z² − 0,632z + 0,896'], d: 10, cap: 'Cumple el error y es estable. ¿Hemos terminado?' },
  { t: 'circle', head: 'K = 2: polos en 0,32 ± 0,89j', poles: [[.316, .893], [.316, -.893]], readout: function () { return '|z| = 0,95   muy oscilante'; }, d: 8, cap: 'Están casi en el borde: oscila mucho. Hace falta un compensador además de K.' },
  { t: 'end', items: ['Error → K', 'Jury → ¿estable?', 'Polos → ¿bien amortiguado?'], d: 6 } ] },
/* ================= Exámenes reales ================= */
{ id: 'ex-ep1-p1', tema: 'Examen', title: 'EP1 2026 · P1: suma de exponenciales', link: 'ep1-2026.html', scenes: [
  { t: 'formula', label: 'Demuestra que vale N si N | k, y 0 si no', f: 'S = Σ_{n=n₀}^{n₀+N−1} e^{j2πkMn/N}', fs: 30, note: 'Con mcd(M, N) = 1. Es el problema 1 del parcial de este curso (3,5 puntos).', d: 9, cap: 'Parece difícil, pero es una suma geométrica disfrazada.' },
  { t: 'steps', head: 'Resolución', items: ['Razón r = e^{j2πkM/N}: es geométrica', 'Si N | k: r = 1 → cada término vale 1 → S = N', 'Si N ∤ k: r ≠ 1 (lema de Euclides, mcd = 1)', 'S = r^{n₀}(1 − r^{N})/(1 − r) y r^{N} = e^{j2πkM} = 1 → S = 0'], d: 14, cap: 'El punto que puntúa: justificar que r ≠ 1 antes de usar la fórmula.' },
  { t: 'formula', label: 'Interpretación geométrica', f: 'N vectores unitarios equiespaciados → suma 0', note: 'Forman un polígono regular cerrado: puestos uno tras otro vuelven al origen.', d: 8, cap: 'Si N divide a k, todos apuntan igual y se suman: N.' },
  { t: 'end', items: ['Reconoce la geométrica', 'Justifica r ≠ 1', 'Polígono cerrado → 0'], d: 6 } ] },
{ id: 'ex-ep1-p2', tema: 'Examen', title: 'EP1 2026 · P2: FIR con una exponencial', link: 'ep1-2026.html', scenes: [
  { t: 'formula', label: 'h[n] = Σ_{m=0}^{P−1} aᵐ δ[n − m],  x[n] = e^{jΩ₀n}', f: 'Demuestra y[n] = λ·x[n] y calcula λ', fs: 30, note: 'Y después: ¿qué pulsaciones anulan la salida?', d: 8, cap: 'Es la propiedad de autofunción: la exponencial sale igual, por un número.' },
  { t: 'steps', head: 'Resolución', items: ['y[n] = Σ aᵐ e^{jΩ₀(n − m)} = e^{jΩ₀n}·Σ (a e^{−jΩ₀})ᵐ', 'λ = Σ qᵐ con q = a e^{−jΩ₀}: geométrica finita', 'λ = (1 − aᴾ e^{−jΩ₀P}) / (1 − a e^{−jΩ₀})', 'Salida nula ⇔ λ = 0 ⇔ |a|ᴾ = 1 ⇒ a = ±1'], d: 14, cap: 'Con a = 1 se anula en Ω₀ = 2πk/P (P ∤ k): media móvil que borra esas frecuencias.' },
  { t: 'table', head: 'Ejemplo P = 4, a = 1', rows: [['Ω₀ = 0', '|λ| = 4', 'c6'], ['Ω₀ = π/2', 'λ = 0', 'bad'], ['Ω₀ = π', 'λ = 0', 'bad'], ['Ω₀ = −π/2', 'λ = 0', 'bad']], d: 8, cap: 'Son los 4 vectores del problema 1 sumándose a cero.' },
  { t: 'end', items: ['Saca e^{jΩ₀n} factor común', 'λ es una geométrica', 'Se anula solo si a = ±1'], d: 6 } ] },
{ id: 'ex-ep1-p3', tema: 'Examen', title: 'EP1 2026 · P3: 60 Hz muestreados a 50 Hz', link: 'ep1-2026.html', scenes: [
  { t: 'formula', label: 'x(t) = e^{j(ω₀t + θ₀)},  f₀ = 60 Hz,  fs = 50 Hz', f: 'Ω = ω₀Tₛ = 120π · 0,02 = 2,4π', note: 'Pulsación principal: réstale 2π hasta caer en (−π, π].', d: 8, cap: 'Primer paso siempre: sustituir t = nTₛ.' },
  { t: 'steps', head: 'Resolución', items: ['2,4π − 2π = 0,4π → x[n] = e^{j(0,4πn + θ₀)}', 'Alias: f₀ − fs = 60 − 50 = 10 Hz', 'Gira 1,2 vueltas por muestra; se ven 0,2', '0,4π > 0: mismo sentido, pero mucho más lento'], d: 12, cap: 'Con 90 Hz el giro se invertiría: el efecto de la rueda de carro.' },
  { t: 'end', items: ['Ω = ω₀Tₛ', 'Reduce a (−π, π]', 'El signo de Ω da el sentido de giro'], d: 6 } ] },
{ id: 'ex-2526-p1', tema: 'Examen', title: 'Examen 2025-26 · P1: periodicidad', link: 'examen-2025-26.html', scenes: [
  { t: 'formula', label: 'x(t) = A·cos(ωt + θ) muestreada con Tₛ', f: 'x[n] = A·cos(Ωn + θ),   Ω = ωTₛ = 2π f/fs', note: 'Distingue x*(t) (tren de impulsos, continua) de x[n] (lista de números).', d: 9, cap: 'Te piden las dos: la señal de datos muestreados y la secuencia.' },
  { t: 'steps', head: 'Resolución', items: ['x[n + N] = x[n] ⇔ ΩN = 2πk', '⇔ Ω/2π = f/fs = k/N racional', 'cos(5n) nunca se repite: 5/2π es irracional', 'Secuencias distintas solo para 0 ≤ f ≤ fs/2'], d: 13, cap: 'Fuera de ese rango, frecuencias separadas fs dan la misma secuencia: aliasing.' },
  { t: 'end', items: ['Ω = ωTₛ', 'Periódica ⇔ f/fs racional', 'Rango útil: 0 ≤ f ≤ fs/2'], d: 6 } ] },
{ id: 'ex-2526-p2', tema: 'Examen', title: 'Examen 2025-26 · P2: ¿cuántos sistemas?', link: 'examen-2025-26.html', scenes: [
  { t: 'formula', label: 'Polos {−3, ½, 2}, cero {1}', f: '¿ROC si es estable?  ¿Causal y estable?  ¿Cuántos sistemas?', fs: 26, note: 'Los ceros no influyen: solo cuentan los módulos de los polos, 0,5, 2 y 3.', d: 8, cap: 'Las fronteras posibles de la ROC son las circunferencias de esos radios.' },
  { t: 'circle', head: 'La estable: ½ < |z| < 2', roc: 'ann', r1: .5, r2: 1.4, poles: [[.5, 0], [1.4, 0], [-1.45, 0]], d: 8, cap: 'Es el único anillo que contiene |z| = 1. (El 2 y el −3 están dibujados más cerca para que quepan.)' },
  { t: 'table', head: 'Las 4 ROC posibles', rows: [['|z| < ½', 'anticausal, inestable', 'bad'], ['½ < |z| < 2', 'bilateral, ESTABLE', 'c6'], ['2 < |z| < 3', 'bilateral, inestable', 'bad'], ['|z| > 3', 'causal, inestable', 'bad']], d: 10, cap: 'Causal y estable a la vez es imposible: hay polos fuera del círculo. Respuesta: 4 sistemas.' },
  { t: 'end', items: ['Ordena polos por módulo', 'Estable: la ROC contiene |z| = 1', 'Nº de sistemas = nº de anillos'], d: 6 } ] },
{ id: 'ex-2526-p3', tema: 'Examen', title: 'Examen 2025-26 · P3: lazo con dos ramas', link: 'examen-2025-26.html', scenes: [
  { t: 'formula', label: 'C = G₃[G₁E* − H·C*] + G₂E*', f: 'C*/R* = A / (1 + A + B)', note: 'A = (G₁G₃)(z) + G₂(z)     B = (G₃H)(z)', d: 10, cap: 'G₃ va detrás de G₁ y de H sin muestreador: se discretizan juntos.' },
  { t: 'steps', head: 'Resolución (T = 2 s)', items: ['Escribe C en s siguiendo el diagrama', 'Muestrea: (G₁G₃)*, G₂*, (G₃H)*, y E* = R* − C*', 'Con a = e^{−2}: (G₁G₃) = 1,729/(z − 0,135)', 'C/R = (2,22z − 0,098)/(z² + 6,39z − 0,175)'], d: 14, cap: 'Cada bloque con ZOH: (1 − z^{−1})·Z{F(s)/s}.' },
  { t: 'formula', label: 'Y coméntalo aunque no lo pidan', f: 'Polos: −6,42 y 0,027 → INESTABLE', note: 'Uno está fuera del círculo unidad.', d: 7, cap: 'Decir algo de la estabilidad suele sumar puntos.' },
  { t: 'end', items: ['Ecuación en s, luego muestrear', 'Bloques sin T en medio: juntos', 'Comprueba la estabilidad'], d: 6 } ] },
{ id: 'ex-2526-p4', tema: 'Examen', title: 'Examen 2025-26 · P4: Ragazzini', link: 'examen-2025-26.html', scenes: [
  { t: 'formula', label: 'G(z) = 0,4(z + 1,5)/(z(z − 0,8))', f: 'Polos en 0,4 y 0,5,  error nulo ante escalón', fs: 28, note: 'El cero −1,5 está fuera del círculo: no se puede cancelar.', d: 9, cap: 'Regla: un cero de G fuera del círculo tiene que ser también cero de H.' },
  { t: 'steps', head: 'Resolución', items: ['H(z) = K(z + 1,5)/((z − 0,4)(z − 0,5))', 'H(1) = 1 → K·2,5/(0,6·0,5) = 1 → K = 0,12', '1 − H = (z − 1)(z − 0,02)/((z − 0,4)(z − 0,5))', 'G_{c} = 0,3z(z − 0,8)/((z − 1)(z − 0,02))'], d: 14, cap: 'El (z − 1) de 1 − H es el integrador que da error nulo.' },
  { t: 'end', items: ['Cero de G fuera → cero de H', 'H(1) = 1 para el escalón', 'G_{c} = (1/G)·H/(1 − H)'], d: 6 } ] }
];
})();

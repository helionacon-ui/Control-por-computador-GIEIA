/* Lecciones largas de Control por Computador: encadenan los reels de cada tema
   (con su voz) y se paran a preguntar al acabar cada parte. Necesita reels-data.js y reels-voz.js. */
(function () {
var Q = {
 'ex-ep1-p1': ['En la suma del EP1, ¿qué hay que justificar antes de usar la fórmula de la geométrica?', ['Que r ≠ 1', 'Que |r| < 1', 'Que N es par'], 0, 'La fórmula (1 − r^{N})/(1 − r) solo vale con r ≠ 1; ahí entra el lema de Euclides.'],
 'ex-ep1-p2': ['En el FIR del EP1, ¿cuándo puede anularse la salida?', ['Solo si a = ±1', 'Para cualquier a', 'Nunca'], 0, 'λ = 0 exige |a|ᴾ = 1.'],
 'ex-ep1-p3': ['60 Hz muestreados a 50 Hz. ¿Pulsación principal?', ['0,4π', '2,4π', '−0,4π'], 0, '2,4π − 2π = 0,4π.'],
 'ex-2526-p1': ['¿Es periódica x[n] = cos(5n)?', ['No', 'Sí, N = 5', 'Sí, N = 2π/5'], 0, '5/2π no es racional.'],
 'ex-2526-p2': ['Polos {−3, ½, 2}. ¿Cuántos sistemas distintos?', ['4', '3', '1'], 0, 'Tres circunferencias → cuatro anillos posibles.'],
 'ex-2526-p3': ['G₁ y G₃ en serie sin muestreador entre ellos. ¿Cómo se discretizan?', ['Juntos: (G₁G₃)(z)', 'Por separado: G₁(z)·G₃(z)', 'Solo G₃'], 0, 'Sin muestreador en medio, el producto se transforma de una vez.'],
 'ex-2526-p4': ['La planta tiene un cero en −1,5. En Ragazzini…', ['Debe ser también cero de H', 'Se cancela con el controlador', 'No importa'], 0, 'Cancelarlo dejaría un polo inestable oculto.'],
 'b-geom-finita': ['¿Cuánto vale 1 + 2 + 4 + 8 + 16?', ['31', '32', '30'], 0, 'r = 2, N = 5: (1 − 2⁵)/(1 − 2) = (1 − 32)/(−1) = 31.'],
 'b-geom-infinita': ['¿Cuánto vale Σ (0,8)ⁿ desde n = 0 hasta ∞?', ['5', '0,8', 'No converge'], 0, '|0,8| < 1, así que vale 1/(1 − 0,8) = 1/0,2 = 5.'],
 'b-geom-usos': ['x[n] = 3ⁿ·1[n]. ¿Cuál es su ROC?', ['|z| > 3', '|z| < 3', '|z| > 1/3'], 0, 'La serie Σ(3/z)ⁿ converge si |3/z| < 1, es decir |z| > 3.'],
 'b-triangular': ['La desigualdad triangular dice que…', ['|a + b| ≤ |a| + |b|', '|a + b| ≥ |a| + |b|', '|a·b| ≤ |a| + |b|'], 0, 'Las cancelaciones solo pueden reducir el módulo de la suma.'],
 'b-complejos': ['Polo en z = 0,3 + 0,4j. ¿Su módulo?', ['0,5: estable', '0,7: estable', '1: límite'], 0, '√(0,09 + 0,16) = √0,25 = 0,5.'],
 'b-fracciones': ['1/((z − 2)(z − 1)) = A/(z − 2) + B/(z − 1). ¿Cuánto vale A?', ['1', '−1', '2'], 0, 'Tapa (z − 2) y pon z = 2: 1/(2 − 1) = 1.'],
 't1-cuantizar': ['Un A/D de 3 bits con rango ±1,5 V. ¿Cuánto vale el escalón Δ?', ['0,375 V', '0,5 V', '0,1875 V'], 0, 'Δ = 2A/2ᵇ = 3/8 = 0,375 V. El error máximo es la mitad: 0,1875 V.'],
 't1-periodica': ['¿Es periódica x[n] = cos(0,4πn)?', ['Sí, N = 5', 'Sí, N = 10', 'No'], 0, 'Ω/2π = 0,2 = 1/5: racional, periodo N = 5.'],
 't1-parimpar': ['¿Cuánto vale siempre la parte impar en n = 0?', ['x[0]', '0', 'x[0]/2'], 1, 'x_{i}[0] = (x[0] − x[0])/2 = 0.'],
 't2-propiedades': ['y[n] = x[n] + 3. ¿Qué propiedad falla?', ['Linealidad', 'Causalidad', 'Invarianza'], 0, 'El «+ 3» hace que entrada cero no dé salida cero: no es lineal.'],
 't1-autofuncion': ['H(z) = z/(z − 0,5) y la entrada es 3ⁿ. ¿Cuánto vale la salida?', ['1,2·3ⁿ', '3ⁿ', '0,6·3ⁿ'], 0, 'H(3) = 3/2,5 = 1,2. Sale 1,2·3ⁿ.'],
 't1-diferencias': ['y[n] = 0,8y[n−1] + x[n] con escalón. ¿A qué valor tiende y?', ['5', '1,25', '0,8'], 0, 'Ganancia estática 1/(1 − 0,8) = 5.'],
 't2-convolucion': ['x tiene 4 muestras y h tiene 3. ¿Cuántas tiene x ∗ h?', ['6', '7', '12'], 0, '4 + 3 − 1 = 6.'],
 't2-bibo': ['h[n] = (0,5)ⁿ·1[n]. ¿Es BIBO estable?', ['Sí, Σ|h| = 2', 'No, Σ|h| = ∞', 'Depende de la entrada'], 0, 'Serie geométrica: 1/(1 − 0,5) = 2, finita.'],
 't3-fourier': ['Una onda cuadrada simétrica, ¿qué armónicos tiene?', ['Solo impares', 'Solo pares', 'Todos'], 0, 'Por su simetría solo aparecen los impares: 1, 3, 5…'],
 't3-espectro': ['Señal de banda 50 Hz. ¿Cuál es la mínima fs para no tener aliasing?', ['Más de 100 Hz', 'Más de 50 Hz', 'Más de 25 Hz'], 0, 'Shannon: fs > 2·50 = 100 Hz.'],
 't3-aliasing': ['Una señal de 9 Hz muestreada a 10 Hz parece de…', ['1 Hz', '9 Hz', '19 Hz'], 0, '|9 − 10| = 1 Hz.'],
 't3-reconstruir': ['¿Por qué el ZOH empeora la estabilidad del lazo?', ['Equivale a un retardo de T/2', 'Añade ganancia', 'Elimina armónicos'], 0, 'El retardo de media muestra resta fase ≈ ωT/2.'],
 't3-practico': ['Ancho de banda del lazo: 5 rad/s. ¿Qué ωs es razonable en control?', ['50 a 150 rad/s', '10 rad/s', '5 rad/s'], 0, 'Entre 10 y 30 veces el ancho de banda.'],
 't4-z': ['¿Cuál es la Z de 0,9ⁿ·1[n]?', ['z/(z − 0,9)', '1/(z − 0,9)', 'z/(z + 0,9)'], 0, 'aⁿ → z/(z − a).'],
 't4-directa': ['En la Z directa de aⁿ·1[n], ¿de dónde sale la ROC |z| > |a|?', ['De la condición de la serie geométrica', 'De la tabla', 'Del valor final'], 0, 'La serie solo converge si |a·z^{−1}| < 1.'],
 't4-roc': ['ROC 0,5 < |z| < 2. ¿Cómo es el sistema?', ['Estable, no causal', 'Causal e inestable', 'Causal y estable'], 0, 'Contiene |z| = 1 → estable; es un anillo → no causal.'],
 't4-inversa': ['Antes de hacer fracciones simples con X(z), ¿qué conviene hacer?', ['Dividir entre z', 'Multiplicar por z', 'Derivar'], 0, 'Así cada término queda como z/(z − a) al volver a multiplicar.'],
 't4-division': ['La división larga es especialmente útil cuando…', ['Solo piden las primeras muestras', 'Hay polos dobles', 'La ROC es un anillo'], 0, 'Da las muestras una a una sin fórmula cerrada.'],
 't4-final': ['X(z) = z/((z − 1)(z − 0,8)). ¿Cuánto vale x[∞]?', ['5', '1', '0,8'], 0, '(1 − z^{−1})X = 1/(z − 0,8) → en z = 1: 1/0,2 = 5.'],
 't4-condiciones': ['Con la Z unilateral, y[n−1] se transforma en…', ['z^{−1}Y(z) + y[−1]', 'z^{−1}Y(z)', 'zY(z) − y[0]'], 0, 'El término y[−1] es la condición inicial.'],
 't5-muestreadores': ['G₁(s) y G₂(s) seguidos SIN muestreador entre ellos. La FT pulso es…', ['(G₁G₂)(z)', 'G₁(z)·G₂(z)', 'G₁(z) + G₂(z)'], 0, 'Sin muestreador en medio se transforma el producto de una vez.'],
 't5-existe': ['Si la entrada R(s) entra en continuo a G(s) sin muestrear…', ['No existe Y(z)/R(z)', 'Y/R = G(z)', 'Y/R = 1'], 0, 'Solo puedes obtener Y(z) = (RG)(z).'],
 't5-zoh': ['Con ZOH, 2/(s + 2) y T = 0,5. ¿Dónde queda el polo en z?', ['e^{−1} ≈ 0,368', '0,5', 'e^{−2} ≈ 0,135'], 0, 'p = e^{−aT} = e^{−2·0,5} = e^{−1}.'],
 't5-residuos': ['En el método de residuos, ¿cuántos residuos sumas?', ['Uno por cada polo de X(s)', 'Uno por cada cero', 'Siempre dos'], 0, 'Un residuo por polo; si es doble, derivas una vez.'],
 't5-mapa': ['Un polo en s = −3 con T = 0,1 cae en z =', ['e^{−0,3} ≈ 0,74', '−0,3', '0,97'], 0, 'z = e^{sT} = e^{−0,3}.'],
 't5-lazo': ['¿Cuál es la ecuación característica del lazo digital?', ['1 + G_{c}(z)G(z) = 0', 'G_{c}(z)G(z) = 0', '1 − G(z) = 0'], 0, 'El denominador de Y/R.'],
 't5-pid': ['¿Qué término del PID digital pone un polo en z = 1?', ['El integral', 'El derivativo', 'El proporcional'], 0, 'z/(z − 1) es la suma acumulada.'],
 't5-zmod': ['¿Para qué sirve la Z modificada?', ['Ver la salida entre muestras', 'Quitar el aliasing', 'Calcular el error'], 0, 'Calcula y(kT + mT) con 0 ≤ m < 1.'],
 't6-filtro': ['P(z) = 2z² + z + 3. Según el filtro rápido…', ['Inestable seguro', 'Estable seguro', 'Candidato'], 0, '|a₀/aₙ| = 3/2 ≥ 1 → inestable.'],
 't6-jury': ['z² − 0,5z + 0,3: |a₀| = 0,3, P(1) = 0,8, P(−1) = 1,8. ¿Es estable?', ['Sí', 'No'], 0, 'Las tres condiciones se cumplen.'],
 't6-jury3': ['En Jury de grado 3, ¿qué signo debe tener P(−1)?', ['Negativo', 'Positivo', 'Da igual'], 0, '(−1)³·P(−1) > 0 ⇒ P(−1) < 0.'],
 't6-schur': ['En Schur‑Cohn, el polinomio p − k·p* siempre termina en…', ['0 (se quita y baja un grado)', '1', 'a₀'], 0, 'Por eso cada paso baja un grado.'],
 't6-bilineal': ['¿Qué cambio lleva el círculo unidad al semiplano izquierdo?', ['z = (1 + w)/(1 − w)', 'z = e^{wT}', 'z = 1/w'], 0, 'Después se aplica Routh en w.'],
 't6-rangok': ['Si una condición da K < 2,39 y otra K < 26,3, ¿qué manda?', ['K < 2,39', 'K < 26,3', 'Ninguna'], 0, 'La intersección: la más restrictiva.'],
 't6-especificaciones': ['Un polo en z con módulo muy cerca de 1 significa…', ['Respuesta lenta', 'Respuesta muy rápida', 'Inestabilidad'], 0, 'r = e^{−σT} ≈ 1 ⇒ σ pequeño: decae despacio.'],
 't6-error': ['¿Qué elimina el error ante escalón?', ['Un polo en z = 1 en el lazo', 'Subir T', 'Un cero en z = 0'], 0, 'Tipo 1: error cero ante escalón.'],
 't6-tipos': ['Sistema de tipo 1. ¿Error ante rampa?', ['1/Kᵥ (finito)', 'Cero', 'Infinito'], 0, 'Tipo 1: rampa con error 1/Kᵥ.'],
 't7-tustin': ['Con Tustin, un controlador estable en s queda…', ['Estable en z', 'Inestable en z', 'Depende de T'], 0, 'Lleva el semiplano izquierdo dentro del círculo.'],
 't7-emulacion': ['¿Qué método puede volver inestable un diseño estable?', ['Euler hacia adelante', 'Euler hacia atrás', 'Tustin'], 0, 'Con T grande saca polos fuera del círculo.'],
 't7-lugar': ['Si aumentas el periodo T, la K crítica…', ['Baja', 'Sube', 'No cambia'], 0, 'Muestrear despacio resta estabilidad.'],
 't7-reglas': ['G(z) tiene 2 polos y 1 cero. Por causalidad, H(z) con denominador de grado 2 puede tener un numerador de grado…', ['0 o 1', 'exactamente 2', 'cualquiera'], 0, 'μ(H) ≥ μ(G) = 1 → grado(N) ≤ 1.'],
 't7-deadbeat': ['Deadbeat con d = 1: H(z) =', ['z^{−1}', '1', 'z/(z − 1)'], 0, 'La salida copia la referencia con una muestra de retraso.'],
 't7-receta': ['Cumples el error y Jury dice estable. ¿Qué falta comprobar?', ['El amortiguamiento (dónde están los polos)', 'Nada', 'El aliasing'], 0, 'Polos casi en el borde ⇒ oscila mucho.']
};

/* preguntas con números nuevos cada vez: devuelven [pregunta, opciones, correcta, explicación] */
function f(v, d) { return (+v.toFixed(d === undefined ? 2 : d)).toString().replace('.', ',').replace('-', '−'); }
function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function dist(ok, xs) { var o = [ok]; xs.forEach(function (x) { if (o.indexOf(x) < 0 && o.length < 3) o.push(x); }); return o; }
var GEN = {
 'b-geom-finita': function () { var r = ri(2, 3), N = ri(4, 6), S = (Math.pow(r, N) - 1) / (r - 1), t = []; for (var k = 0; k < N; k++) t.push(Math.pow(r, k));
   return ['¿Cuánto vale ' + t.join(' + ') + '?', dist(String(S), [String(S + Math.pow(r, N - 1)), String(Math.pow(r, N)), String(S - 1)]), 0, 'r = ' + r + ', N = ' + N + ': (' + r + '^' + N + ' − 1)/(' + r + ' − 1) = ' + S + '.']; },
 'b-geom-infinita': function () { var r = pick([.2, .25, .5, .6, .75, .8, .9, -.5]), v = 1 / (1 - r);
   return ['¿Cuánto vale Σ (' + f(r) + ')ⁿ desde n = 0 hasta ∞?', dist(f(v, 3), [f(1 / (1 + Math.abs(r)) + (r < 0 ? .5 : 0), 3), f(r / (1 - r) + (r < 0 ? 1 : 0), 3), 'No converge']), 0, '|' + f(r) + '| < 1 ⇒ 1/(1 − (' + f(r) + ')) = ' + f(v, 3) + '.']; },
 'b-complejos': function () { var p = pick([[.3, .4], [.6, .8], [.5, .5], [.8, .6], [.9, .4], [.6, .6]]), m = Math.hypot(p[0], p[1]);
   var e = m < .999 ? 'estable' : m > 1.001 ? 'inestable' : 'límite';
   return ['Polo en z = ' + f(p[0]) + ' ± ' + f(p[1]) + 'j. ¿Su módulo y qué significa?', dist(f(m, 3) + ': ' + e, [f(p[0] + p[1], 3) + ': ' + (p[0] + p[1] < 1 ? 'estable' : 'inestable'), f(p[0] * p[1] + .1, 3) + ': estable']), 0, '√(' + f(p[0] * p[0], 4) + ' + ' + f(p[1] * p[1], 4) + ') = ' + f(m, 3) + '.']; },
 'b-fracciones': function () { var a = ri(2, 4), b = ri(-2, 1); var A = 1 / (a - b), zb = b === 0 ? 'z' : b < 0 ? '(z + ' + (-b) + ')' : '(z − ' + b + ')';
   return ['1/((z − ' + a + ')·' + zb + ') = A/(z − ' + a + ') + B/' + zb + '. ¿A?', dist(f(A, 3), [f(-A, 3), f(1 / a, 3), String(a - b)]), 0, 'Tapa (z − ' + a + ') y pon z = ' + a + ': 1/(' + a + (b < 0 ? ' + ' + (-b) : ' − ' + b) + ') = ' + f(A, 3) + '.']; },
 't1-diferencias': function () { var a = pick([.2, .5, .6, .75, .8, .9]), g = 1 / (1 - a);
   return ['y[n] = ' + f(a) + '·y[n−1] + x[n] con escalón unidad. ¿A qué valor tiende y?', dist(f(g, 3), [f(a, 3), f(1 / (1 + a), 3), f(g + 1, 3)]), 0, 'Ganancia estática 1/(1 − ' + f(a) + ') = ' + f(g, 3) + '.']; },
 't2-convolucion': function () { var a = ri(2, 7), b = ri(2, 7);
   return ['x tiene ' + a + ' muestras y h tiene ' + b + '. ¿Cuántas tiene x ∗ h?', dist(String(a + b - 1), [String(a + b), String(a * b), String(Math.max(a, b))]), 0, a + ' + ' + b + ' − 1 = ' + (a + b - 1) + '.']; },
 't3-espectro': function () { var B = pick([20, 50, 100, 150, 400, 1000]);
   return ['Señal de banda ' + B + ' Hz. ¿Mínima fs para no tener aliasing?', dist('Más de ' + 2 * B + ' Hz', ['Más de ' + B + ' Hz', 'Más de ' + B / 2 + ' Hz', 'Más de ' + 4 * B + ' Hz']), 0, 'Shannon: fs > 2·' + B + ' = ' + 2 * B + ' Hz.']; },
 't3-aliasing': function () { var fs = pick([10, 20, 50, 100]), fr = ri(Math.ceil(fs / 2) + 1, fs + fs / 2 - 1), al = Math.abs(fr - Math.round(fr / fs) * fs);
   return ['Una señal de ' + fr + ' Hz muestreada a ' + fs + ' Hz parece de…', dist(al + ' Hz', [fr + ' Hz', (fr + fs) + ' Hz', (fs / 2) + ' Hz']), 0, '|' + fr + ' − k·' + fs + '| con el k que la deja entre 0 y ' + fs / 2 + ': ' + al + ' Hz.']; },
 't4-z': function () { var a = pick([.2, .4, .5, .8, .9, -.5, 2]);
   return ['¿Cuál es la Z de (' + f(a) + ')ⁿ·1[n]?', dist('z/(z − ' + f(a) + ')', ['1/(z − ' + f(a) + ')', 'z/(z + ' + f(a) + ')', '(z − ' + f(a) + ')/z']), 0, 'aⁿ → z/(z − a), ROC |z| > ' + f(Math.abs(a)) + '.']; },
 't4-final': function () { var p = pick([.2, .5, .6, .75, .8]), v = 1 / (1 - p);
   return ['X(z) = z/((z − 1)(z − ' + f(p) + ')). ¿Cuánto vale x[∞]?', dist(f(v, 3), ['1', f(p, 3), f(1 / p, 3)]), 0, '(1 − z^{−1})X = 1/(z − ' + f(p) + ') → en z = 1: 1/' + f(1 - p) + ' = ' + f(v, 3) + '.']; },
 't5-mapa': function () { var s = pick([-1, -2, -3, -5, -10]), T = pick([.05, .1, .2, .5]), z = Math.exp(s * T);
   return ['Un polo en s = ' + f(s) + ' con T = ' + f(T) + ' cae en z =', dist('e^{' + f(s * T) + '} ≈ ' + f(z, 3), [f(s * T, 3), f(1 + s * T + 1.2, 3), f(Math.exp(-s * T), 3)]), 0, 'z = e^{sT} = e^{' + f(s * T) + '} ≈ ' + f(z, 3) + '.']; },
 't5-zoh': function () { var a = pick([1, 2, 4, 5]), T = pick([.1, .2, .5, 1]), p = Math.exp(-a * T);
   return ['Con ZOH, ' + a + '/(s + ' + a + ') y T = ' + f(T) + '. ¿G(z)?', dist(f(1 - p, 3) + '/(z − ' + f(p, 3) + ')', [f(p, 3) + '/(z − ' + f(1 - p, 3) + ')', '1/(z − ' + f(p, 3) + ')', f(1 - p, 3) + '/(z − ' + f(a * T, 3) + ')']), 0, 'p = e^{−' + a + '·' + f(T) + '} = ' + f(p, 3) + ' y G = (1 − p)/(z − p).']; },
 't6-filtro': function () { var an = ri(1, 4), a0 = ri(1, 6), mx = ri(2, 9);
   var ok = a0 / an >= 1 ? 'Inestable seguro' : 'Candidato: hay que seguir';
   return ['P(z) = ' + (an === 1 ? '' : an) + 'z^{' + mx + '} + … + ' + a0 + '. Según el filtro |a₀/aₙ|…', dist(ok, ['Estable seguro', a0 / an >= 1 ? 'Candidato: hay que seguir' : 'Inestable seguro']), 0, '|a₀/aₙ| = ' + a0 + '/' + an + ' = ' + f(a0 / an, 3) + (a0 / an >= 1 ? ' ≥ 1.' : ' < 1: solo candidato.')]; },
 't6-jury': function () { var a1 = pick([-1.5, -1.2, -0.8, -0.5, 0.3, 0.6, 1.1, 1.8]), a0 = pick([.2, .4, .5, .7, .9, -.3, -.6]);
   var c1 = Math.abs(a0) < 1, P1 = 1 + a1 + a0, Pm = 1 - a1 + a0, ok = c1 && P1 > 0 && Pm > 0;
   return ['z² ' + (a1 < 0 ? '− ' : '+ ') + f(Math.abs(a1)) + 'z ' + (a0 < 0 ? '− ' : '+ ') + f(Math.abs(a0)) + '. ¿Es estable?', ['Sí', 'No'], ok ? 0 : 1, '|a₀| = ' + f(Math.abs(a0)) + (c1 ? ' < 1 ✓' : ' ✗') + ', P(1) = ' + f(P1) + (P1 > 0 ? ' ✓' : ' ✗') + ', P(−1) = ' + f(Pm) + (Pm > 0 ? ' ✓' : ' ✗') + '.']; }
};
var L = [
 ['l-base', 'Base', 'Las matemáticas que necesitas', 'tema-1-2.html', ['b-geom-finita', 'b-geom-infinita', 'b-geom-usos', 'b-triangular', 'b-complejos', 'b-fracciones']],
 ['l-t1', 'T1–2', 'Señales y sistemas discretos', 'tema-1-2.html', ['t1-cuantizar', 't1-periodica', 't1-parimpar', 't2-propiedades', 't1-autofuncion']],
 ['l-t2', 'T1–2', 'Sistemas LTI: ecuación, convolución y BIBO', 'tema-1-2.html', ['t1-diferencias', 'b-geom-infinita', 't2-convolucion', 't2-bibo']],
 ['l-t3', 'T3', 'Muestreo, Shannon y reconstrucción', 'tema-3.html', ['t3-fourier', 't3-espectro', 't3-aliasing', 't3-reconstruir', 't3-practico']],
 ['l-t4a', 'T4', 'La transformada Z y su ROC', 'tema-4.html', ['t4-z', 'b-geom-usos', 't4-directa', 'b-triangular', 't4-roc']],
 ['l-t4b', 'T4', 'Z inversa y ecuaciones en diferencias', 'tema-4.html', ['t4-inversa', 't4-division', 't4-final', 't4-condiciones']],
 ['l-t5a', 'T5', 'De continuo a discreto: FT pulso', 'tema-5.html', ['t5-muestreadores', 't5-existe', 't5-zoh', 't5-residuos', 't5-mapa']],
 ['l-t5b', 'T5', 'Lazo cerrado, PID y entre muestras', 'tema-5.html', ['t5-lazo', 't5-pid', 't5-zmod']],
 ['l-t6a', 'T6', 'Estabilidad: filtro, Jury, Schur‑Cohn y bilineal', 'tema-6.html', ['t6-filtro', 't6-jury', 't6-jury3', 't6-schur', 't6-bilineal']],
 ['l-t6b', 'T6', 'Rango de K, especificaciones y error', 'tema-6.html', ['t6-rangok', 't6-especificaciones', 't6-error', 't6-tipos']],
 ['l-t7', 'T7', 'Diseño de controladores digitales', 'tema-7.html', ['t7-tustin', 't7-emulacion', 't7-lugar', 't7-reglas', 't7-deadbeat', 't7-receta']],
 ['l-ex', 'Examen', 'Exámenes reales resueltos', 'examenes.html', ['ex-ep1-p1', 'ex-ep1-p2', 'ex-ep1-p3', 'ex-2526-p1', 'ex-2526-p2', 'ex-2526-p3', 'ex-2526-p4']]
];
var map = {}; (window.REELS || []).forEach(function (r) { map[r.id] = r; });
function copia(s) { var o = {}; for (var k in s) o[k] = s[k]; return o; }
window.LECCIONES = L.map(function (l) {
  var sc = [], stops = [], fin = [], partes = l[4].filter(function (id) { return map[id]; });
  sc.push({ t: 'title', kick: 'LECCIÓN · ' + l[1], text: l[2], sub: partes.length + ' partes · ' + partes.length + ' preguntas', d: 5,
    say: 'Lección: ' + l[2] + '. Son ' + partes.length + ' partes cortas, y al final de cada una te haré una pregunta para comprobar que lo has pillado. Vamos allá.' });
  partes.forEach(function (id, k) {
    var r = map[id], body = r.scenes.filter(function (s) { return s.t !== 'end'; }).map(copia), e = r.scenes.filter(function (s) { return s.t === 'end'; })[0];
    if (body[0] && body[0].t === 'title') { body[0].kick = 'PARTE ' + (k + 1) + ' · ' + r.title; }
    else body.unshift({ t: 'title', kick: 'PARTE ' + (k + 1), text: r.title, d: 3, say: 'Parte ' + (k + 1) + ': ' + r.title.replace(/[¿?]/g, '') + '.' });
    sc = sc.concat(body);
    if (e && e.items) fin.push(e.items[0]);
    var q = Q[id], g = GEN[id]; if (g) { var q0 = g(); stops.push({ after: sc.length - 1, q: q0[0], o: q0[1], a: q0[2], why: q0[3], gen: (function (g) { return function () { var x = g(); return { q: x[0], o: x[1], a: x[2], why: x[3] }; }; })(g) }); } else if (q) stops.push({ after: sc.length - 1, q: q[0], o: q[1], a: q[2], why: q[3] });
  });
  sc.push({ t: 'end', items: fin.slice(0, 5), d: 8, say: 'Repasemos lo más importante de la lección. ' + fin.slice(0, 5).join('. ') + '. Si has fallado alguna pregunta, vuelve a esa parte o mira el tema completo.' });
  return { id: l[0], tema: l[1], title: l[2], link: l[3], scenes: sc, stops: stops, poster: 2 };
});
})();

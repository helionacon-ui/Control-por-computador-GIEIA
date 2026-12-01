/* Guion hablado de los reels de Control por Computador: lo que explica la voz en cada escena
   (no lee la pantalla: cuenta qué está pasando y por qué). Se aplica sobre window.REELS. */
(function () {
var G = {
't1-cuantizar': [
 'Un ordenador no puede guardar una señal continua: solo guarda números. Para pasar de una señal real a números hacen falta dos cosas, y las vamos a ver una detrás de otra.',
 'La primera es muestrear. Cada T segundos miramos cuánto vale la señal y apuntamos ese valor. Esos puntos rosas son lo único que llega al ordenador; lo que pasa entre ellos, se pierde.',
 'La segunda es cuantizar. El conversor no tiene infinitos decimales: con b bits solo tiene dos elevado a b niveles, así que redondea cada muestra al nivel más cercano. La separación entre niveles es delta, y el error que cometes nunca pasa de medio escalón.',
 'Fíjate en lo que gana cada bit: cada bit más parte el escalón por la mitad. Con tres bits el escalón es enorme; con doce ya es menos de un milivoltio. Por eso se dice que cada bit suma unos seis decibelios de calidad.',
 'Resumiendo: muestrear decide cuándo miras, cuantizar decide con qué precisión, y el error máximo es medio escalón.'],
't1-periodica': [
 'Una pregunta trampa típica: en continuo, un coseno siempre se repite. En discreto, no siempre. Vamos a ver de qué depende.',
 'La clave es comparar la frecuencia con dos pi. Si omega entre dos pi se puede escribir como una fracción de enteros, la secuencia vuelve a empezar; el periodo es el denominador de esa fracción simplificada.',
 'Mira este ejemplo: coseno de pi por n entre cuatro. Omega entre dos pi da un octavo, así que cada ocho muestras se repite exactamente lo mismo. Cuenta las barras y lo verás.',
 'Ahora practica con estos. Si dentro del coseno aparece pi, suele salir periódica. Pero coseno de n, a secas, da uno entre dos pi, que no es una fracción de enteros: nunca se repite.',
 'Quédate con esto: periódica solo si omega entre dos pi es racional, y el periodo es el denominador.'],
't2-propiedades': [
 'Te van a dar un sistema y te preguntarán si es lineal, invariante, causal y estable. Hay un truco rápido para cada propiedad.',
 'Lineal se rompe si ves algo al cuadrado, un valor absoluto o una constante sumada. Invariante se rompe si la n multiplica fuera de la x. Causal se rompe si usas una muestra futura, x de n más uno. Y estable, en un sistema lineal e invariante, es que la suma de los valores absolutos de h sea finita.',
 'Vamos a aplicarlo. n por x de n no es invariante, porque la n está fuera. x de n más uno usa el futuro: no es causal. x al cuadrado no es lineal. Y el último es el bueno: su respuesta al impulso es cero coma cinco elevado a n, que suma dos, así que es estable.',
 'En resumen: busca el detalle que rompe cada propiedad. Y si es lineal e invariante, todo lo decide su respuesta al impulso.'],
't2-convolucion': [
 'La salida de un sistema lineal e invariante siempre se calcula igual: con la convolución entre la entrada y la respuesta al impulso. Vamos a ver la receta.',
 'Primero das la vuelta a h. Luego la desplazas n posiciones. Después multiplicas, muestra a muestra, lo que coincide con x. Y sumas todo: ese número es la salida en el instante n. Repites para cada n.',
 'Con números: x es uno, dos, tres y h es uno, menos uno, dos. Si haces la receta para cada posición sale uno, uno, tres, uno, seis. Fíjate en que la salida tiene tres más tres menos uno, cinco muestras.',
 'Y cuando las dos señales son exponenciales, la suma es una serie geométrica y sale una fórmula cerrada. Es la pregunta de examen más típica de este tema.',
 'Voltear, desplazar, multiplicar y sumar. La longitud es la suma menos uno. Y con exponenciales, serie geométrica.'],
't2-bibo': [
 'Estable, en sentido BIBO, quiere decir que si la entrada no se dispara, la salida tampoco. Para un sistema lineal basta mirar la respuesta al impulso: si la suma de sus valores absolutos es finita, es estable.',
 'Mira los ejemplos. Cero coma ocho elevado a n suma cinco: estable. El escalón suma infinito: no. Uno coma dos elevado a n crece: no. Y ojo con uno entre n más uno: tiende a cero, pero su suma es infinita. Esa es la trampa.',
 'Lo que tienes que recordar: suma de módulos finita, estable. Que h tienda a cero no es suficiente.'],
't3-fourier': [
 'Una idea que lo cambia todo: cualquier señal periódica se puede construir sumando senos. Cada seno es un armónico, y los coeficientes dicen cuánto pesa cada uno.',
 'Mira cómo se forma una onda cuadrada. Con un solo armónico es un seno. Al sumar más armónicos impares se va enderezando. Pero junto a los saltos siempre queda un pequeño pico, del nueve por ciento: es el fenómeno de Gibbs, y no desaparece nunca.',
 'Hay una señal especial: el tren de impulsos, que es justo lo que usamos para muestrear. Todos sus coeficientes valen uno entre T, así que en frecuencia vuelve a ser un tren de impulsos. Eso explica lo que veremos en el siguiente vídeo.',
 'Periódica significa suma de armónicos. Los saltos necesitan infinitos armónicos. Y el tren de impulsos tiene todos sus coeficientes iguales.'],
't3-espectro': [
 'Muestrear es multiplicar la señal por un tren de impulsos. En frecuencia, ese producto hace algo muy concreto: copia el espectro de la señal una y otra vez, cada omega s.',
 'Ahora vamos a bajar poco a poco la frecuencia de muestreo. Las copias se acercan. Mientras no se toquen, un filtro paso bajo puede quedarse con la central y recuperar la señal. En cuanto se solapan, las copias se mezclan y ya no hay forma de separarlas.',
 'Ese límite es el teorema de Shannon: la frecuencia de muestreo tiene que ser mayor que el doble del ancho de banda. Si tu señal llega a cien hercios, muestrea por encima de doscientos.',
 'Muestrear copia el espectro, hay que muestrear a más del doble, y si no, aparece el aliasing.'],
't3-aliasing': [
 'Esto es el aliasing en directo. Tenemos un coseno de ocho hercios y lo muestreamos a diez. Fíjate en los puntos rosas: son exactamente los mismos que tendría un coseno de solo dos hercios, el morado. Con esas muestras no puedes distinguirlos.',
 'La frecuencia que ves es la distancia de la real al múltiplo de la frecuencia de muestreo más cercano. Todo lo que pasa de la mitad de fs se pliega hacia abajo.',
 'Practica: ocho con diez da dos. Setenta con cien da treinta. Diez con diez da cero, parece una constante. Y cuatro con diez está por debajo de la mitad, así que se ve bien.',
 'Por eso, antes del conversor, siempre se pone un filtro antialiasing que elimina lo que pasa de fs entre dos.'],
't3-reconstruir': [
 'Para volver de las muestras a una señal continua hay dos caminos. El ideal es un filtro paso bajo, que suma funciones seno cardinal. El real, el que usan los conversores, es el retenedor de orden cero.',
 'El retenedor mantiene cada muestra hasta que llega la siguiente, y así dibuja una escalera. Si te fijas, la escalera va, de media, medio periodo por detrás de la señal: se comporta casi como un retardo de T medios.',
 'En Laplace el retenedor es uno menos e elevado a menos s T, todo entre s. Su retraso resta fase, y por eso conviene muestrear rápido. Esta fórmula vuelve a salir en el tema cinco.',
 'Ideal, paso bajo. Real, escalera. Y la escalera retrasa medio periodo.'],
't4-z': [
 'La transformada Z es para las secuencias lo mismo que Laplace para las señales continuas. Cada muestra se multiplica por z elevado a menos n y se suman todas.',
 'Con cuatro transformadas resuelves casi todo: el impulso da uno, el escalón da z entre z menos uno, a elevado a n da z entre z menos a, y la rampa da z entre z menos uno al cuadrado.',
 'Y la propiedad más útil: retrasar una muestra es multiplicar por z a la menos uno. Gracias a eso, una ecuación en diferencias se convierte en una ecuación algebraica.',
 'Definición, cuatro transformadas de tabla y z a la menos uno como retardo. Con eso tienes el tema.'],
't4-roc': [
 'La misma expresión, z entre z menos a, puede venir de dos señales distintas. Lo que las distingue es dónde converge la serie. Si la señal es causal, converge fuera del polo.',
 'Si la señal va hacia la izquierda, hacia el pasado, converge dentro del polo. Misma fórmula, otra región, otra señal.',
 'Y si mezclas las dos, la región es un anillo entre los dos polos. Aquí contiene el círculo unidad, así que la señal es estable, pero como no es todo el exterior, no es causal.',
 'Causal, región fuera. Estable, la región contiene el círculo unidad. Y nunca des una X de z sin su región.'],
't4-inversa': [
 'Vamos a hacer una Z inversa de examen. El truco que ahorra problemas es dividir primero X de z entre z, porque así cada fracción queda con la forma de la tabla.',
 'Descomponemos en fracciones simples, obtenemos dos más dos, multiplicamos otra vez por z y cada término lo reconocemos en la tabla: un escalón y una exponencial. La secuencia es dos menos dos por cero coma cinco elevado a n.',
 'Mira cómo crece: cero, uno, uno y medio, uno setenta y cinco… y se va acercando a dos. Ese dos lo vamos a comprobar con el teorema del valor final.',
 'Divide entre z, fracciones simples, y vuelve a la tabla.'],
't4-final': [
 'A veces solo te interesa a qué valor llega la secuencia al final. Para eso está el teorema del valor final: multiplicas por uno menos z a la menos uno y haces el límite cuando z tiende a uno. Solo vale si el resultado tiene los polos dentro del círculo.',
 'Con el ejemplo anterior, el factor z menos uno se simplifica y queda uno entre z menos cero coma cinco. En z igual a uno vale dos. Justo lo que veíamos en la gráfica.',
 'Valor final, límite en z igual a uno. Comprueba antes la estabilidad. Y lo vas a usar para el error en régimen permanente.'],
't5-muestreadores': [
 'Cuando hay muestreadores en un diagrama de bloques, todo depende de dónde estén. A la izquierda, entre los dos bloques no hay muestreador: se multiplican en s y se pasa a z de una vez. A la derecha sí lo hay: cada bloque se pasa a z por separado y luego se multiplican.',
 'Y esto da resultados distintos. Con los mismos bloques, una opción da cero coma cuatro seis cinco z y la otra dos z al cuadrado. Mismos polos, distinto numerador. Es el error que más puntos cuesta en este tema.',
 'Mira dónde están los interruptores: lo que queda entre dos de ellos, se transforma junto.'],
't5-zoh': [
 'Cuando una planta va detrás de un retenedor, siempre se discretiza igual: divides la planta entre s, haces la transformada Z y multiplicas por uno menos z a la menos uno. Retenedor y planta forman un solo bloque.',
 'Con la planta más típica, a entre s más a: separas en fracciones, vas a la tabla, multiplicas por el factor y simplificas. Te queda uno menos p entre z menos p, con p igual a e elevado a menos a T. Apréndetela, sale muchísimo.',
 'El otro caso clásico es uno entre s por s más uno, con T igual a uno. Ese resultado lo vas a ver en todos los problemas de rango de K.',
 'Planta entre s, transformada Z, y multiplicar por uno menos z a la menos uno.'],
't5-lazo': [
 'Este es el lazo de examen: el error se muestrea, el controlador digital calcula, el retenedor lo convierte y la planta responde. La salida vuelve y se resta.',
 'No hace falta memorizar fórmulas. Escribes una ecuación por cada señal con asterisco: el error es la referencia menos la salida, el control es el controlador por el error, y la salida es la planta por el control. Sustituyes y despejas.',
 'Y sale lo de siempre: camino directo entre uno más el lazo. El denominador, uno más Gc por G, es el que decide si el sistema es estable.',
 'Tres ecuaciones, sustituir y despejar. Y el polinomio característico es uno más Gc por G.'],
't5-residuos': [
 'Hay un atajo para pasar de X de s a X de z sin sumar series: la integral de Jury. En la práctica se reduce a sumar un residuo por cada polo de X de s.',
 'Con un ejemplo: uno entre s por s más dos. En el polo cero, quitas la s y sustituyes: sale un medio por z entre z menos uno. En el polo menos dos, igual. Sumas, y en dos líneas tienes el resultado.',
 'Un residuo por polo. Si el polo es doble, derivas una vez. Y compruébalo siempre con la tabla.'],
't5-mapa': [
 'Cada polo del plano s cae en el plano z según z igual a e elevado a s T. La parte real del polo decide el módulo, y la parte imaginaria decide el ángulo.',
 'Mira qué pasa al mover sigma desde menos dos hacia la derecha. El polo en z se va acercando al círculo. Justo cuando sigma vale cero toca el borde, y en cuanto se hace positiva, sale fuera: el sistema se vuelve inestable.',
 'Semiplano izquierdo, dentro del círculo. Eje imaginario, sobre el círculo. Semiplano derecho, fuera.'],
't6-filtro': [
 'Antes de hacer ninguna cuenta de estabilidad, mira el primer y el último coeficiente del polinomio. Su cociente es el producto de los módulos de todos los polos.',
 'Si sale uno o más, al menos un polo está fuera: inestable seguro, y has terminado. Si sale menos de uno, solo es candidato. Fíjate en el último: da cero coma cuatro, pero tiene una raíz en dos. El filtro no basta para decir que es estable.',
 'Mayor o igual que uno, inestable. Menor que uno, sigue con Jury o con Schur‑Cohn.'],
't6-jury': [
 'Para un polinomio de grado dos hay tres comprobaciones, y tienen que cumplirse las tres: el término independiente en módulo menor que uno, el polinomio en z igual a uno positivo, y en z igual a menos uno también positivo.',
 'Primer ejemplo: cero coma cinco es menor que uno, en uno sale cero coma tres, y en menos uno sale dos coma siete. Las tres se cumplen: estable.',
 'Segundo ejemplo: las dos primeras van bien, pero en menos uno sale menos cero coma dos. Falla la tercera, así que hay una raíz por debajo de menos uno: inestable.',
 'Tres condiciones, todas a la vez. Y si el coeficiente principal no es uno, divide antes.'],
't6-schur': [
 'Para grado tres o más se usa Schur‑Cohn. La idea es bajar el grado del polinomio paso a paso sin cambiar la respuesta. Escribes los coeficientes al revés, calculas k, multiplicas y restas.',
 'Con este polinomio, k vale cero coma cuatro. Multiplicas la fila al revés por k, restas a la original, y el último coeficiente sale cero: lo quitas, y ya tienes un grado menos.',
 'Queda un polinomio de grado uno. Su cociente da uno coma cincuenta y siete, mayor que uno: inestable. El filtro decía candidato, y Schur‑Cohn lo descubre.',
 'Al revés, por k, restar, y repetir hasta grado uno.'],
't6-rangok': [
 'El problema que más cae: para qué valores de K es estable el lazo. Primero se saca el polinomio característico con K dentro.',
 'Luego aplicas Jury, y cada condición te da una desigualdad en K. Te tienes que quedar con todas a la vez, y la más restrictiva manda: K entre cero y dos coma treinta y nueve.',
 'Mira los polos mientras K sube. Empiezan dentro, se juntan, se hacen complejos y, justo en dos coma treinta y nueve, tocan el círculo. A partir de ahí el lazo es inestable.',
 'Polinomio con K, Jury, y la intersección de las tres desigualdades.'],
't6-error': [
 'Dónde está el polo te dice cómo responde el sistema. Cuanto más cerca del borde, más tarda en asentarse. Cuanto más ángulo, más rápido oscila.',
 'Y para el error final ante un escalón, calculas la constante de posición con el valor final. Si el lazo tiene un integrador, un polo en z igual a uno, el error es cero.',
 'El polo dice el transitorio, el valor final da el error, y un integrador lo elimina.'],
't7-tustin': [
 'La forma más cómoda de diseñar un controlador digital es diseñarlo en continuo y luego pasarlo a z. Con Tustin solo hay que sustituir s por dos entre T por z menos uno entre z más uno.',
 'Lo bueno: un diseño estable sigue siendo estable, y no hay aliasing. Lo malo: deforma las frecuencias altas, lo que se llama warping.',
 'Si te importa una frecuencia concreta, por ejemplo la de cruce, se corrige con prewarping, para que esa frecuencia quede exacta.',
 'Tustin conserva la estabilidad. Y el warping se corrige con prewarping.'],
't7-lugar': [
 'El lugar de las raíces en z se dibuja con las mismas reglas que en continuo. Empieza en los polos de lazo abierto y acaba en los ceros. Lo único que cambia es la frontera: ahora es el círculo unidad.',
 'Aquí lo ves con la planta clásica. Los polos salen de uno y de cero coma tres seis ocho, se encuentran, se separan como par complejo y cruzan el círculo en K igual a dos coma treinta y nueve.',
 'Y un detalle importante: si muestreas más despacio, la K crítica baja. En continuo este lazo sería estable para cualquier K; el muestreo le quita margen.',
 'Mismas reglas, frontera en el círculo, y muestrear lento resta estabilidad.'],
't7-deadbeat': [
 'En la síntesis directa se hace al revés: primero eliges cómo quieres que responda el lazo cerrado, y luego despejas el controlador que lo consigue. Eso es el método de Ragazzini.',
 'El caso extremo es el deadbeat: quieres llegar al valor deseado en el menor número de muestras posible. Para la planta de primer orden sale un controlador que tiene un integrador; sin él no habría error cero.',
 'Y la respuesta lo confirma: en la primera muestra ya está en uno y se queda ahí. El precio es que la señal de control puede ser enorme.',
 'Eliges el lazo cerrado, despejas el controlador, y el deadbeat siempre necesita integrador.']
};
(window.REELS || []).forEach(function (r) { var g = G[r.id]; if (!g) return; r.scenes.forEach(function (s, i) { if (g[i]) s.say = g[i]; }); });
})();

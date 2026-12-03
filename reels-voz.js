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
't7-reglas': [
 'Ragazzini funciona al revés que los demás métodos: primero decides cómo quieres el lazo cerrado, H, con los polos que piden las especificaciones, y después despejas el controlador. Uno entre G, por H entre uno menos H.',
 'Pero H tiene que cumplir tres reglas. La primera, causalidad: el grado relativo de H, polos menos ceros, tiene que ser al menos el de la planta; si no, el controlador necesitaría conocer el futuro. La segunda, estabilidad: todo lo que la planta tenga fuera del disco unidad no se puede cancelar; sus ceros pasan a ser ceros de H y sus polos, ceros de uno menos H. La tercera, error nulo ante escalón: H de uno igual a uno.',
 'Con esta planta, el grado relativo es uno, así que el numerador de H puede ser una constante o de primer grado. El polo en z igual a uno está en el borde del disco, así que uno menos H tiene que tener ese cero, y eso coincide con la regla tres: el numerador en uno vale lo mismo que el denominador, cero coma cinco ocho dos ocho. Si además conservas el cero de la planta, que está casi en menos uno, el controlador sale de primer orden y la señal de control no oscila.',
 'Estos son los polos deseados: dentro del disco, con módulo cero coma seis, que corresponden a zeta cero coma cinco y omega n diez con T cero coma uno.',
 'Causalidad con el grado relativo, no cancelar nada de fuera del disco, y H de uno igual a uno.'],
't7-deadbeat': [
 'En la síntesis directa se hace al revés: primero eliges cómo quieres que responda el lazo cerrado, y luego despejas el controlador que lo consigue. Eso es el método de Ragazzini.',
 'El caso extremo es el deadbeat: quieres llegar al valor deseado en el menor número de muestras posible. Para la planta de primer orden sale un controlador que tiene un integrador; sin él no habría error cero.',
 'Y la respuesta lo confirma: en la primera muestra ya está en uno y se queda ahí. El precio es que la señal de control puede ser enorme.',
 'Eliges el lazo cerrado, despejas el controlador, y el deadbeat siempre necesita integrador.'],
't1-diferencias': [
 'Un controlador digital no es más que una ecuación en diferencias que el microprocesador repite una vez por periodo. Vamos a ver cómo se programa esta, la más sencilla.',
 'En cada periodo hace siempre lo mismo: lee la entrada del conversor, calcula la salida con el valor anterior, la saca por el D A, y se guarda la salida para la próxima vez. Esa variable guardada es la memoria del sistema; en la transformada Z es el z a la menos uno.',
 'Hagámoslo a mano con un escalón. Al principio no hay nada guardado, así que sale uno. Luego la mitad de uno más uno, uno coma cinco. Luego uno coma setenta y cinco. En cada paso recorre la mitad de lo que le falta.',
 'En la gráfica se ve que se acerca a dos sin llegar a pasarse. Ese dos es la ganancia estática: uno entre uno menos cero coma cinco.',
 'Resumiendo: leer, calcular, escribir y guardar. La variable guardada es el retardo, y el valor final sale de la ganancia estática.'],
't1-autofuncion': [
 'Esta es la idea que explica por qué usamos la transformada Z. Si a un sistema lineal e invariante le metes una exponencial, a la salida sale la misma exponencial, solo que multiplicada por un número. Ese número es H de z.',
 'Con un ejemplo se ve claro. Este sistema tiene H de z igual a z entre z menos cero coma cinco. Si la entrada es dos elevado a n, basta con evaluar H en dos: dos entre uno coma cinco, cuatro tercios. La salida es cuatro tercios por dos elevado a n, sin hacer ninguna convolución.',
 'Y si tomas z en el círculo unidad, la exponencial se convierte en un coseno. Sale un coseno de la misma frecuencia, con la amplitud multiplicada por el módulo de H y desplazado por su fase. Eso es la respuesta en frecuencia.',
 'Quédate con esto: la exponencial atraviesa el sistema sin deformarse, solo hay que evaluar H en el número adecuado.'],
't1-parimpar': [
 'Cualquier secuencia se puede escribir como la suma de una parte par y otra impar. La par es la media entre la señal y su reflejo; la impar, la semidiferencia. Lo primero siempre es dibujar x de menos n, que es la señal vista en un espejo.',
 'Mira el ejemplo. La señal original solo tiene valores a la derecha. La parte par reparte la mitad a cada lado, simétrica. La impar pone la mitad a la derecha y la mitad cambiada de signo a la izquierda. Si sumas las dos en cualquier punto, recuperas la original.',
 'Para no equivocarte, haz tres comprobaciones rápidas: la impar en cero siempre vale cero, la par en cero vale lo mismo que la señal, y la suma de las dos tiene que darte la señal de partida.',
 'Media para la par, semidiferencia para la impar, y la impar siempre se anula en el origen.'],
't3-practico': [
 'Shannon te dice el mínimo para no perder información, pero en control nadie muestrea justo al doble. Lo normal es muestrear entre diez y treinta veces más rápido que el ancho de banda del lazo cerrado.',
 'La razón es el retenedor. Como mantiene cada muestra hasta la siguiente, se comporta como un retraso de media muestra. Ese retraso quita fase, y la fase que quitas es margen de estabilidad que pierdes.',
 'Fíjate en los números. Con un periodo pequeño apenas pierdes unos grados. Pero si el periodo es de un segundo, a esa frecuencia el retenedor se come casi sesenta grados, y un lazo que en continuo iba bien puede volverse inestable.',
 'Shannon es el mínimo; en control, muestrea de diez a treinta veces más rápido, porque el retenedor resta fase.'],
't4-directa': [
 'Vamos a calcular una transformada Z sin mirar la tabla, solo con la definición. Verás que todo se reduce a una serie geométrica.',
 'Escribes la suma de la definición. Como los dos factores están elevados a n, los juntas en un solo paréntesis elevado a n. Eso es una serie geométrica, que suma uno entre uno menos la razón, siempre que la razón tenga módulo menor que uno. Y esa condición es justo la región de convergencia: módulo de z mayor que cero coma cinco.',
 'Esta es la única fórmula que necesitas. Si la suma empieza en uno en vez de en cero, el numerador es la propia razón. La vas a usar aquí, en estabilidad y en convolución.',
 'Junta todo en una potencia, suma la geométrica y no olvides que la condición de convergencia es la región de convergencia.'],
't4-division': [
 'A veces el examen no pide la fórmula cerrada de la secuencia, solo las primeras muestras. Entonces lo más rápido es dividir.',
 'En lugar de hacer la división larga con el polinomio, que es fácil de liar, pasa todo a z a la menos uno y escríbelo como una ecuación en diferencias. Cada muestra sale de las dos anteriores. Empiezas en cero, luego uno, luego uno coma cinco, luego uno coma setenta y cinco.',
 'Y estas muestras son exactamente las mismas que obtuvimos por fracciones simples: dos menos dos por cero coma cinco elevado a n. Dos caminos, mismo resultado; así puedes comprobar tus cuentas.',
 'Pasa a z a la menos uno, escríbelo como recurrencia, y saca las primeras muestras una a una.'],
't4-condiciones': [
 'Cuando el sistema no arranca en reposo, la Z unilateral se encarga de las condiciones iniciales. Al retrasar una muestra, además del z a la menos uno aparece el valor de y en menos uno.',
 'Hagámoslo. Transformas la ecuación arrastrando el y de menos uno, que vale cuatro. Agrupas Y a la izquierda y te quedan dos términos: uno viene de la condición inicial, y es la respuesta libre; el otro viene del escalón, y es la respuesta forzada. Cada uno se invierte por separado.',
 'La suma da dos más cero coma cinco elevado a n. Compruébalo siempre a mano: en n igual a cero, la mitad de cuatro más uno, tres. La parte libre se va apagando y queda el dos del escalón.',
 'El retardo arrastra la condición inicial, la respuesta se separa en libre más forzada, y la primera muestra la compruebas a mano.'],
't5-existe': [
 'Pregunta típica de test: ¿existe la función de transferencia pulso? Todo depende de si hay un muestreador justo en la entrada.',
 'Si la entrada llega en continuo a la planta, al pasar a Z queda pegada a G y ya no la puedes separar. Puedes calcular la salida para una entrada concreta, pero no un cociente Y entre R que valga para cualquier entrada.',
 'Así que mira la entrada: con muestreador hay función de transferencia; sin él, solo salida.'],
't5-pid': [
 'El PID digital es el de siempre, pero cada término se discretiza. La parte integral se convierte en una suma de los errores, y la derivativa en la diferencia entre el error actual y el anterior, dividida por T.',
 'Pasado a Z, la suma acumulada es z entre z menos uno, que pone un polo en z igual a uno. Ese integrador es lo que anula el error ante un escalón. La diferencia es z menos uno entre z.',
 'Para programarlo se usa la forma incremental: en vez de calcular la salida entera, calculas cuánto cambia. Solo necesitas los tres últimos errores y no guardas ninguna suma, así que si el actuador se satura, la integral no se dispara.',
 'La integral es una suma, la derivada una resta, el integrador es un polo en uno, y en el micro se programa la forma incremental.'],
't5-zmod': [
 'Cuidado con lo que no se ve. Aquí las muestras suben tranquilamente hacia uno, todo parece perfecto. Pero la salida real oscila entre muestra y muestra. Como la oscilación dura justo un periodo de muestreo, las muestras caen siempre en el mismo punto y no la detectan.',
 'Para ver lo que pasa entre muestras está la Z modificada. Desplazas el instante en que miras una fracción m del periodo y vuelves a transformar. Variando m de cero a uno, reconstruyes la salida completa.',
 'Las tablas son parecidas a las normales. Los polos son los mismos; lo que cambia es el numerador, que ahora depende de m.',
 'Las muestras pueden esconder oscilaciones, la Z modificada mira entre ellas, y los polos no cambian.'],
't6-jury3': [
 'Jury de grado tres. Las tres primeras condiciones son como en grado dos: P de uno positivo, menos P de menos uno positivo, y el término independiente más pequeño que el principal. La cuarta sale de la primera fila reducida de la tabla.',
 'Con este polinomio todo pasa. P de uno es positivo, menos P de menos uno también, a cero es diminuto, y en la fila b el primer elemento gana al último. Es estable, y lo confirman las raíces: cero coma cinco, cero coma cuatro y cero coma tres.',
 'Un consejo para ir rápido: empieza por P de uno y P de menos uno, que son las más fáciles. Si alguna falla, ya está, es inestable y no hace falta seguir con la tabla.',
 'P de uno, P de menos uno con su signo, el término independiente, y luego la fila b.'],
't6-bilineal': [
 'Otra forma de comprobar estabilidad es cambiar de variable para llevar el círculo unidad al semiplano izquierdo. Así puedes usar Routh, que ya conoces de continuo.',
 'Sustituyes z por uno más w entre uno menos w y multiplicas todo por uno menos w al cuadrado para quitar denominadores. Agrupando sale dos coma siete w cuadrado más w más cero coma tres. En grado dos, si todos los coeficientes son positivos, es estable. Y fíjate en la curiosidad: los extremos son P de menos uno y P de uno.',
 'Cambia la variable, quita denominadores y aplica Routh.'],
't6-especificaciones': [
 'Muchos problemas dan las especificaciones en continuo, con zeta y omega n, y piden los polos en z. El camino es siempre el mismo: primero calculas el polo en s, y luego aplicas z igual a e elevado a s T. La parte real te da el módulo, la imaginaria el ángulo.',
 'Aquí están dibujados. Quedan cerca del uno y con poco ángulo, lo que significa una respuesta tranquila y poco oscilante, como corresponde a zeta cero coma cinco.',
 'Y se pueden leer al revés. El módulo dice lo rápido que decae; el ángulo, lo rápido que oscila. Dividiendo dos pi entre el ángulo sabes cuántas muestras hay por ciclo: si salen menos de unas ocho, el periodo de muestreo es demasiado grande.',
 'De la especificación al polo en s, y de ahí a z con la exponencial. Módulo para la rapidez, ángulo para la oscilación.'],
't6-tipos': [
 'El error en régimen depende del tipo del sistema, que es el número de polos en z igual a uno, es decir, de integradores. Con ninguno, el escalón deja error y la rampa se va a infinito. Con uno, el escalón queda a cero y la rampa deja un error constante. Con dos, ambos a cero.',
 'Para la rampa se usa la constante de velocidad. Es parecida a la de continuo, pero con un uno menos z a la menos uno delante y dividida por T. El error ante una rampa unitaria es uno entre esa constante.',
 'Con nuestro ejemplo clásico, el uno menos z a la menos uno se come el polo en uno, y en z igual a uno lo que queda vale K. El error es uno entre K. Parece que basta con subir K, pero acuérdate de que por encima de dos coma treinta y nueve el lazo se vuelve inestable.',
 'Tipo es el número de integradores, la constante de velocidad lleva el uno menos z a la menos uno y la T, y el error de rampa es su inversa.'],
't7-emulacion': [
 'Si tienes un controlador diseñado en continuo, hay tres formas típicas de pasarlo a digital. Las tres sustituyen s por una aproximación de la derivada.',
 'Mira cómo queda un filtro de primer orden con cada una. Con periodo pequeño se parecen mucho, y el polo de Tustin es el que más se acerca al exacto, e elevado a menos T.',
 'Lo que preguntan: Euler hacia adelante puede convertir un sistema estable en inestable si el periodo es grande. Euler hacia atrás nunca lo hace, aunque deforma la respuesta. Tustin conserva la estabilidad en los dos sentidos. Y un truco para comprobar tus cuentas: en z igual a uno tienes que obtener la misma ganancia que en s igual a cero.',
 'Adelante tiene riesgo, atrás es siempre estable, y Tustin es la más usada.'],
't7-receta': [
 'Así se resuelve un diseño completo en el examen: pasas la planta con su retenedor a z, eliges la ganancia para cumplir el error, compruebas estabilidad, y al final miras dónde han quedado los polos. Este último paso es el que más se olvida.',
 'Supongamos que piden un error ante rampa de como mucho cero coma cinco. La constante de velocidad es K, así que K tiene que ser dos. Jury dice que es estable hasta dos coma treinta y nueve, así que dos vale. Parece que hemos terminado.',
 'Pero mira los polos: tienen módulo cero coma noventa y cinco, casi en el borde del círculo. El sistema es estable, sí, pero oscila muchísimo. Para cumplir el error y además estar bien amortiguado hace falta un compensador.',
 'Error para elegir K, Jury para la estabilidad, y los polos para ver si la respuesta es aceptable.'],
'b-geom-finita': [
 'Esta suma aparece en casi todos los temas: en estabilidad, en la transformada Z y en la convolución. Se llama geométrica porque cada término es el anterior multiplicado por el mismo número r, la razón.',
 'El truco para sumarla es muy bonito. Escribes S, y debajo escribes r por S, que es la misma suma desplazada un puesto. Si restas una de otra, todos los términos del medio se cancelan por parejas. Solo sobreviven el uno del principio y el r elevado a N del final. Despejando S, sale uno menos r elevado a N, entre uno menos r.',
 'Esta es la fórmula general. Una forma de recordarla: el primer término, menos el que vendría justo después del último, todo dividido entre uno menos la razón. Y el caso especial: si r vale uno, todos los términos son unos y la suma es simplemente N.',
 'Compruébalo siempre con un ejemplo pequeño. Con r cero coma cinco y cuatro términos, a mano sale uno coma ochocientos setenta y cinco. Con la fórmula: uno menos cero coma cinco a la cuarta, entre cero coma cinco. Lo mismo.',
 'Resta S menos r S, se cancela el centro, y despejas. Y si la razón es uno, la suma es N.'],
'b-geom-infinita': [
 'Ahora sumamos infinitos términos. Partimos de la fórmula finita y miramos qué pasa cuando N crece. Lo único que cambia con N es r elevado a N, así que todo depende de ese término.',
 'Mira las sumas parciales con r igual a cero coma cinco: uno, uno coma cinco, uno coma setenta y cinco… Cada vez recorres la mitad de lo que falta para llegar a dos. Te acercas tanto como quieras, pero nunca lo pasas. El límite es dos.',
 'Aquí está la desigualdad clave. Si el módulo de r es menor que uno, r elevado a N se va a cero y la suma vale uno entre uno menos r. Si el módulo de r es uno o mayor, r elevado a N no se apaga y la suma no converge. Esta desigualdad, módulo de r menor que uno, es exactamente la que da la región de convergencia de la Z y la estabilidad BIBO.',
 'Practica con estos. Razón cero coma cinco, suma dos. Razón negativa, menos cero coma cinco, también converge, porque lo que importa es el módulo: uno entre uno coma cinco. Cero coma nueve da diez: muy cerca de uno, la suma se hace grande. Y con r igual a uno o a menos uno no converge: o crece sin fin o va saltando.',
 'Si la suma no empieza en cero sino en k, sacas factor común r elevado a k, y lo que queda dentro es la suma de siempre. Así que es r elevado a k entre uno menos r.',
 'Uno entre uno menos r, solo si el módulo de r es menor que uno, y si empieza en k, multiplicas por r elevado a k.'],
'b-geom-usos': [
 'Vamos a ver los tres sitios donde te la vas a encontrar. Primero, la estabilidad. Para saber si h igual a a elevado a n es estable, sumas los módulos. Eso es una geométrica de razón módulo de a. Converge si el módulo de a es menor que uno, y entonces el sistema es estable.',
 'Segundo, la transformada Z. Cuando escribes la definición, a elevado a n por z a la menos n se junta en un solo paréntesis elevado a n. Es una geométrica de razón a entre z. La condición de convergencia, módulo de a entre z menor que uno, despejada, es módulo de z mayor que módulo de a: esa es la región de convergencia.',
 'Tercero, la convolución de dos exponenciales. Al sacar factor común b elevado a n, lo que queda dentro es una geométrica finita de razón a entre b, con n más uno términos. Aplicas la fórmula finita, simplificas, y sale la expresión que viene en el formulario.',
 'En estabilidad la razón es el módulo de a; en la Z es a entre z y su condición es la ROC; y en la convolución se usa la finita.'],
'b-triangular': [
 'La desigualdad triangular dice que el módulo de una suma nunca es mayor que la suma de los módulos. El nombre viene de los triángulos: un lado nunca puede medir más que los otros dos juntos. Solo hay igualdad cuando los dos números apuntan en la misma dirección.',
 'Con muchos términos se aplica una y otra vez: el módulo de la suma es menor o igual que la suma de los módulos. La intuición es que, cuando sumas, los términos se pueden cancelar entre sí, y eso solo hace la suma más pequeña. Ojo, al revés no se cumple.',
 'Así se demuestra el criterio BIBO. Escribes la salida como la convolución y le tomas el módulo. Por la desigualdad triangular, es menor o igual que la suma de módulos. Como la entrada está acotada por M, cada módulo de x es como mucho M, y lo sacas fuera. Queda M por la suma de los módulos de h. Si esa suma es finita, la salida está acotada. Ya está demostrado.',
 'Y otra consecuencia muy útil. Si acotas la transformada Z igual, la cota solo depende del módulo de z, no de su ángulo. Así que si la serie converge en un punto, converge en todo el círculo de ese radio. Por eso las regiones de convergencia siempre son círculos o anillos.',
 'El módulo de una suma es como mucho la suma de módulos; con ella se demuestra BIBO y se explica la forma de la ROC.'],
'b-complejos': [
 'En este temario los polos son números complejos, y casi siempre te interesan en forma de módulo y ángulo. El módulo es la distancia al origen, la raíz de a al cuadrado más b al cuadrado. El ángulo, el arco tangente de b entre a. En el plano z, el módulo dice si el polo es estable y el ángulo cuánto oscila.',
 'Estas reglas se usan todo el tiempo. e elevado a j theta tiene módulo uno, siempre está sobre el círculo. Al multiplicar complejos, los módulos se multiplican y los ángulos se suman. Al dividir, los módulos se dividen.',
 'Un ejemplo de examen: cero coma seis más menos cero coma ocho j. El módulo es la raíz de cero coma treinta y seis más cero coma sesenta y cuatro, que es uno. Está justo en el círculo: ni crece ni decae, oscila para siempre. Es el límite de estabilidad.',
 'Y esto explica el filtro rápido de estabilidad. El término independiente entre el principal es el producto de todas las raíces. En módulo, es el producto de sus módulos. Si todos fueran menores que uno, el producto también lo sería. Así que si te sale uno o más, seguro que hay algún polo fuera.',
 'Módulo y ángulo; multiplicar es multiplicar módulos; y el módulo menor que uno es estabilidad.'],
'b-fracciones': [
 'Las fracciones simples sirven para partir una función complicada en sumandos que tienen un solo polo cada uno, porque esos ya sabes invertirlos con la tabla.',
 'El método más rápido es el de tapar. Para calcular A, tapas el factor z menos uno en el denominador y sustituyes z igual a uno en lo que queda: uno entre uno menos cero coma cinco, dos. Para B, tapas z menos cero coma cinco y pones z igual a cero coma cinco: sale menos dos. Puedes comprobar que, sumando, vuelves al original.',
 'Hay casos especiales. Con un polo doble aparecen dos sumandos: el del cuadrado se tapa igual, y el otro se saca derivando o dando un valor a z. Con polos complejos, salen conjugados, así que calculas uno y el otro es su conjugado. Y si el numerador tiene grado mayor o igual que el denominador, primero divides.',
 'Tapar y sustituir, comprobar sumando, y en la Z, dividir entre z antes de empezar.'],
'ex-ep1-p1': [
 'Este es el problema uno del primer parcial de este curso. Te piden demostrar que una suma de exponenciales complejas vale N o vale cero. Asusta, pero en cuanto ves que cada término es el anterior multiplicado por lo mismo, es una suma geométrica.',
 'Llamas r a la razón. Si N divide a k, r es uno, cada término vale uno, y la suma es N. Si no lo divide, hay que justificar que r no es uno, y eso sale del lema de Euclides porque M y N no tienen divisores comunes. Este paso es el que puntúa. Con r distinto de uno ya puedes usar la fórmula, y como r a la N es uno, el numerador se anula: la suma es cero.',
 'La interpretación es muy visual: son N flechas de longitud uno repartidas por igual alrededor del círculo. Puestas una detrás de otra forman un polígono cerrado y vuelves al punto de partida, así que suman cero. Si N divide a k, todas apuntan igual y se suman.',
 'Reconoce la geométrica, justifica que la razón no es uno, y piensa en el polígono cerrado.'],
'ex-ep1-p2': [
 'Problema dos del parcial. Un filtro de respuesta finita con coeficientes a elevado a m, al que le entra una exponencial compleja. Te piden demostrar que sale la misma exponencial multiplicada por un número lambda.',
 'Escribes la convolución y sacas factor común la exponencial de n. Lo que queda dentro no depende de n: es lambda, y es otra vez una geométrica, de razón a por e elevado a menos j omega cero. La sumas con la fórmula finita. Para que la salida sea cero, lambda tiene que ser cero; tomando módulos eso obliga a que a valga más o menos uno.',
 'Con a igual a uno y cuatro coeficientes, la salida se borra en pi medios, en pi y en menos pi medios. Son exactamente los vectores del problema uno sumando cero.',
 'Factor común la exponencial, lambda es una geométrica, y solo se anula si a vale más o menos uno.'],
'ex-ep1-p3': [
 'Problema tres: una exponencial de sesenta hercios muestreada a cincuenta. Lo primero siempre es sustituir t por n por T sub s, y sale una pulsación discreta de dos coma cuatro pi.',
 'Como sumar dos pi no cambia nada en discreto, le restas dos pi y queda cero coma cuatro pi: esa es la pulsación principal. La frecuencia alias es sesenta menos cincuenta, diez hercios. La señal da una vuelta y un quinto entre muestra y muestra, pero solo vemos el quinto de vuelta, así que parece girar despacio y en el mismo sentido.',
 'Multiplica por T sub s, reduce entre menos pi y pi, y el signo te dice hacia dónde gira.'],
'ex-2526-p1': [
 'Del examen del curso pasado. Al muestrear un coseno tienes que distinguir dos cosas: la señal de datos muestreados, que sigue siendo continua, un tren de impulsos, y la secuencia, que es solo la lista de números. La secuencia es otro coseno con pulsación omega mayúscula igual a omega por T sub s.',
 'Para que sea periódica, avanzar N muestras tiene que sumar un múltiplo de dos pi. Eso es lo mismo que decir que f entre f s es un número racional. Por eso coseno de cinco n nunca se repite. Y como frecuencias separadas f s dan la misma secuencia, solo obtienes secuencias distintas entre cero y f s medios.',
 'Omega mayúscula es omega por T, periódica si f entre f s es racional, y rango útil hasta f s medios.'],
'ex-2526-p2': [
 'Te dan los polos y un cero, y preguntan por la región de convergencia. El cero no importa para nada. Lo que importa son los módulos de los polos: cero coma cinco, dos y tres. Esas tres circunferencias son las únicas fronteras posibles.',
 'Para que sea estable, la región tiene que contener el círculo unidad. Solo hay un anillo que lo cumple: entre un medio y dos.',
 'En total hay cuatro anillos posibles, y cada uno es un sistema distinto. Ninguno es causal y estable a la vez, porque para ser causal la región tiene que estar fuera del polo más grande, y ahí no está el círculo unidad.',
 'Ordena los polos por módulo, busca el anillo que contiene el círculo unidad, y cuenta los anillos.'],
'ex-2526-p3': [
 'Un diagrama con dos ramas y dos muestreadores. El método es siempre el mismo: escribes la salida continua en función de las señales con asterisco. La clave es ver que G tres va detrás de G uno y de H sin ningún muestreador en medio, así que se discretizan juntos.',
 'Muestreas la ecuación, sustituyes el error por R menos C, y despejas. Luego discretizas cada bloque con su retenedor, con la fórmula de siempre. Con T igual a dos, e a la menos dos es cero coma ciento treinta y cinco, y operando llegas a la función de transferencia final.',
 'Y un consejo: aunque no te lo pidan, mira los polos. Uno está en menos seis coma cuarenta y dos, fuera del círculo: el sistema es inestable. Decirlo suele sumar.',
 'Ecuación en s, muestrear agrupando lo que no tiene muestreador en medio, despejar y comentar la estabilidad.'],
'ex-2526-p4': [
 'Diseño por Ragazzini. La planta tiene un cero en menos uno coma cinco, fuera del círculo. Eso es lo primero que miras, porque ese cero no se puede cancelar con el controlador: tiene que aparecer también en el lazo cerrado.',
 'Así que propones H con ese cero, los polos que te piden, y una K desconocida. La K sale de exigir error nulo: H en uno igual a uno, y da cero coma doce. Calculas uno menos H, que sale con un factor z menos uno, el integrador, y aplicas la fórmula del controlador.',
 'Cero inestable de la planta va a H, H de uno igual a uno, y despejas el controlador.']
};
(window.REELS || []).forEach(function (r) { var g = G[r.id]; if (!g) return; r.scenes.forEach(function (s, i) { if (g[i]) s.say = g[i]; }); });

/* «Inténtalo tú» (pausa antes del paso indicado) y escenas interactivas */
var X = {
 'b-geom-finita': { 1: { try: 2, tryq: 'Tienes S y r·S escritas una encima de otra. ¿Qué queda si las restas?' } },
 'b-geom-usos': { 0: { try: 2, tryq: '¿Para qué valores de a converge esa geométrica?' }, 1: { try: 2, tryq: 'La razón es a/z. ¿Qué condición sobre |z| sale de |r| < 1?' }, 2: { try: 2, tryq: 'Aplica la fórmula de la suma finita con r = a/b y n + 1 términos.' } },
 'b-complejos': { 2: { try: 1, tryq: 'Calcula el módulo de 0,6 + 0,8j. ¿Dentro, fuera o sobre el círculo?' } },
 'b-fracciones': { 1: { try: 1, tryq: 'Tapa (z − 1) y sustituye z = 1. ¿Cuánto vale A?' } },
 't1-autofuncion': { 1: { try: 2, tryq: 'Evalúa H(z) en z = 2. ¿Qué número sale?' } },
 't4-inversa': { 1: { try: 1, tryq: 'Haz las fracciones simples de X/z con el truco de tapar.' } },
 't4-final': { 1: { try: 1, tryq: 'Multiplica X(z) por (z − 1)/z, simplifica y sustituye z = 1.' } },
 't4-directa': { 1: { try: 1, tryq: 'Junta 0,5ⁿ y z^{−n} en un solo paréntesis. ¿Qué serie te queda?' } },
 't4-division': { 1: { try: 2, tryq: 'Con la recurrencia, calcula tú x[0], x[1], x[2] y x[3].' } },
 't4-condiciones': { 1: { try: 1, tryq: 'Agrupa los términos con Y a la izquierda. ¿Qué te queda?' } },
 't5-zoh': { 1: { try: 1, tryq: 'Pasa cada fracción a z con la tabla, con p = e^{−aT}.' } },
 't5-lazo': { 1: { try: 1, tryq: 'Escribe tú U* e Y* en función de E*.' } },
 't5-residuos': { 1: { try: 0, tryq: 'Calcula el residuo en s = 0 y en s = −2.' } },
 't6-bilineal': { 1: { try: 1, tryq: 'Sustituye z = (1 + w)/(1 − w) y multiplica por (1 − w)². ¿Qué polinomio en w sale?' } },
 't6-especificaciones': { 0: { try: 1, tryq: 'Con el polo −1 ± 1,73j y T = 0,2, calcula r = e^{σT} y θ = ωT.' } },
 't6-tipos': { 2: { try: 1, tryq: 'Simplifica (1 − z^{−1})·G(z) y sustituye z = 1.' } },
 't7-receta': { 1: { try: 1, tryq: 'Kᵥ = K. ¿Qué K necesitas para que 1/Kᵥ ≤ 0,5? ¿Es estable?' } },
 'ex-ep1-p1': { 1: { try: 1, tryq: '¿Qué pasa si N divide a k? ¿Cuánto vale r?' } },
 'ex-2526-p4': { 1: { try: 1, tryq: 'Impón H(1) = 1. ¿Cuánto vale K?' } },
 'ex-2526-p2': { 2: {} },
 't3-espectro': { 1: { interactive: 'Mueve la frecuencia de muestreo: ¿cuándo se solapan?' } },
 't5-mapa': { 1: { interactive: 'Mueve σ y mira el polo en z' } },
 't6-rangok': { 2: { interactive: 'Mueve K: ¿cuándo salen del círculo?' } },
 't7-lugar': { 1: { interactive: 'Mueve K y sigue los polos' } }
};
(window.REELS || []).forEach(function (r) { var x = X[r.id]; if (!x) return; for (var i in x) { var sc = r.scenes[+i]; if (!sc) continue; for (var k in x[i]) sc[k] = x[i][k]; } });
})();

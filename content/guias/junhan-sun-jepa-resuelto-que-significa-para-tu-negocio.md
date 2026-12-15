---
title: "Junhan Sun y JEPA: qué se sabe y qué cambiaría en la IA"
h1: "Junhan Sun dice que resolvió JEPA: qué hay de cierto y qué cambiaría para la IA y para tu negocio"
description: "Un doctorando chino afirma haber resuelto JEPA, la apuesta de Yann LeCun. Qué está probado, qué falta por ver y qué cambiaría para la IA y tu negocio."
date: "2026-12-15"
---

La noche del 13 de diciembre de 2026, un estudiante de doctorado de primer año escribió tres frases en X y puso a discutir a media industria de la inteligencia artificial. Se llama Junhan Sun, estudia en la Universidad de Zhejiang, en China, y su mensaje decía, traducido: «He resuelto por completo JEPA. Viene una nueva era, la era multimodal. Lo publicaré en código abierto».

JEPA es la arquitectura que Yann LeCun, uno de los investigadores más conocidos del campo, lleva años defendiendo como alternativa a los modelos de lenguaje. LeCun respondió con un emoji de ojos: 👀. Con eso bastó. El mensaje acumuló millones de visualizaciones, y en pocas horas ya circulaban pronósticos sobre la caída de NVIDIA, el fin de los centros de datos y el derrumbe de los precios de la IA.

Esta es la versión corta, por si tienes dos minutos. **La afirmación existe, el autor es real y tiene trabajos previos serios. Pero, al 15 de diciembre de 2026, los rastreadores independientes que consultamos no encuentran un paper, un código ni unos resultados que demuestren ese avance concreto.** Lo que hay es una promesa. Si se cumple, puede ser muy importante. Si no, será otra noticia viral que se apagó.

En esta guía explicamos qué es JEPA sin fórmulas, qué ha publicado Sun de verdad, qué tendría que pasar para creerle y qué consecuencias son razonables. Al final aterrizamos en lo que te toca a ti: qué decisiones de tu negocio y de tu web conviene tomar hoy, y cuáles no deberían depender de un tuit.

## Qué pasó exactamente, en orden

Conviene empezar por los hechos, porque la historia se deformó muy rápido.

- **28 de julio de 2026.** Sun publica como primer autor un trabajo llamado INTACT, sobre robots que actúan sin tener que probar mentalmente cientos de opciones.
- **16 de noviembre de 2026.** Publica SADL, un estudio sobre por qué los modelos JEPA a veces se estropean durante el entrenamiento y cómo evitarlo.
- **19 de noviembre.** Según el rastreador jepasolved.com, LeCun comenta ese trabajo con un «Nice» y un aplauso.
- **13 de diciembre, por la noche.** Sun escribe que ha resuelto JEPA por completo y que lo abrirá.
- **Unas seis horas después.** LeCun responde con 👀.
- **14 de diciembre.** LeCun contesta a otras personas en la conversación. El mismo rastreador recoge un «ya veremos los resultados» y una defensa de la investigación abierta, en la que todos se benefician de las ideas de los demás.
- **15 de diciembre.** No hay paper ni código oficial vinculados a la afirmación.

### ¿Cuántas visualizaciones tuvo?

Depende de a quién le preguntes y a qué hora miró. Un medio habló de unos 3.65 millones; un rastreador anotó alrededor de 5.9 millones el 14 de diciembre; otra publicación subió la cifra a 8.6 millones. Todas son cifras de terceros. «Millones» es correcto. El número exacto no aporta nada, porque las visualizaciones miden curiosidad, no verdad.

### ¿Hay fecha para el paper?

No hay una fecha oficial confirmada. Circula una captura de un chat en la que alguien, supuestamente Sun, dice que lo publicará la semana siguiente. La captura la difundieron otras personas y nadie la ha verificado de forma independiente. También se menciona un posible título. Trátalo como rumor.

### El código «no oficial» que ya circula

Apareció además un repositorio en GitHub que dice reconstruir el avance a partir de gráficos filtrados y del código anterior de Sun. Su propia descripción aclara que **no es la publicación del autor**. Que funcione o no, por tanto, no demuestra ni desmiente lo que Sun tiene entre manos.

Hay aquí un consejo práctico: no instales en tu computadora un programa solo porque el nombre esté de moda. Las noticias virales son un momento perfecto para colar archivos maliciosos. Si quieres repasar cómo se aprovechan los estafadores de estas olas, lo contamos en la [guía de protección contra el fraude con IA](/guias/proteccion-fraude-ia-pequenos-negocios-guia).

## Quién es Junhan Sun

Según su página personal, Sun cursa el primer año del doctorado en Ciencias de la Computación en la Universidad de Zhejiang, donde también hizo la carrera entre 2022 y 2026. Sus asesores son Guofeng Zhang, de la misma universidad, y Hao Zhao, de la Universidad de Tsinghua. Trabaja en modelos del mundo y en IA para robots.

Esto importa por dos razones opuestas.

La primera juega a su favor. No es una cuenta anónima que busca seguidores. Tiene artículos firmados, coautores, código público y un tema de investigación coherente con lo que afirma. Su trabajo reciente trata justo del problema que dice haber resuelto.

La segunda pide calma. Tener buenos trabajos anteriores hace más creíble a una persona, pero no prueba el trabajo siguiente. En ciencia no se aprueba por trayectoria. Se aprueba mostrando los datos y dejando que otros repitan el experimento.

También conviene evitar un error frecuente, que es fijarse en la palabra «estudiante». Que sea de primer año no hace más falsa la afirmación, ni más épica. Muchos avances en este campo los firman doctorandos. La pregunta correcta no es quién lo dice, sino qué enseña.

## Cómo aprenden hoy los modelos que usas

Para entender JEPA hay que entender primero la alternativa, que ya usas a diario si le pides textos o páginas web a una IA.

Los grandes modelos de lenguaje, como los que están detrás de ChatGPT, Claude o Gemini, parten de un ejercicio sencillo repetido una cantidad enorme de veces: leer un fragmento de texto y predecir el siguiente *token*. Un token es un trozo de palabra. Si el texto dice «abrimos de lunes a», el modelo aprende que lo más probable es que siga «viernes».

Aquí hay que matizar el mensaje viral. Es cierto que la base se entrena así, pero no es lo único que ocurre. Después vienen otras fases, en las que el modelo aprende a seguir instrucciones, a preferir unas respuestas sobre otras y a resolver problemas por pasos. Decir que «solo predicen la siguiente palabra» describe el primer piso del edificio, no el edificio completo.

Con todo, el ejercicio de base tiene dos consecuencias que LeCun critica desde hace años:

1. **Obliga a acertar los detalles.** El modelo debe decidir la palabra exacta, aunque haya diez formas igual de buenas de decir lo mismo.
2. **Aprende sobre todo del lenguaje.** El texto describe el mundo, pero no es el mundo. Nadie aprende a montar en bicicleta leyendo.

Con el texto, acertar los detalles todavía es manejable, porque el vocabulario es limitado. Con el video se complica mucho. Imagina una IA que deba predecir el siguiente fotograma de una calle con viento. Tendría que adivinar la posición de cada hoja de cada árbol. Casi todo ese esfuerzo se va en cosas imposibles de predecir y que, además, no importan para saber si viene un carro.

## Qué es JEPA, explicado con un vaso a punto de caer

JEPA son las siglas en inglés de *Joint-Embedding Predictive Architecture*. En español se suele traducir como arquitectura predictiva de representaciones conjuntas. LeCun la presentó en 2022 dentro de un ensayo largo titulado *A Path Towards Autonomous Machine Intelligence*.

La idea se entiende con un vaso al borde de una mesa. Si ves que alguien lo empuja, sabes lo que va a pasar: se cae y quizá se rompe. No calculas la forma de cada pedazo de vidrio ni el camino de cada gota. Predices **lo que importa**.

JEPA intenta que la máquina haga algo parecido. En lugar de predecir cada pixel o cada palabra, hace esto:

1. Toma una parte de la información, por ejemplo la primera mitad de un video, y la convierte en un resumen interno. A ese resumen se le llama *representación*.
2. Toma la otra parte, la segunda mitad, y la convierte también en un resumen.
3. Intenta predecir el segundo resumen a partir del primero.

El modelo trabaja en el terreno de los resúmenes, no en el de los detalles. Si el resumen está bien hecho, guardará «el vaso cae» y tirará «hay un reflejo raro en la esquina».

### Una comparación de oficina

Piensa en dos empleados a los que les pides que cuenten cómo terminará una reunión con un cliente.

El primero intenta escribir la transcripción completa de lo que se dirá, palabra por palabra. El segundo te dice: «Va a pedir un descuento, dudará con la fecha y firmará si le ofrecemos empezar antes del 15». El segundo no puede darte la transcripción, pero para decidir te sirve más.

Los modelos de lenguaje se parecen al primero, aunque en el camino han aprendido muchísimo sobre reuniones. JEPA quiere parecerse al segundo.

### Para qué sirve predecir resúmenes

Si una máquina puede anticipar en qué estado quedará el mundo después de cada acción, puede **planificar**. Un robot que quiere poner una taza en una repisa imagina varias acciones, predice el resultado de cada una y elige la que lo acerca al objetivo. A ese simulador interno se le llama *modelo del mundo*, y es la gran promesa de esta línea de investigación.

## El problema que había que resolver: el colapso

Si la idea es tan elegante, ¿por qué no ha reemplazado todavía a los modelos de lenguaje? Una de las razones principales tiene nombre: **colapso de la representación**.

Volvamos a los dos resúmenes. El modelo gana puntos cuando el segundo resumen coincide con el que predijo. Existe una trampa facilísima para ganar siempre: hacer que todos los resúmenes sean iguales. Si resume cualquier video como «nada», su predicción será perfecta. Y no habrá aprendido nada.

Es como un alumno que debe resumir cien libros y predecir cómo termina cada uno. Entrega cien veces la misma hoja en blanco y anuncia que todos acabarán en una hoja en blanco. Acierta el cien por cien, y reprueba.

Durante años, los investigadores evitaron el colapso con una colección de trucos de ingeniería: copias del modelo que se actualizan más despacio, señales que se cortan a propósito, muchos ajustes manuales. Funcionaban, aunque eran delicados y difíciles de explicar.

### Lo que ya se había avanzado antes de este anuncio

Este punto se pierde en casi todas las publicaciones virales. El colapso no estaba intacto esperando a un héroe. Hay varios equipos trabajando en él, incluido el de LeCun, y en los últimos dos años avanzaron bastante:

- **I-JEPA (2023).** Aplicó la idea a imágenes. Su resumen indica que se entrenó un modelo grande con 16 GPU en menos de 72 horas. Son, como máximo, unas 1,150 horas de GPU, una cantidad modesta para este campo.
- **V-JEPA 2 (2025).** La llevó al video. Se entrenó con más de un millón de horas de video de internet y, después, con menos de 62 horas de video de robots. Con eso logró mover brazos robóticos en dos laboratorios distintos, sin entrenar con datos de esos lugares.
- **LeJEPA (finales de 2025).** Propuso una forma más simple y con mejor base matemática de evitar el colapso.
- **LeWorldModel (marzo de 2026).** Un modelo del mundo de unos 15 millones de parámetros que, según sus autores, se entrena en una sola GPU en unas pocas horas y planifica hasta 48 veces más rápido que otros modelos del mundo apoyados en grandes modelos previos. Figura entre los pósteres de la conferencia NeurIPS 2026.
- **LeVJEPA (agosto de 2026).** Entrenamiento con video más barato. Sus autores reportan entre 5.6 y 20.8 veces menos cómputo que V-JEPA 2 con resultados similares o mejores a igual número de pasadas.

Mira el patrón. Casi todos estos trabajos hablan de **eficiencia**. La posibilidad de hacer más con menos no nació el 13 de diciembre. Ya estaba en marcha, con papers y código a la vista. En el lado opuesto, conviene recordar que las cifras anteriores son las que reportan los propios autores.

## Qué ha demostrado Sun hasta ahora

Separemos dos cosas que las redes mezclaron: lo que ya publicó y lo que anunció.

### INTACT: actuar sin probar cientos de opciones

Muchos modelos del mundo planifican a fuerza de ensayo mental. Imaginan cientos de movimientos, los puntúan y se quedan con el mejor. Eso tarda. INTACT intenta que el modelo pase directamente de la intención a la acción.

Según sus autores, logra alrededor de un 95.6% de éxito medio en cuatro tareas simuladas, sin esa búsqueda, y con una latencia de planificación muchísimo menor que el método clásico. En un robot real y sin ajuste adicional, la cifra reportada baja al 60%.

Ese salto entre el 95% y el 60% es informativo. Un buen resultado en simulación no se traslada solo al mundo físico. Que los autores publiquen el dato habla bien de ellos.

### SADL: evitar que el modelo se vacíe

El segundo trabajo ataca el colapso. Los autores describen una pieza común de estas redes que puede esconder el problema hasta que es tarde. Proponen una corrección que actúa solo cuando hace falta. En sus pruebas, con diez entrenamientos repetidos, la proporción de colapsos bajó del 50% al 0%.

Es un resultado interesante. También es acotado, porque los experimentos usan modelos pequeños y configuraciones concretas. El propio artículo advierte que sus conclusiones valen para lo que probó, no para cualquier modelo de la familia.

### Lo que falta

Entre «reducimos los colapsos en modelos pequeños» y «he resuelto JEPA por completo» hay una distancia enorme. Puede que Sun la haya recorrido en un mes. Puede que haya resuelto una parte importante y la haya anunciado con entusiasmo. Hoy nadie fuera de su círculo puede distinguirlo.

| Lo que se dice | Qué respaldo hay | Cómo tratarlo |
|---|---|---|
| Sun publicó la afirmación | Citada igual por varias fuentes | Hecho |
| Tiene trabajos previos sobre JEPA | Papers y código públicos | Hecho; resultados de los autores |
| LeCun reaccionó con 👀 | Recogido por varias fuentes | Hecho, sin valor de confirmación |
| JEPA está resuelto | Ningún paper ni código oficial | Sin demostrar |
| Se publicará en días | Captura sin verificar | Rumor |
| Caerá la demanda de GPU | Deducción de terceros | Especulación |

## ¿Qué significaría «resolver JEPA»?

Es la pregunta más útil de todas y casi nadie la hace. JEPA no es una ecuación con una solución, ni un récord que se bate. Es una familia de métodos, una forma de plantear el aprendizaje. Decir «lo resolví» se parece a decir «resolví los motores». ¿Cuál? ¿Para qué vehículo? ¿A qué costo?

Podría querer decir al menos cinco cosas distintas, ordenadas de menor a mayor alcance:

1. **Resolvió el colapso** en todos los casos probados. Sería una contribución técnica valiosa.
2. **Logró que el método escale**: al hacer el modelo más grande y darle más datos, mejora de forma predecible. Esto fue lo que convirtió a los modelos de lenguaje en lo que son.
3. **Unió varias modalidades**, como texto, imagen, sonido y acción, en un solo modelo que aprende de todas. Es lo que sugiere su frase sobre la «era multimodal».
4. **Iguala a los mejores modelos actuales** en tareas generales, incluido el lenguaje.
5. **Lo hace gastando mucho menos**, tanto al entrenar como al usarlo.

Las consecuencias que anuncian las publicaciones virales, con NVIDIA temblando y los precios por el suelo, requieren el punto 4 y el 5 a la vez. Los trabajos que conocemos se mueven alrededor del punto 1, con buenas señales del 5 en tareas concretas. No encontramos ningún JEPA publicado que iguale a un modelo de lenguaje puntero conversando, escribiendo o programando.

### La prueba de las ocho preguntas

Cuando salga el paper, si sale, no necesitarás ser ingeniero para orientarte. Busca la respuesta a estas preguntas en el resumen, o en la cobertura de un medio especializado:

1. ¿Define con claridad qué problema dice haber resuelto?
2. ¿Publica el código y las instrucciones para repetirlo?
3. ¿Publica los pesos, es decir, el modelo ya entrenado?
4. ¿Compara con los mejores métodos actuales, con el mismo presupuesto de cómputo?
5. ¿Repite cada experimento varias veces o enseña solo el mejor intento?
6. ¿Prueba modelos grandes, o solo pequeños?
7. ¿Cuenta dónde falla?
8. ¿Alguien ajeno al equipo obtuvo el mismo resultado?

La octava es la que más pesa. Con las siete primeras tienes un buen artículo. Con la octava empiezas a tener un hecho.

## El emoji de LeCun no es una firma

Un 👀 significa «estoy mirando». En redes puede expresar interés, intriga, ironía o simple cortesía. Convertirlo en «LeCun confirma el descubrimiento» es inventar.

Sus respuestas posteriores van en la misma línea: habrá que ver los resultados. Es la respuesta que daría cualquier científico prudente.

Hay otro detalle que ayuda a leer la situación. LeCun dejó Meta en noviembre de 2025 y es cofundador y presidente ejecutivo de Advanced Machine Intelligence Labs, conocida como AMI Labs, una empresa dedicada a los modelos del mundo. La compañía levantó 1,030 millones de dólares en su ronda inicial, con NVIDIA entre los inversionistas. Es decir, LeCun tiene motivos intelectuales y económicos para que esta línea prospere. Eso no lo descalifica. Sí recuerda que nadie en esta historia es un espectador neutral.

Y fíjate en la paradoja: NVIDIA, la empresa que supuestamente se hundiría con JEPA, invirtió en la compañía que apuesta por los modelos del mundo. Quienes venden chips no parecen ver en esta arquitectura solo una amenaza.

## Qué podría cambiar, sector por sector

Ahora sí, hagamos el ejercicio de imaginación. Supongamos que el avance es real, que escala y que se publica en abierto. ¿Qué pasaría con cada una de las predicciones que circulan? Todo lo que sigue es condicional.

### NVIDIA y los semiconductores

**La predicción viral:** si hacen falta menos recursos para crear IA, se venderán menos GPU.

**El argumento a favor:** una parte de los pedidos actuales se justifica con modelos cada vez más grandes. Si el tamaño deja de ser el camino, algunos planes se revisarían.

**El argumento en contra:** ya vivimos un ensayo general. El 27 de enero de 2025, la noticia de que la empresa china DeepSeek había creado un modelo competitivo con menos recursos borró unos 589,000 millones de dólares del valor de NVIDIA en un solo día, cerca de un 17%. Un año después, Bloomberg tituló que el repunte de NVIDIA mostraba que aquellos temores habían sido infundados.

La explicación que muchos dieron entonces se llama **paradoja de Jevons**. En el siglo XIX, el economista William Stanley Jevons observó que las máquinas de vapor más eficientes no redujeron el consumo de carbón, sino que lo aumentaron, porque usar vapor se volvió rentable en más lugares.

Un ejemplo con números inventados. Si atender una consulta con IA cuesta 10 centavos y un negocio hace 1,000 al mes, gasta $100. Si el costo baja a 1 centavo y el negocio la pone también en su web, su correo y sus cotizaciones, quizá haga 20,000 consultas. Gasta $200. El precio cayó un 90% y la factura se duplicó.

No es una ley inevitable. A veces la eficiencia sí reduce el gasto total. Pero obliga a desconfiar de la línea recta entre «más eficiente» y «menos ventas».

Nada de esto es un consejo de inversión. Si tienes dinero en acciones de tecnología, una publicación viral es un mal motivo para moverlo; habla con un profesional.

### OpenAI, Anthropic y los grandes laboratorios

**La predicción viral:** su ventaja y sus inversiones en infraestructura quedarían en duda.

Si una receta nueva y abierta igualara sus modelos con una fracción del gasto, la ventaja de tener más servidores se reduciría. Es un riesgo real para cualquier empresa que compite por tamaño.

Pero hay que recordar dos cosas. Una receta publicada también la pueden leer ellos, y tienen equipos, datos y máquinas para aplicarla a gran escala. Y sus productos no son solo un modelo. Son también aplicaciones, acuerdos con empresas, atención, seguridad y costumbre de uso. Cambiar la arquitectura de un motor no borra de golpe la red de talleres.

Lo más probable en un escenario favorable sería una mezcla. Los sistemas futuros podrían combinar un modelo de lenguaje, que conversa y razona con palabras, con un modelo del mundo, que anticipa consecuencias físicas.

### Los precios de la IA que pagas

**La predicción viral:** los costes de entrenamiento y de uso se desplomarían.

Conviene separar los dos. El **entrenamiento** se paga una vez por modelo. La **inferencia**, que es usar el modelo, se paga en cada respuesta. Un método que abarata el entrenamiento no abarata por sí solo cada consulta.

Los trabajos recientes de esta familia apuntan a mejoras en ambas cosas, pero en tareas de visión y robótica. No hay prueba publicada de que el ahorro se traslade a redactar un correo o a generar una página web. Aun sin JEPA, el sector lleva años buscando modelos más pequeños y más baratos. No necesitas este descubrimiento para esperar mejores opciones.

### Robótica e IA física

Aquí la predicción tiene más fundamento, porque es el terreno natural de JEPA. Un robot necesita justo lo que esta arquitectura promete: anticipar qué pasará si empuja, agarra o suelta. V-JEPA 2 ya lo mostró en tareas sencillas de tomar y colocar objetos, con muy pocas horas de datos de robots.

¿Qué significaría para un negocio pequeño? A corto plazo, poco. A varios años vista, máquinas que se adaptan mejor a espacios desordenados, como una cocina, una bodega o una obra. Entre el brazo de un laboratorio y un aparato confiable, seguro y asequible hay años de ingeniería, normas y pruebas.

### China y los laboratorios pequeños

**La predicción viral:** equipos pequeños podrían competir sin cantidades masivas de GPU.

La parte demostrable es interesante. Un doctorando con un grupo reducido puede publicar resultados que atraen la atención mundial, y modelos como LeWorldModel se entrenan con una sola GPU. En esta línea, la barrera de entrada para **investigar** es más baja que en los modelos de lenguaje gigantes.

Otra cosa es **competir en producto**. Para atender a millones de personas hacen falta servidores, aunque cada respuesta sea barata. Y conviene no leerlo todo como una carrera de banderas. Los propios trabajos de Sun se apoyan en ideas publicadas por equipos de otros países, incluido el de LeCun. Esa es la gracia de la investigación abierta.

### El fin de «cuanto más grande, mejor»

Durante años la receta dominante fue aumentar el modelo, los datos y el cómputo. Que existan caminos más eficientes no la cancela, porque los dos enfoques se suman. Si una arquitectura aprende mejor con pocos recursos, lo primero que alguien hará será darle muchos para ver hasta dónde llega.

De hecho, la gran incógnita de JEPA es esa: si crece bien. Hasta ahora, los modelos de lenguaje tienen a su favor un largo historial de mejoras al escalar.

### Los centros de datos

**La predicción viral:** la inversión en infraestructura colapsaría masivamente.

Es la más dramática y la que menos apoyo tiene. Los centros de datos se construyen con contratos a varios años y sirven para muchas cosas: entrenar, responder consultas, guardar archivos, alojar tiendas y mover video. Un cambio de arquitectura podría alterar qué chips se compran y cuándo. Para un colapso haría falta, además, que no apareciera ningún uso nuevo para la capacidad liberada. La experiencia de 2025 no invita a apostar por eso.

### Modelos que corren en tu teléfono

Esta es quizá la consecuencia más interesante para la gente común. Si los modelos capaces se vuelven pequeños, pueden funcionar en un teléfono, una cámara o la computadora del mostrador, sin enviar cada dato a un servidor.

Para un negocio eso tendría tres ventajas claras: más privacidad, menos dependencia de la conexión y un gasto más predecible. También tiene una contraparte. Si el modelo corre en tu equipo, las actualizaciones, la seguridad y las copias pasan a ser responsabilidad tuya.

Ya existen modelos de lenguaje pequeños que funcionan en equipos corrientes. JEPA podría ampliar lo que esos dispositivos entienden de imágenes, video y entorno. Todavía no hay un producto que puedas comprar por esta noticia.

## Tres escenarios para los próximos meses

Nadie sabe cuál se cumplirá. Tenerlos escritos ayuda a no cambiar de opinión con cada publicación.

| Escenario | Qué veríamos | Qué cambia para ti |
|---|---|---|
| Se confirma a lo grande | Paper, código, modelo grande y réplicas de otros equipos | Nada inmediato; nuevas herramientas con el tiempo |
| Avance real, alcance menor | Buen paper sobre una parte del problema | Casi nada; mejora de fondo para robots y video |
| No se sostiene | Retrasos, resultados que otros no repiten | Nada; una lección sobre noticias virales |

El segundo nos parece el más probable: un avance mediano y útil detrás de un anuncio grande. Es una opinión, no un dato, y con mucho gusto la cambiaríamos ante un buen paper.

### El recuerdo de LK-99

En julio de 2023, un equipo surcoreano anunció en dos artículos preliminares un material llamado LK-99, que supuestamente conducía la electricidad sin resistencia a temperatura ambiente. Habría sido una revolución. Las redes se llenaron de videos de piedritas que flotaban y de pronósticos sobre el fin de las centrales eléctricas.

En pocas semanas, laboratorios de varios países intentaron repetirlo. Unos obtuvieron un material que no era superconductor. Otros mostraron que la levitación tenía una explicación magnética mucho más corriente y que las impurezas explicaban parte de las mediciones. El entusiasmo se terminó en agosto.

No decimos que este caso sea igual. Hay una diferencia a favor de Sun: su campo permite verificar rápido, porque basta con publicar el código. Y una en contra: los autores de LK-99, al menos, habían enseñado sus artículos desde el primer día.

La moraleja es amable. El sistema funcionó. Personas de todo el mundo probaron la idea y en semanas se supo la respuesta. Por eso aquí la mejor postura es esperar un poco.

## Cómo leer la próxima noticia viral sobre IA

Habrá otra la semana que viene. Este filtro de cinco pasos te toma cinco minutos y sirve para casi todas.

**1. Busca el original.** No el resumen ni el hilo que lo comenta. ¿Qué dijo exactamente la persona? En este caso, tres frases. Todo lo demás lo añadieron otros.

**2. Separa el hecho de la consecuencia.** «Publicó un mensaje» es un hecho. «Los centros de datos colapsarán» es una deducción de alguien que no estaba en el laboratorio.

**3. Cuenta los condicionales.** El texto que más circuló usaba «podría» en casi cada línea. Es honesto, pero el lector recuerda la lista de consecuencias y olvida el «podría».

**4. Pregunta quién gana.** Puede ganar el autor, un inversionista, un medio o una cuenta que vive de las visitas. Tener un interés no vuelve falsa la noticia. Solo te dice dónde mirar con más cuidado.

**5. Anota una fecha para volver.** Ponte un recordatorio a 30 días. Si entonces hay paper, código y réplicas, léelo con calma. Si no hay nada, te ahorraste 30 días de ruido.

Aplicamos un filtro parecido a otro tema viral en la guía sobre [neuroplasticidad para emprendedores](/guias/neuroplasticidad-para-emprendedores). El tema cambia; la manera de leer es la misma.

### Un prompt para revisar noticias

Puedes pedirle ayuda a tu asistente de IA, siempre que tenga acceso a internet y que abras tú los enlaces. Copia esto:

```
Actúa como verificador de noticias de tecnología. Te pego una publicación viral.

1. Encuentra la fuente original y cítala textualmente, con enlace y fecha.
2. Haz una tabla con tres columnas: afirmación, evidencia pública, nivel de
   confianza (hecho, declaración del autor, rumor o especulación).
3. Dime si existe paper, código, datos o réplica independiente. Si no los
   encuentras, dilo claramente. No supongas que existen.
4. Separa lo que dijo el autor de lo que añadieron otras personas.
5. Termina con: qué tendría que pasar para cambiar de opinión.

No inventes enlaces. Si no puedes abrir una página, dímelo.

Publicación:
[PEGA AQUÍ EL TEXTO]
```

La última instrucción importa. Los asistentes pueden equivocarse con enlaces y citas, así que abre al menos dos fuentes antes de repetir algo. Si quieres mejorar cómo das instrucciones, en la guía para [escribir un prompt para crear una página web](/guias/como-escribir-un-prompt-para-crear-una-pagina-web) explicamos la estructura que usamos.

## Qué hacer en tu negocio mientras tanto

Llegamos a lo que de verdad puedes controlar. La arquitectura que haya detrás de la IA del futuro no depende de ti. Que tu negocio pueda aprovecharla, sí.

### No pospongas decisiones útiles

«Mejor espero a que salga lo nuevo» es una frase cara. Siempre hay algo nuevo en camino. Si tu negocio no tiene web, o la que tiene no trae llamadas, ese problema existe hoy y se resuelve con herramientas de hoy.

Haz cuentas con tu propio caso. Supón, con números inventados, que una web decente te trajera tres clientes al mes y que cada uno te dejara $150. Esperar seis meses a «la nueva era» costaría $2,700. Ninguna mejora futura de la IA te devuelve esos clientes.

Si vas a empezar, la guía para [crear la página web de tu negocio con IA](/guias/como-crear-pagina-web-negocio-con-ia) lleva el proceso completo, paso a paso.

### No te cases con una sola herramienta

Esta es la lección más práctica de toda la historia. Sea JEPA o sea otra cosa, los modelos cambiarán. Lo que construyes debe sobrevivir al cambio. Cuatro costumbres lo hacen posible:

- **Guarda tus prompts fuera de la herramienta.** Un documento con las instrucciones que te funcionan vale para el modelo de este año y para el siguiente.
- **Sé dueño de tu dominio.** Regístralo a tu nombre, con tu correo. Lo detallamos en la guía de [dominio, hosting y publicación](/guias/dominio-hosting-publicar-web-hecha-con-ia).
- **Descarga el código de tu web.** Si tu proveedor sube los precios o cierra, podrás mudarte.
- **Guarda tus datos en formatos comunes.** Una lista de clientes en una hoja de cálculo se lleva a cualquier sitio.

### Ordena la información que ninguna IA tiene

Un modelo futuro sabrá más del mundo. Seguirá sin saber cuánto cobras por una visita, qué zonas cubres o qué garantía das. Esa información es tuya y es la que convierte una herramienta genérica en algo útil.

Dedica una hora a escribir en un solo documento:

- servicios, con lo que incluyen y lo que no;
- zonas y horarios;
- las quince preguntas que más te hacen, con su respuesta;
- condiciones de pago, cancelación y garantía;
- fotos reales de tus trabajos, con permiso;
- casos en los que debe responder una persona.

Ese documento alimenta hoy los textos de tu web, tus respuestas de WhatsApp y un asistente automático. Mañana alimentará lo que venga. Si estás pensando en un asistente, la guía sobre el [chat con IA en la web del negocio](/guias/chat-con-ia-en-la-web-del-negocio) trae una hoja para preparar esa base y una lista de lo que nunca debería contestar solo.

### Mide antes de cambiar

Cuando aparezca la próxima herramienta «revolucionaria», compárala con una prueba sencilla en vez de con una demostración ajena:

1. Elige una tarea real, por ejemplo redactar la respuesta a una solicitud de cotización.
2. Hazla con tu herramienta actual y con la nueva, usando los mismos datos.
3. Anota el tiempo, los errores y cuánto tuviste que corregir.
4. Repite con cinco casos distintos.
5. Cambia solo si la diferencia se nota en tu bolsillo o en tu horario.

Cinco casos no son un estudio científico. Son mucho más que un video de treinta segundos.

### Desconfía de quien ya te lo quiera vender

En los próximos días aparecerán cursos, criptomonedas, aplicaciones y «accesos anticipados» con el nombre de JEPA. A fecha de hoy no hay un producto oficial de este supuesto avance. Si alguien te lo vende, te vende otra cosa.

Antes de pagar, haz tres preguntas: quién es la empresa, dónde está el código o la documentación, y cómo se devuelve el dinero. Si te apuran para decidir, ya tienes la respuesta.

## Un plan de 30 días para no perderte nada

**Semana 1. Orden.** Crea el documento con la información de tu negocio. Guarda en otro tus cinco mejores prompts. Comprueba que el dominio está a tu nombre.

**Semana 2. Arreglos.** Revisa en el teléfono que tu web se lea bien, que el botón de WhatsApp funcione y que el formulario llegue. Corrige una cosa al día.

**Semana 3. Una prueba.** Elige una tarea repetitiva y compárala con y sin IA, con los cinco casos de arriba. Quédate con lo que ahorre tiempo sin crear errores.

**Semana 4. Revisión de la noticia.** Busca si Sun publicó su trabajo. Pásale las ocho preguntas. Escribe en dos líneas si cambia algo para tu negocio. Casi seguro que la respuesta será «todavía no», y lo sabrás con fundamento.

### La hoja para el seguimiento

Copia esta lista y complétala cuando haya novedades:

- **Paper oficial:** sí / no. Enlace: ____
- **Código del propio autor:** sí / no. Enlace: ____
- **Modelo descargable:** sí / no
- **Qué problema dice resolver:** ____
- **Tamaño del modelo probado:** ____
- **Comparación con el mismo cómputo:** sí / no
- **Réplica de un equipo ajeno:** sí / no. ¿Quién? ____
- **Fallos que reconoce:** ____
- **¿Cambia algo en mi negocio este trimestre?** ____

## Preguntas frecuentes

### ¿Es verdad que un estudiante chino resolvió JEPA?

Es verdad que lo afirma. Al 15 de diciembre de 2026 no está demostrado, porque no encontramos un paper ni un código oficial que permitan comprobarlo.

### ¿Yann LeCun confirmó el descubrimiento?

No. Reaccionó con un emoji de ojos y después comentó, según los rastreadores del caso, que habrá que ver los resultados. Interés no es confirmación.

### ¿JEPA va a reemplazar a ChatGPT, Claude o Gemini?

No hay evidencia publicada de que un modelo JEPA iguale hoy a esos asistentes en conversación o escritura. Sus mejores resultados están en imágenes, video y robots. En el futuro ambas ideas podrían convivir dentro del mismo sistema.

### ¿En qué se diferencia JEPA de un modelo de lenguaje?

El modelo de lenguaje aprende, en su base, prediciendo el siguiente trozo de texto. JEPA aprende prediciendo un resumen interno de lo que falta, sin reconstruir cada detalle.

### ¿Qué es el colapso?

Es el fallo en el que el modelo da el mismo resumen para todo. La predicción parece perfecta y el aprendizaje es nulo. Evitarlo es uno de los grandes problemas de esta familia de métodos.

### ¿Bajarán los precios de la IA por esta noticia?

No por la noticia. Si el avance se confirma y sirve también para lenguaje, podría presionar los precios con el tiempo. Hoy no hay base para ponerle fecha ni porcentaje.

### ¿Debería vender mis acciones de NVIDIA?

No podemos darte consejo financiero. Lo que sí muestra el caso de DeepSeek es que una reacción de un día puede ser enorme y que un año después la lectura puede ser otra. Consulta con un profesional antes de decidir.

### ¿Puedo probar ya el modelo de Sun?

El del supuesto avance, no. Sí son públicos sus proyectos anteriores, INTACT y SADL, pensados para investigadores con conocimientos técnicos. No son una aplicación para negocios.

### ¿Me conviene esperar para crear mi web con IA?

No. Las herramientas actuales alcanzan para una web de negocio clara y rápida. Si guardas tus textos, tu código y tu dominio, podrás cambiar de herramienta cuando aparezca una mejor. Puedes empezar por los [prompts para una web completa de contratista](/prompts/contratistas/web-completa-contratista) y adaptarlos a tu oficio.

## Conclusión: los pies en la tierra y la puerta abierta

¿Estamos ante el principio de una nueva etapa en la IA? Puede ser. La idea de que las máquinas aprendan cómo funciona el mundo, y no solo cómo hablamos de él, es seria, tiene años de trabajo detrás y avanza con o sin este anuncio. Que un doctorando de primer año esté en el centro de la conversación es una buena noticia para quienes creen en la investigación abierta.

Lo que no tenemos todavía es la prueba. Y una afirmación tan grande la necesita completa: paper, código, comparación justa y alguien de fuera que obtenga lo mismo. Si llega y demuestra que Sun tenía razón, este artículo tendrá que actualizarse, y será una gran noticia.

Mientras tanto, tus clientes no preguntan qué arquitectura usas. Preguntan si contestas, si cumples y cuánto cuesta. Ocúpate de eso esta semana. La próxima revolución de la IA, venga de donde venga, te encontrará con la casa ordenada.

## Fuentes

Consultadas el 15 de diciembre de 2026. Las publicaciones de X se citan a través de los medios y rastreadores enlazados, porque no pudimos abrirlas directamente.

- Página personal de Junhan Sun: https://davidsunok.github.io/
- Rastreador independiente de la afirmación: https://jepasolved.com/junhan-sun-jepa-claim
- AI Modeling, verificación del caso: https://www.aimodeling.com/en/news/slug/sun-junhan-jepa-solved-claim-fact-check
- Let's Data Science, cobertura del anuncio: https://letsdatascience.com/news/zhejiang-phd-student-claims-he-solved-jepa-without-paper-or-abcc7a0a
- Código de INTACT: https://github.com/zju3dv/INTACT-JEPA
- SADL, sobre el colapso de representaciones: https://www.alphaxiv.org/abs/2611.21596
- Reseña del ensayo de LeCun, Temple University: https://cis.temple.edu/tagit/presentations/A%20Path%20Towards%20Autonomous%20Machine%20Intelligence.pdf
- I-JEPA: https://arxiv.org/abs/2301.08243
- V-JEPA 2: https://arxiv.org/abs/2506.09985
- LeWorldModel: https://arxiv.org/abs/2603.19312v1
- LeVJEPA: https://arxiv.org/pdf/2608.27395
- Repaso de los modelos del mundo de LeCun, por Yassine Alouini: https://yassinealouini.github.io/blog/posts/lecun-world-models.html
- Advanced Machine Intelligence Labs, Wikipedia: https://en.wikipedia.org/wiki/Advanced_Machine_Intelligence_Labs
- Tom's Hardware, caída de NVIDIA por DeepSeek: https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-loses-usd589-billion-in-market-cap-broad-stock-plunge-triggered-by-deepseek-ai-release
- Bloomberg, un año después de DeepSeek: https://www.bloomberg.com/news/articles/2026-01-26/deepseek-was-less-of-a-sputnik-moment-than-ai-boom-aberration
- Physics World, pruebas de LK-99: https://physicsworld.com/a/room-temperature-superconductor-lk-99-fails-replication-tests/

---
title: "Tu negocio en las respuestas de IA de Google y ChatGPT"
h1: "Cómo hacer que tu negocio aparezca en las respuestas de IA de Google y ChatGPT"
description: "Qué hacer para que la IA de Google y ChatGPT mencione tu negocio local: acceso a tu web, datos coherentes, contenido propio, controles y medición, con prompts."
date: "2026-12-20"
---

Hasta hace poco, quien buscaba un plomero, una barbería o un restaurante escribía unas palabras en Google y miraba la lista de resultados y el mapa. Hoy, cada vez más gente le hace la pregunta completa a un asistente: «¿Qué taller de aire acondicionado en Hialeah atiende en español y va el mismo día?». Google contesta con un resumen hecho por IA encima de los resultados, o en su Modo IA, y ChatGPT busca en la web y responde con nombres y enlaces. Si tu negocio no sale en esa respuesta, para esa persona no existes.

La buena noticia es que no hace falta ningún truco. Google lo ha dicho por escrito en su documentación para dueños de webs: no hay un marcado especial, ni un archivo especial, ni una forma especial de escribir para aparecer en sus funciones de IA. Lo que funciona es lo mismo que ya funcionaba para el buscador, hecho con más cuidado: una web que los buscadores puedan leer, datos coherentes en todas partes y contenido que responda de verdad a lo que pregunta tu cliente. La mala noticia es que hay mucha gente vendiendo «posicionamiento en ChatGPT» con promesas que nadie puede cumplir.

En esta guía vas a ver:

- Cómo deciden Google y ChatGPT qué webs usar, según lo que ellos mismos publican.
- Qué **no** hace falta hacer, para que no pierdas tiempo ni dinero.
- Cómo comprobar que los asistentes pueden leer tu web, con un prompt para revisar tu archivo `robots.txt`.
- Cómo escribir páginas que respondan a las preguntas reales de tus clientes.
- Qué controles tienes si prefieres que tu contenido no se use, y qué efecto tiene cada uno.
- Cómo medirlo en Search Console, con un ejercicio resuelto, y una hoja de pruebas mensual.

Esta guía resume la documentación oficial de Google y de OpenAI que enlazamos al final, consultada en diciembre de 2026. Estas funciones cambian rápido: si algo no coincide con lo que ves en tu cuenta, manda lo que diga la fuente oficial.

## Cómo funcionan estas respuestas, en pocas palabras

Hay tres lugares donde tu cliente puede ver una respuesta escrita por IA que mencione negocios:

1. **Los resúmenes de IA de Google** (*AI Overviews*), que aparecen encima de los resultados normales en algunas búsquedas.
2. **El Modo IA de Google** (*AI Mode*), una conversación dentro del buscador en la que se pueden hacer preguntas de seguimiento.
3. **La búsqueda de ChatGPT**, cuando el asistente consulta la web para contestar y muestra las fuentes.

En el caso de Google, su documentación explica que estas funciones se apoyan en los mismos sistemas que ordenan los resultados normales: buscan en el índice de Google las páginas que responden a la pregunta (a veces lanzan varias búsquedas relacionadas a la vez para cubrir todos los aspectos) y escriben la respuesta a partir de ellas, con enlaces. Para que una página pueda aparecer, Google pide dos cosas: que esté **indexada** y que pueda mostrarse en el buscador **con fragmento** (el texto de descripción debajo del título). Y avisa de que cumplir los requisitos no garantiza aparecer.

En el caso de ChatGPT, OpenAI publica una lista de los robots que visitan las webs. El que importa para aparecer en sus respuestas de búsqueda es **OAI-SearchBot**. Según su documentación, las webs que bloquean a ese robot no aparecen en las respuestas de búsqueda de ChatGPT, aunque todavía pueden salir como enlaces de navegación. OpenAI no publica una lista de factores para decidir qué negocio recomienda, así que nadie puede prometerte un puesto en esas respuestas.

La consecuencia práctica es sencilla: **si tu web no está bien en el buscador normal, tampoco va a estar bien en las respuestas de IA**. Todo lo que hagas por tu [SEO local](/guias/seo-local-pagina-web-negocio) sirve aquí. Esta guía se centra en lo que cambia o pesa más cuando la respuesta la escribe una IA.

## Lo que no hace falta hacer

Antes de los pasos, conviene despejar los mitos. La guía de Google para dueños de webs sobre sus funciones de IA dice expresamente que estas cosas **no son necesarias** para aparecer en ellas:

- **Un archivo `llms.txt`** u otros archivos «para IA». Google dice que su buscador los ignora. Crearlos no hace daño si otro servicio los usa, pero no te van a ayudar con Google.
- **Un marcado de datos estructurados especial.** Google dice que no hay ningún marcado de schema.org que haga falta para sus funciones de IA. Los datos estructurados siguen siendo útiles para otras cosas del buscador, pero no son la llave de la IA.
- **Reescribir la web «para la IA»** o partir el texto en trocitos pensados para que la máquina los lea. Google lo descarta.
- **Llenar la web de variantes de búsquedas largas** o crear cientos de páginas casi iguales para cada combinación de servicio y ciudad. Google advierte que producir páginas en masa para cubrir variaciones de una búsqueda entra en lo que llama abuso de contenido a escala.
- **Conseguir «menciones» artificiales** en otras webs. Google lo incluye entre los mitos que conviene ignorar.

Si alguien te ofrece «posicionarte en ChatGPT» o «salir primero en la IA de Google» con alguna de estas técnicas, ya sabes qué responder. Pregúntale qué hará exactamente y compáralo con esta lista. Y desconfía de cualquiera que te garantice resultados: ni Google ni OpenAI los garantizan.

## Paso 1: comprueba que pueden leer tu web

Parece obvio, pero es el fallo más frecuente en webs hechas con herramientas de IA. Algunas herramientas publican las versiones de prueba con una instrucción que pide a los buscadores no indexarlas, y a veces esa instrucción se queda al publicar con el dominio definitivo. Otras veces es el archivo `robots.txt`, que bloquea a todos los robots o a algunos en concreto.

Revisa estas cuatro cosas:

1. **¿Google tiene tus páginas indexadas?** Entra en Google Search Console, en el informe de páginas, y mira cuáles están indexadas y cuáles no, y por qué. Si nunca lo has usado, nuestra guía de [Google Search Console para dueños de negocio](/guias/google-search-console-para-duenos-de-negocio) explica cómo darte de alta y leer ese informe.
2. **¿Tus páginas pueden mostrar fragmento?** Busca en el código de cada página etiquetas como `nosnippet` o `max-snippet:0`. Si existen, Google no puede mostrar texto de esa página, y eso la deja fuera de las funciones de IA.
3. **¿Tu `robots.txt` deja pasar a los robots que te interesan?** Ábrelo escribiendo tu dominio seguido de `/robots.txt` en el navegador. Si ves `Disallow: /` debajo de `User-agent: *`, estás bloqueando a todos. Si ves `User-agent: OAI-SearchBot` con `Disallow: /`, estás fuera de las respuestas de búsqueda de ChatGPT.
4. **¿Tu sitio está incluido en las funciones de IA de Google?** Search Console tiene un ajuste llamado *Search generative AI*, dentro de la configuración. Según la ayuda de Google, por defecto la web está incluida. Si alguien lo cambió a «excluir», tu web no aparecerá en los resúmenes de IA ni en el Modo IA.

Además, Google recomienda que el contenido sea rastreable y accesible públicamente, y que sigas sus buenas prácticas para webs con JavaScript. En la práctica: si el texto importante de tu web solo aparece después de que el visitante toque un botón, o está dentro de una imagen, los buscadores pueden no verlo. Los horarios, los servicios, las zonas y los precios orientativos deben estar escritos como texto normal en la página.

Si no sabes leer el archivo `robots.txt`, pídele ayuda a la misma herramienta de IA con la que hiciste la web. Copia este prompt y pega el contenido del archivo:

```
Revisa este archivo robots.txt de la web de mi negocio local. Quiero aparecer en Google (incluidas sus funciones de IA) y en las respuestas de búsqueda de ChatGPT.

1. Dime si algún bloque bloquea a todos los robots (User-agent: * con Disallow: /).
2. Dime si se bloquea a Googlebot o a OAI-SearchBot, y en qué líneas.
3. Dime si se bloquean carpetas que contengan páginas públicas importantes (servicios, contacto, menú, precios).
4. Dime si el archivo indica la dirección del sitemap.
5. Explícame cada línea en una frase sencilla, sin tecnicismos.
No cambies nada todavía: solo explícame qué hace el archivo y qué te parece que no coincide con lo que quiero.

[PEGA AQUÍ EL CONTENIDO DE TU ROBOTS.TXT]
```

Si la revisión encuentra un bloqueo que no quieres, pide a la herramienta que lo corrija y vuelve a comprobar el archivo publicado. Según OpenAI, los cambios en `robots.txt` pueden tardar unas 24 horas en tenerse en cuenta en su búsqueda. Y si tu web carga muy despacio, arréglalo también: Google incluye la buena experiencia en todos los dispositivos y la baja latencia entre sus recomendaciones técnicas. Nuestra guía de [velocidad de carga con PageSpeed Insights](/guias/velocidad-de-carga-web-negocio-pagespeed) explica cómo medirla y mejorarla.

## Paso 2: los mismos datos en todas partes

Cuando alguien pregunta por un negocio local, el asistente necesita datos concretos: nombre, dirección o zona, teléfono, horario, servicios. Si esos datos cambian de un sitio a otro, la respuesta puede salir mal o no salir.

Para negocios locales, la guía de Google sobre sus funciones de IA recomienda expresamente usar el **Perfil de Empresa en Google**, para que los negocios puedan aparecer en las respuestas. Es probablemente lo más importante que puedes hacer hoy. Si no lo tienes completo y verificado, empieza por ahí con nuestra [guía del Perfil de Empresa en Google](/guias/perfil-de-empresa-en-google-guia): categoría correcta, horario (incluidos los festivos), zona de servicio, atributos como «se habla español» si existen para tu categoría, fotos reales y descripción.

Después, haz una lista de todos los lugares donde aparece tu negocio y comprueba que los datos son idénticos:

- Tu web (portada, contacto y pie).
- Tu Perfil de Empresa en Google.
- Tus redes sociales.
- Otros mapas y directorios donde tengas ficha, como los de Apple o Bing, o los directorios de tu sector.
- La cámara de comercio o la asociación local, si te lista.

Fíjate sobre todo en estos fallos, que son los que más confunden:

- **Teléfono distinto** en la web y en Google, porque cambiaste de número y no lo actualizaste en todos lados.
- **Horario viejo**, sobre todo después de cambiar de temporada.
- **Nombre con variantes**, como «Barbería El Estilo», «El Estilo Barber Shop» y «Estilo Barbers». Elige una forma y úsala siempre.
- **Dirección de un local anterior** que sigue apareciendo en algún directorio.

Cuando un asistente da un dato equivocado sobre tu negocio, casi nunca se puede corregir hablando con el asistente. Lo que funciona es corregir el dato en la fuente: tu web, tu Perfil de Empresa y los directorios. Por eso esta lista vale más que cualquier truco.

## Paso 3: contenido que solo tú puedes escribir

La guía de Google pide contenido que no sea «de serie» (*non-commodity*): con un punto de vista propio, con datos exactos y al día, y bien organizado con títulos claros. Para un negocio local, eso no significa escribir artículos largos sobre temas generales. Significa poner en la web las respuestas concretas que solo tu negocio puede dar.

Piensa en las preguntas que un cliente le haría a un asistente. Casi nunca son «¿qué es una barbería?». Son cosas así:

- «¿Hay alguna barbería en Kendall que atienda sin cita los domingos?»
- «¿Qué restaurante venezolano en Doral tiene opciones sin gluten?»
- «¿Qué techador en Tampa revisa el techo después de una tormenta y habla español?»
- «¿Dónde puedo hacer una mudanza pequeña en Orlando esta semana?»

Para que tu negocio pueda aparecer en esas respuestas, la información tiene que **estar escrita en tu web**, de forma clara, en la página que corresponde. Si atiendes sin cita los domingos, dilo con esas palabras en la página de servicios y en la de horario. Si tienes platos sin gluten, márcalos en el menú. Si haces revisiones después de una tormenta, que tenga su propia sección. Lo que no está escrito, la IA no lo sabe, y si lo intuye, puede equivocarse.

### La hoja de respuestas de tu negocio

Antes de tocar la web, prepara una hoja con las respuestas a las preguntas que tu cliente hace de verdad. Estas son las que casi todos los negocios locales deberían tener contestadas en la web:

1. **Qué haces exactamente**, con los nombres que usa el cliente, no la jerga del oficio.
2. **Qué no haces.** Ahorra llamadas y evita que te recomienden para algo que no ofreces.
3. **Dónde**: dirección o ciudades y barrios que cubres.
4. **Cuándo**: horario normal, festivos, si hay servicio de urgencia y en qué horas.
5. **En qué idiomas atiendes.** Si hablas español, dilo en español y en inglés.
6. **Cómo se pide**: cita, sin cita, llamada, WhatsApp, formulario.
7. **Cuánto tarda**: el tiempo habitual de cada servicio o de respuesta.
8. **Precio orientativo o de qué depende el precio**, si decides publicarlo.
9. **Qué necesita traer o preparar el cliente.**
10. **Formas de pago.**
11. **Accesibilidad**: estacionamiento, rampa, ascensor, si aplica.
12. **Lo que te diferencia**, con hechos y no con adjetivos: «Te mandamos fotos del antes y el después» en lugar de «el mejor servicio».

Para cada respuesta, decide en qué página va. La mayoría irá a la página de servicios, a la de preguntas frecuentes o al pie. Si alguna respuesta merece una página propia (por ejemplo, un servicio que te piden mucho), créala, pero solo si tienes algo real y distinto que decir en ella.

### Una página por servicio, con datos de verdad

Una página por servicio importante ayuda a los buscadores y a los asistentes a entender qué haces. Lo que no ayuda es una página por cada combinación de servicio y ciudad con el mismo texto cambiando el nombre de la ciudad: eso es justo lo que Google describe como contenido a escala. Si cubres varias ciudades, crea páginas por zona solo cuando tengas información propia de esa zona (tiempo de llegada, qué servicio se pide más allí, particularidades locales).

Si tienes un restaurante, el prompt de [menú de restaurante editable](/prompts/restaurantes/menu-restaurante-editable) crea un menú en texto, fácil de actualizar, en lugar de una foto del menú que nadie puede leer. Si eres contratista, el prompt de [servicios y zonas para contratistas](/prompts/contratistas/servicios-zonas-contratista) organiza los servicios y las zonas con su propio texto. Y si tienes una barbería o un salón, el prompt de [servicios y precios para barberías](/prompts/barberias/servicios-precios-barberia) pone cada servicio con su duración y su precio en texto. Los tres siguen la misma idea: datos concretos, escritos como texto, en la página correcta.

### Preguntas frecuentes que alguien preguntó de verdad

Una sección de preguntas frecuentes es una forma natural de poner en la web las respuestas de tu hoja. Pero tiene que ser honesta: preguntas que te hacen de verdad, con respuestas cortas y directas. No escribas preguntas inventadas para meter palabras clave.

Para sacar las preguntas reales, revisa tus últimos 30 o 40 mensajes de WhatsApp, las notas de llamadas y las preguntas de tu Perfil de Empresa en Google. Luego usa este prompt para ordenarlas:

```
Te paso preguntas reales que me han hecho clientes de mi negocio, copiadas de WhatsApp, llamadas y Google. Mi negocio es [TIPO DE NEGOCIO] en [CIUDAD].

1. Agrupa las preguntas que significan lo mismo y dime cuántas veces aparece cada grupo.
2. Para los 10 grupos más frecuentes, escribe la pregunta como la diría un cliente, en una frase natural.
3. Para cada pregunta, escribe una respuesta de 2 a 4 frases usando SOLO los datos que te doy abajo. Si falta un dato, escribe [FALTA: qué dato] en lugar de inventarlo.
4. Dime en qué página de mi web debería ir cada respuesta (servicios, precios, horario, contacto o preguntas frecuentes).
No uses superlativos («el mejor», «el número uno») ni prometas resultados.

PREGUNTAS DE CLIENTES:
[PEGA AQUÍ LAS PREGUNTAS]

DATOS DE MI NEGOCIO:
[PEGA AQUÍ TU HOJA DE RESPUESTAS]
```

Revisa cada respuesta antes de publicarla. Busca los `[FALTA: ...]` y rellénalos tú. Nuestra guía de [textos para la web con IA](/guias/textos-pagina-web-negocio-con-ia) explica cómo dar a esas respuestas el tono de tu negocio sin que suenen a plantilla.

### Títulos claros y estructura sencilla

Google recomienda una estructura clara con encabezados y, sin exigirlo, un HTML semántico (que los títulos sean títulos de verdad, las listas sean listas y los botones, botones). Para ti, eso se resume en tres reglas:

- **Un título por sección que diga lo que hay debajo**: «Horario y días festivos», «Zonas donde trabajamos», «Formas de pago». No «Conócenos» ni «Lo que nos hace únicos».
- **La respuesta, primero.** Si la sección se llama «¿Atienden sin cita?», la primera frase debe ser «Sí, de lunes a sábado de 9 a 1» o «No, solo con cita».
- **Datos como texto**, no dentro de imágenes ni de archivos PDF que haya que descargar.

Si tus clientes buscan en español y en inglés, ten las dos versiones con los mismos datos. Un asistente que recibe la pregunta en inglés puede no usar una página que solo está en español, y al revés. Nuestra guía de [página web bilingüe](/guias/pagina-web-bilingue-espanol-ingles-negocio) explica cómo organizarla.

## Paso 4: reseñas reales y la reputación fuera de tu web

Cuando alguien pide «el mejor» o «uno de confianza», las respuestas de los asistentes suelen tener en cuenta lo que se dice del negocio, no solo lo que el negocio dice de sí mismo. Nadie publica la fórmula exacta, pero el sentido común y la guía de Google apuntan en la misma dirección: la reputación tiene que ser auténtica.

- **Pide reseñas a clientes reales**, de forma constante, y respóndelas todas. Una reseña que menciona el servicio y la zona («me arreglaron el aire en Hialeah el mismo día») ayuda a quien la lee y describe tu negocio mejor que cualquier anuncio. Nuestra guía sobre [cómo pedir y responder reseñas de Google](/guias/como-pedir-y-responder-resenas-de-google) tiene guiones y plantillas.
- **No compres reseñas ni escribas reseñas falsas.** La FTC tiene una norma específica contra las reseñas y los testimonios falsos, y Google las elimina.
- **No compres «menciones».** Google incluye la búsqueda de menciones inauténticas entre los mitos que conviene ignorar.
- **Participa donde ya estás**: la cámara de comercio, la asociación de tu sector, el periódico local si cubre algo que hiciste. Una mención real en un sitio local vale más que diez en directorios que nadie visita.

## Paso 5: fotos y videos que expliquen

La guía de Google también recomienda imágenes y videos de calidad, y seguir sus buenas prácticas para que se puedan mostrar en las funciones de IA. Para un negocio local:

- **Fotos reales** de tu local, tu equipo, tus trabajos y tus productos. Nada de bancos de imágenes.
- **Texto alternativo que describa la foto** con lo que se ve: «Corte degradado con línea en la barbería, vista lateral», no «foto1.jpg» ni una lista de palabras clave.
- **Un nombre de archivo con sentido**, como `corte-degradado-kendall.jpg`.
- **Videos cortos** que respondan a una pregunta: cómo se pide una cita, cómo llegar al local, cómo es una revisión.

Nuestra guía de [fotos para la web con el celular](/guias/fotos-para-la-web-de-tu-negocio-con-el-celular) explica cómo hacerlas y reducir su tamaño sin perder calidad.

## Paso 6: decide qué controles usar

Puede que tengas buenas razones para no querer que tu contenido se use para ciertas cosas, por ejemplo para entrenar modelos de IA. Lo importante es saber que **cada control hace una cosa distinta** y que algunos te sacan de las respuestas y otros no. Según la documentación de Google y de OpenAI:

| Control | Qué hace | ¿Te saca de las respuestas? |
|---|---|---|
| Ajuste *Search generative AI* de Search Console en «excluir» | Excluye tus enlaces y tu contenido de los resúmenes de IA y del Modo IA de Google | Sí, de las funciones de IA de Google; no afecta al buscador normal |
| `Google-Extended` en `robots.txt` | Indica si tu contenido puede usarse para entrenar modelos de Google y en productos de IA de Google que no son el buscador | No: Google dice que no afecta a la inclusión ni al orden en el buscador |
| Bloquear `GPTBot` en `robots.txt` | Indica que tu contenido no debe usarse para entrenar los modelos de OpenAI | No, según el ejemplo de OpenAI: los ajustes son independientes |
| Bloquear `OAI-SearchBot` en `robots.txt` | Saca tu web de las respuestas de búsqueda de ChatGPT | Sí, de ChatGPT; aún puedes salir como enlace de navegación |
| Etiqueta `noindex` | Saca la página del buscador de Google | Sí, de todo Google |

Dos detalles más. Según la ayuda de Google, si excluyes tu web de las funciones de IA, no recibirás tráfico ni impresiones de ellas, y el cambio suele tardar uno o dos días. Y según OpenAI, el robot `ChatGPT-User`, que visita una página cuando un usuario se lo pide en una conversación, puede no seguir las reglas de `robots.txt`, porque la visita la inicia una persona.

Para la mayoría de los negocios locales, la decisión razonable es **dejar todo abierto** para la búsqueda (Google y OAI-SearchBot) y decidir por separado lo del entrenamiento. Si decides bloquear el entrenamiento, comprueba después que no bloqueaste por error a los robots de búsqueda.

## Paso 7: mide lo que pasa

No te quedes con la sensación de «creo que salgo en ChatGPT». Hay formas de medirlo, aunque no sean perfectas.

### En Search Console

Según la documentación de Google, Search Console tiene un informe de rendimiento de IA generativa y un informe de estadísticas que muestran cómo aparece tu contenido en los resúmenes de IA y en el Modo IA, con impresiones, clics y porcentaje de clics, y la opción de comparar periodos. El informe de estadísticas agrupa las búsquedas que llevaron a tu web a aparecer en esas funciones y muestra con qué frecuencia las respuestas incluyeron un enlace a tu web. Los nombres de los informes y los menús pueden cambiar; si no los encuentras, busca «Generative AI» en la ayuda de Search Console.

### Ejercicio resuelto: más visitas, menor porcentaje de clics

Supón que comparas dos periodos de 28 días en el informe de IA generativa de tu web:

| Periodo | Impresiones | Clics |
|---|---|---|
| Periodo A | 1.200 | 36 |
| Periodo B | 1.800 | 45 |

Los números son de ejemplo, no son datos de ningún negocio real. El porcentaje de clics es clics entre impresiones por 100:

- Periodo A: 36 ÷ 1.200 × 100 = **3,0 %**.
- Periodo B: 45 ÷ 1.800 × 100 = **2,5 %**.

Las impresiones subieron un 50 % (de 1.200 a 1.800) y los clics un 25 % (de 36 a 45). El porcentaje de clics bajó de 3,0 % a 2,5 %. Las cuentas están comprobadas con un script.

¿Es una mala noticia? No necesariamente. Significa que tu web aparece en más respuestas, pero que en las nuevas apariciones la gente hace clic algo menos. Lo útil es mirar **en qué búsquedas** aparecen las impresiones nuevas. Si son preguntas que tu web responde bien («barbería sin cita en Kendall»), revisa que el título y la descripción de esa página inviten a entrar. Si son preguntas que no tienen que ver con tu negocio, no te preocupes por ese clic: esa persona no era tu cliente.

### En Google Analytics

En Google Analytics 4 puedes ver de dónde llegan las visitas. Cuando un asistente transmite su origen, aparece como referencia, por ejemplo una visita desde `chatgpt.com`. No todas las visitas llegan identificadas, así que tómalo como una señal y no como una cuenta exacta. Lo que más importa no es cuántas visitas llegan desde la IA, sino si esas visitas llaman, escriben o piden cita. Nuestra guía de [Google Analytics 4 para tu negocio](/guias/google-analytics-4-medir-clientes-web-negocio) explica cómo medir llamadas, WhatsApp y formularios.

### Pregúntale tú mismo al cliente

La forma más sencilla de medir sigue siendo preguntar. Añade la opción «Me lo recomendó una IA (ChatGPT, Google...)» a la pregunta «¿Cómo nos conociste?» del formulario o de la primera conversación por WhatsApp. En pocos meses sabrás si es un canal real para tu negocio.

## Paso 8: la hoja de pruebas mensual

Una vez al mes, dedica 20 minutos a preguntar a los asistentes lo mismo que preguntaría tu cliente. No sirve para «medir tu puesto», porque las respuestas cambian según la persona, el lugar y el momento, pero sí para detectar errores y huecos.

Prepara entre 8 y 10 preguntas reales, en español y en inglés, que mezclen tu servicio, tu zona y algún detalle (idioma, horario, urgencia, precio). Por ejemplo, para una barbería:

1. «Barbería en Kendall que atienda sin cita el domingo».
2. «¿Dónde me hago un corte degradado en Kendall y cuánto cuesta más o menos?»
3. «Barber shop in Kendall that speaks Spanish».
4. «Barbería cerca de [CALLE O CENTRO COMERCIAL] abierta ahora».

Hazlas en Google (fíjate si aparece un resumen de IA) y en ChatGPT, en una ventana privada o con la sesión cerrada si puedes, y anota el resultado en una tabla sencilla:

| Pregunta | ¿Aparece mi negocio? | Dato equivocado o que falta |
|---|---|---|
| Barbería en Kendall sin cita el domingo | No | La web no dice que atendemos sin cita los domingos |
| Corte degradado en Kendall, precio | Sí, en Google | El precio que da es el del año pasado |
| Barber shop in Kendall that speaks Spanish | No | La versión en inglés no dice que hablamos español |

Cada fila con un dato equivocado o que falta es una tarea: corregir el precio en la web y en Google, añadir el domingo sin cita a la página de horario, escribir «We speak Spanish» en la versión en inglés. Al mes siguiente, repite las mismas preguntas y comprueba si cambió algo. No esperes cambios de un día para otro: los buscadores tienen que volver a leer tu web.

Una advertencia: no intentes «entrenar» al asistente repitiéndole que tu negocio es el mejor, ni crees cuentas para preguntar por ti cientos de veces. No sirve para nada y puede parecer manipulación.

## Paso 9: un plan de 30 días

Si quieres ponerlo en marcha sin abrumarte, reparte el trabajo así:

- **Semana 1: acceso.** Comprueba la indexación en Search Console, el ajuste de IA generativa, el `robots.txt` con el prompt del paso 1 y las etiquetas de fragmento. Corrige lo que esté bloqueado.
- **Semana 2: datos.** Completa el Perfil de Empresa en Google. Haz la lista de sitios donde aparece tu negocio y corrige teléfono, horario, nombre y dirección para que sean idénticos.
- **Semana 3: contenido.** Prepara la hoja de respuestas, saca las preguntas reales con el prompt del paso 3 y ponlas en la página que corresponde. Revisa títulos y textos de las fotos.
- **Semana 4: medición.** Añade «Me lo recomendó una IA» a «¿Cómo nos conociste?», revisa los informes de Search Console y haz la primera ronda de la hoja de pruebas.

A partir de ahí, basta con la hoja de pruebas mensual y con mantener los datos al día. Nuestra guía de [mantenimiento de la web](/guias/mantenimiento-web-negocio-hecha-con-ia) tiene un calendario donde puedes añadir esta revisión.

## Errores frecuentes

- **Pagar por un «archivo para la IA»** o por «optimización para ChatGPT» sin saber qué se hará exactamente. Compara la propuesta con la lista de lo que no hace falta.
- **Bloquear a todos los robots** para «protegerse de la IA» y desaparecer también del buscador.
- **Bloquear `OAI-SearchBot` pensando que solo bloqueas el entrenamiento.** El robot del entrenamiento de OpenAI es otro, `GPTBot`.
- **Tener el menú, los precios o el horario solo en una imagen o un PDF.** Ni los buscadores ni los asistentes lo leen bien.
- **Crear decenas de páginas por ciudad con el mismo texto.** No ayuda y Google lo considera contenido a escala.
- **Datos distintos en la web, en Google y en las redes.** El asistente no sabe cuál es el bueno.
- **Inventar reseñas o testimonios.** Además de deshonesto, va contra la norma de la FTC.
- **Obsesionarse con una sola respuesta.** Las respuestas cambian. Lo que cuenta es la tendencia y si llegan clientes.

## Preguntas frecuentes

### ¿Necesito una web para aparecer en las respuestas de IA?

Para Google, el Perfil de Empresa en Google ayuda por sí solo a que tu negocio aparezca en búsquedas locales, y Google lo recomienda para sus funciones de IA. Pero sin web, el asistente solo tiene los datos básicos de tu ficha. Con una web que explique tus servicios, tu zona, tus precios orientativos y tus horarios, tiene mucho más con qué responder preguntas concretas.

### ¿Tengo que pagar a Google o a OpenAI para salir?

No para las respuestas normales. Lo que se describe en esta guía no requiere pagar a nadie y depende de tu web y tus datos. La publicidad es un producto aparte: OpenAI, por ejemplo, ya documenta un robot propio que revisa las páginas de los anuncios que se envían a ChatGPT. Pagar un anuncio no es lo mismo que aparecer en la respuesta.

### ¿Hace falta añadir datos estructurados (schema)?

Google dice que no son necesarios para sus funciones de IA. Siguen siendo útiles para otros resultados del buscador, así que si tu herramienta ya los añade, déjalos, pero asegúrate de que coinciden con lo que se ve en la página.

### ¿Me conviene crear un archivo `llms.txt`?

Para Google, no: su documentación dice que su buscador lo ignora. Si otro servicio lo usa y quieres crearlo, no hace daño, pero no es una prioridad para un negocio local.

### ¿Puedo pedirle a ChatGPT que corrija un dato equivocado sobre mi negocio?

No de forma fiable. Lo que funciona es corregir el dato en tu web, en tu Perfil de Empresa en Google y en los directorios donde aparece, y esperar a que se vuelvan a leer.

### ¿Cuánto tarda en notarse?

Depende de cada caso y nadie puede darte un plazo seguro. Los cambios en `robots.txt` pueden tardar alrededor de un día en notarse en la búsqueda de ChatGPT, según OpenAI, y el ajuste de Search Console uno o dos días, según Google. El contenido nuevo tiene que ser rastreado e indexado, lo que puede llevar más. Por eso conviene repetir la hoja de pruebas cada mes y no cada día.

## Resumen

- Las respuestas de IA de Google y ChatGPT se basan en lo que encuentran en la web. Si tu web no está bien en el buscador, tampoco lo estará en la IA.
- No hacen falta archivos especiales, marcado especial ni textos «para la IA». Desconfía de quien te los venda como solución.
- Comprueba que tus páginas están indexadas, que pueden mostrar fragmento, que `robots.txt` deja pasar a Googlebot y a OAI-SearchBot, y que no excluiste tu web en Search Console.
- Ten el Perfil de Empresa en Google completo y los mismos datos en todas partes.
- Escribe en la web las respuestas concretas que solo tu negocio puede dar, como texto, en la página que corresponde y con títulos claros.
- Cada control hace una cosa: bloquear el entrenamiento no es lo mismo que salir de las respuestas.
- Mide con Search Console, Google Analytics y la pregunta «¿Cómo nos conociste?», y haz una hoja de pruebas cada mes.

## Fuentes

- Google Search Central. [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features): requisitos, buenas prácticas, mitos e informes de Search Console para los resúmenes de IA y el Modo IA. En inglés.
- Google Search Console Help. [Search generative AI control](https://support.google.com/webmasters/answer/16908024?hl=en): ajuste para incluir o excluir la web de las funciones de IA del buscador. En inglés.
- Google for Developers. [Overview of the Google-Extended token](https://developers.google.com/crawling/docs/google-extended): qué controla y qué no. En inglés.
- OpenAI. [Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots): OAI-SearchBot, GPTBot, ChatGPT-User y otros robots. En inglés.
- Federal Trade Commission. [Consumer Reviews and Testimonials Rule: Questions and Answers](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers): norma contra las reseñas falsas. En inglés.

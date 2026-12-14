---
title: "Velocidad de carga de tu web: PageSpeed Insights paso a paso"
h1: "Velocidad de carga de la web de tu negocio: cómo medirla con PageSpeed Insights y arreglarla con IA"
description: "Mide la velocidad de la web de tu negocio con PageSpeed Insights, entiende LCP, INP y CLS sin jerga y corrige con prompts lo que la hace lenta en el celular."
date: "2026-12-14"
---

Un cliente está parado en la acera, con el celular en la mano y dos o tres resultados de Google en pantalla. Toca el tuyo. Pasan uno, dos, tres segundos y todavía ve una pantalla en blanco o una foto que se dibuja a trozos. Vuelve atrás y toca el siguiente. Tú nunca te enteras: no hubo llamada, no hubo mensaje, no quedó rastro.

La velocidad de carga es uno de esos problemas que no se ven desde la computadora de la oficina, con buen wifi, pero que sí sufre el cliente que entra con datos móviles desde un teléfono de gama media. Y las webs hechas con IA tienen tendencia a cargar de más: fotos del tamaño de un póster, vídeos de fondo, carruseles, cuatro tipos de letra, un chat, un mapa incrustado y efectos que aparecen al desplazarse. Cada cosa por separado parece inofensiva; juntas, hacen que la portada tarde lo que el cliente no está dispuesto a esperar.

Esta guía te enseña a medir la velocidad de tu web con herramientas gratuitas de Google y a arreglarla pidiéndole a la IA los cambios correctos. Vas a encontrar:

- Las **tres medidas** que usa Google (las Core Web Vitals) explicadas con ejemplos de un negocio, no con jerga.
- Cómo usar **PageSpeed Insights** paso a paso y cómo leer el informe sin perderte.
- Tres **ejercicios resueltos**: el percentil 75 con veinte visitas, el peso de una portada antes y después, y el cálculo de un salto de diseño.
- Los **culpables habituales** de la lentitud en las webs creadas con IA.
- **Prompts listos para copiar** para que la herramienta corrija cada problema sin romper lo que ya funciona.
- Un **plan de una tarde** y una **hoja de registro** para comprobar que los cambios sirven.

## Por qué la velocidad le importa a un negocio local

La web de un negocio local tiene un trabajo concreto: que la persona llame, escriba por WhatsApp, reserve o llegue a la puerta. Todo lo que retrase ese momento resta. La lentitud afecta de tres maneras:

- **El cliente se va antes de ver tu oferta.** Quien busca un plomero con una fuga o una mesa para esta noche compara rápido. Si tu página tarda y la del competidor no, la comparación la gana el otro sin haber leído tu texto.
- **Los botones fallan cuando más importan.** Una página pesada sigue «trabajando» después de mostrarse. Si el cliente toca «Llamar» y el teléfono tarda en reaccionar, o el botón se mueve justo cuando lo toca y abre otra cosa, la sensación es de web rota.
- **Google lo tiene en cuenta.** Google explica en su documentación para propietarios de sitios que las Core Web Vitals forman parte de lo que sus sistemas de clasificación consideran, dentro de la experiencia en la página. También aclara que tener buenas cifras no garantiza aparecer arriba: el contenido útil y relevante pesa más. Dicho de otra manera, la velocidad no sustituye a un buen [SEO local](/guias/seo-local-pagina-web-negocio), pero una web lenta desperdicia lo que el SEO consigue.

Hay una buena noticia: casi todo lo que vuelve lenta una web pequeña de negocio se arregla sin programar, quitando cosas que sobran y pidiéndole a la IA que prepare bien las imágenes.

## Las tres medidas que usa Google

Google agrupa la experiencia de carga en tres medidas llamadas **Core Web Vitals** (en español, «métricas web esenciales»). No hace falta memorizar las siglas, pero sí entender qué pregunta responde cada una.

| Medida | Qué pregunta responde | Valor «bueno» |
|---|---|---|
| LCP (Largest Contentful Paint) | ¿Cuánto tarda en aparecer lo más grande de la pantalla, normalmente la foto o el titular de portada? | 2,5 segundos o menos |
| INP (Interaction to Next Paint) | Cuando el cliente toca un botón o un menú, ¿cuánto tarda la página en reaccionar? | 200 milisegundos o menos |
| CLS (Cumulative Layout Shift) | ¿Se mueven las cosas de sitio mientras carga? | 0,1 o menos |

Para cada medida hay tres franjas: **buena**, **necesita mejorar** y **mala**. Según la documentación de web.dev (el sitio de Google para desarrolladores web), el LCP es malo por encima de 4 segundos, el INP por encima de 500 milisegundos y el CLS por encima de 0,25. Lo que queda entre «bueno» y «malo» es la franja de «necesita mejorar».

Un detalle importante: Google no mira la visita más rápida ni el promedio, sino el **percentil 75**. Eso quiere decir que, para que una medida cuente como buena, al menos tres de cada cuatro visitas tienen que estar dentro del umbral. Así se evita que unas cuantas visitas con buen wifi tapen la experiencia de quien entra con mala señal. Más abajo hay un ejercicio resuelto para que lo veas con números.

### Las tres medidas, con un ejemplo de barbería

Piensa en la portada de una barbería hecha con IA:

- **LCP:** el cliente abre la web y la foto grande del local tarda cuatro segundos en dibujarse. Hasta entonces ve un hueco gris. Ese es un LCP malo.
- **INP:** toca el menú de hamburguesa para ver los precios y no pasa nada durante casi un segundo, porque el teléfono está ocupado ejecutando el código de un carrusel y de un chat. Ese es un INP que necesita mejorar o malo.
- **CLS:** está a punto de tocar «Reservar por WhatsApp» y, justo entonces, aparece encima un aviso de cookies o se carga una foto sin tamaño reservado; el botón baja y el dedo cae sobre «Ver galería». Ese salto es el CLS.

Las tres afectan a lo mismo: a que el cliente consiga lo que vino a hacer.

## Cómo medir tu web con PageSpeed Insights

**PageSpeed Insights** es la herramienta gratuita de Google para analizar una página. No necesitas cuenta ni instalar nada.

### Paso 1: analiza la página correcta

Entra en pagespeed.web.dev y pega la dirección **exacta** de la página que quieres medir, con https. Empieza por la portada; después repite con la página de servicios, el menú o la página que más visitas reciba. Cada página se mide por separado: una portada rápida no garantiza un menú rápido.

```
https://tunegocio.com
https://tunegocio.com/servicios
https://tunegocio.com/menu
```

### Paso 2: mira primero el teléfono

El informe abre en la pestaña **Móvil** y tiene otra de **Ordenador** (o «Escritorio»). Para un negocio local, la de móvil es la que manda: la mayoría de tus clientes te encuentran desde el teléfono, y ahí es donde la web suele fallar.

### Paso 3: separa las dos partes del informe

El informe tiene dos bloques que miden cosas distintas, y confundirlos es el error más común:

- **Lo que experimentan tus usuarios reales.** Son datos de campo: visitas de verdad de personas que usan Chrome, recogidas en el informe de experiencia de usuario de Chrome (CrUX) durante los últimos 28 días. Aquí aparecen LCP, INP y CLS con su color y el resultado general de la evaluación de las Core Web Vitals (si la página la supera o no). **Estos son los datos que importan para Google.**
- **Diagnóstico de problemas de rendimiento.** Es una prueba de laboratorio hecha con Lighthouse: Google carga tu página una vez, simulando un teléfono y una conexión móvil, y le pone una nota de 0 a 100. Sirve para **encontrar las causas**, porque te dice qué archivos pesan y qué tarda.

### Paso 4: si dice que no hay datos suficientes

Muchas webs de negocios pequeños no tienen bastantes visitas para que aparezcan datos de usuarios reales. Es normal y no es un castigo. En ese caso:

1. Usa la prueba de laboratorio como guía principal.
2. Prueba la casilla o pestaña del **origen** (todo el sitio) en lugar de solo la página; a veces el sitio completo sí tiene datos.
3. Haz tu propia prueba de calle: abre la web con datos móviles, sin wifi, desde un teléfono que no sea el más nuevo de la familia, y cuenta los segundos hasta que ves la foto principal y puedes tocar «Llamar».

### Paso 5: entiende la nota de laboratorio

La nota de rendimiento de Lighthouse va de 0 a 100. Según la documentación de Chrome para desarrolladores, de 90 a 100 se considera buena (verde), de 50 a 89 necesita mejorar (naranja) y de 0 a 49 es mala (rojo).

Dos advertencias:

- **La nota varía de una prueba a otra.** Cambian la red, el servidor y lo que se carga de terceros. Si sale 71 y luego 76 sin haber tocado nada, no es que hayas mejorado. Haz tres pruebas y anota la mediana (la del medio).
- **La nota no es el objetivo.** Lo que buscas es que el cliente vea la foto y pueda tocar el botón rápido. Una web de negocio con 85 que carga la portada en dos segundos está bien; no necesitas perseguir el 100 quitando la foto del local.

### Paso 6: lee las sugerencias con criterio

Debajo de la nota aparecen apartados como «Oportunidades», «Diagnósticos» o «Estadísticas» (los nombres cambian con las versiones). Las que más se repiten en webs hechas con IA son:

- Mejorar la entrega de imágenes o servir imágenes con el tamaño adecuado.
- Reducir el JavaScript que no se usa.
- Evitar cargas de red enormes (la página pesa demasiado).
- Reducir el impacto del código de terceros.
- Elementos de imagen sin ancho y alto explícitos.
- El elemento con el mayor despliegue de contenido (te dice cuál es tu LCP: casi siempre, la foto de portada).

Copia esas líneas tal cual; te servirán para los prompts de más abajo.

## Ejercicio resuelto: el percentil 75 con veinte visitas

Para entender por qué Google mira el percentil 75 y no el promedio, imagina que tienes el LCP de veinte visitas desde el teléfono a la portada de tu barbería (datos de ejemplo, no reales):

> 1,8 · 2,1 · 2,4 · 3,9 · 2,2 · 1,9 · 2,7 · 3,1 · 2,0 · 2,3 · 4,4 · 2,6 · 1,7 · 2,9 · 2,2 · 3,4 · 2,5 · 2,0 · 2,8 · 2,1 segundos

**Paso 1: ordénalas de menor a mayor.**

> 1,7 · 1,8 · 1,9 · 2,0 · 2,0 · 2,1 · 2,1 · 2,2 · 2,2 · 2,3 · 2,4 · 2,5 · 2,6 · 2,7 · **2,8** · 2,9 · 3,1 · 3,4 · 3,9 · 4,4

**Paso 2: busca la posición del percentil 75.** Con el método sencillo del rango más cercano, se multiplica 0,75 por el número de visitas y se redondea hacia arriba: 0,75 × 20 = 15. La visita número 15 de la lista ordenada marca el percentil 75: **2,8 segundos**.

**Paso 3: compara con el umbral.** El LCP bueno es de 2,5 segundos o menos. Como 2,8 es mayor que 2,5 y menor que 4, el resultado es **«necesita mejorar»**.

**Paso 4: compara con el promedio.** El promedio de las veinte visitas es 2,55 segundos, que parece casi bueno. Pero solo 12 de las 20 visitas (el 60 %) cargaron en 2,5 segundos o menos, y Google pide que lo consigan al menos tres de cada cuatro. El promedio esconde a las ocho personas que esperaron más.

**Qué aprender del ejercicio:** no basta con que la web vaya rápido en tu teléfono. Tiene que ir rápido para la mayoría de tus clientes, incluidos los que entran con mala señal o un teléfono más lento. Por eso los arreglos que más ayudan son los que reducen el peso total: benefician sobre todo a las visitas más lentas.

(Los datos reales de CrUX se calculan con su propio método sobre muchas más visitas; este ejercicio solo sirve para entender la idea.)

## El informe de Core Web Vitals en Search Console

Si ya diste de alta tu web en Google Search Console (si no, la guía de [Google Search Console para dueños de negocio](/guias/google-search-console-para-duenos-de-negocio) lo explica paso a paso), tienes un segundo lugar para vigilar la velocidad: el informe **Core Web Vitals**, dentro del apartado de experiencia.

Lo que aporta respecto a PageSpeed Insights:

- **Agrupa páginas parecidas.** En lugar de medir una por una, te dice qué grupos de URL son buenos, necesitan mejorar o son malos, en móvil y en ordenador.
- **Te avisa con el tiempo.** Si cambias algo en la web y empeora, el informe lo refleja (con retraso, porque usa datos de los últimos 28 días).
- **Te deja validar una corrección.** Cuando arreglas un problema, puedes pedir que Google compruebe la mejora.

Igual que PageSpeed Insights, este informe usa datos reales de Chrome. Si tu web tiene pocas visitas, puede aparecer vacío. No te preocupes: sigue usando la prueba de laboratorio y tu prueba de calle.

## Los culpables habituales en las webs hechas con IA

Después de revisar la lentitud de muchas webs pequeñas, los problemas se repiten. Repasa esta lista con tu portada abierta en el teléfono y marca lo que tienes.

### 1. Fotos del tamaño de un póster

La foto que sacaste con el celular mide unos 4.000 píxeles de ancho y pesa varios megas. La IA la coloca tal cual y el navegador la reduce en pantalla, pero el cliente **descarga la foto entera**. Es, con diferencia, la causa más común de un LCP malo. La guía de [fotos para la web de tu negocio con el celular](/guias/fotos-para-la-web-de-tu-negocio-con-el-celular) explica cómo reducirlas y qué formato usar; aquí verás cómo pedírselo a la IA para que lo haga en toda la web.

### 2. Vídeo de fondo en la portada

Queda espectacular en la computadora y es pesadísimo en el teléfono. Además, distrae del titular y del botón. Para un negocio local, una buena foto real del local, del plato o del trabajo terminado transmite lo mismo con una fracción del peso.

### 3. Carruseles y sliders

El carrusel de portada carga cinco fotos grandes en lugar de una, añade código para moverlas y casi nadie ve más allá de la primera. Cambiarlo por una sola foto con un titular claro suele mejorar la velocidad y la conversión a la vez.

### 4. Demasiados tipos de letra

Cada familia tipográfica y cada grosor (normal, negrita, cursiva) es un archivo más. Algunas herramientas cargan cuatro o cinco fuentes de Google cuando el diseño usa dos. Además, si la letra tarda, el titular puede aparecer invisible unos instantes.

### 5. Chats, widgets y botones de redes de terceros

Un chat incrustado, un widget de reseñas, un feed de Instagram o un botón de «compartir» traen su propio código desde otro servidor. Cada uno se descarga y se ejecuta en el teléfono del cliente, aunque nadie lo use. Es la causa típica de un INP lento. Si vas a poner un asistente, la guía del [chat con IA en la web del negocio](/guias/chat-con-ia-en-la-web-del-negocio) explica cuándo compensa; si lo pones, que cargue después de lo importante.

### 6. El mapa de Google incrustado

El mapa interactivo en la portada carga mucho código y muchas imágenes. Para la mayoría de los negocios basta un botón «Cómo llegar» que abra Google Maps en el teléfono, que además es lo que el cliente quiere hacer. Si quieres mostrar el mapa, ponlo en la página de contacto y que se cargue solo cuando la persona lo pida.

### 7. Animaciones al desplazarse

Los textos que aparecen deslizándose o las fotos que se agrandan al hacer scroll suelen depender de librerías de animación. Aportan poco a un negocio local y pueden hacer que el contenido principal tarde en mostrarse.

### 8. Imágenes y bloques sin tamaño reservado

Si una imagen no tiene ancho y alto declarados, el navegador no sabe cuánto espacio dejarle y empuja el contenido cuando llega. Lo mismo pasa con avisos que aparecen arriba de todo, banners de cookies que empujan la página o tipos de letra que cambian de tamaño al cargar. Es la causa principal del CLS.

### 9. Código que no se usa

Algunas herramientas generan la web con librerías completas (de iconos, de componentes, de animaciones) aunque solo uses una pequeña parte. PageSpeed Insights lo señala como «JavaScript que no se usa» o «CSS que no se usa». No hace falta que lo entiendas en detalle: basta con pedirle a la IA que lo reduzca, con las reglas que verás en los prompts.

### 10. Un hosting sin compresión ni caché

Casi todos los servicios modernos de alojamiento comprimen los archivos y los guardan en caché automáticamente, pero no todos. Si el informe dice que el servidor tarda mucho en responder (el tiempo hasta el primer byte), revisa dónde está alojada la web. La guía de [dominio y hosting para publicar tu web hecha con IA](/guias/dominio-hosting-publicar-web-hecha-con-ia) explica qué debe tener cualquier opción.

## Ejercicio resuelto: cuánto pesa tu portada

Este es un ejemplo inventado, pero con elementos muy habituales, de la portada de un restaurante hecha con IA. Los pesos están en kilobytes (KB); 1.024 KB son 1 megabyte (MB).

| Elemento | Antes (KB) | Después (KB) |
|---|---|---|
| Foto de portada | 4.800 | 180 |
| Cuatro fotos de la galería | 9.600 | 520 |
| Vídeo de fondo | 6.500 | 0 (sustituido por la foto) |
| Fuentes (cuatro familias) | 380 | 90 (dos familias) |
| Chat de terceros | 900 | 0 (se carga al tocar el botón) |
| Mapa incrustado | 650 | 0 (botón «Cómo llegar») |
| Resto (HTML, CSS, JavaScript) | 420 | 420 |
| **Total** | **23.250** | **1.210** |

**Cuánto se ahorró:** 23.250 − 1.210 = 22.040 KB. En proporción, 22.040 ÷ 23.250 ≈ 0,948, es decir, la portada pesa **casi un 95 % menos**. Pasó de unos 22,7 MB a unos 1,2 MB.

**Por qué la foto bajó tanto:** una foto del celular de 4.032 × 3.024 píxeles tiene 12.192.768 píxeles. Si la reduces a 1.600 × 1.200, que es más que suficiente para la portada en cualquier pantalla de teléfono y en la mayoría de las computadoras, quedan 1.920.000 píxeles: alrededor del **15,7 %** de los originales. Con menos píxeles y un formato moderno como WebP, el archivo baja muchísimo. El peso final exacto depende de la foto y de la compresión; los 180 KB de la tabla son un valor de ejemplo.

**Fíjate en lo que no cambió:** el código de la web (420 KB) siguió igual. En las webs pequeñas de negocio, el grueso del peso casi nunca es el código: son las fotos, el vídeo y lo que viene de terceros. Por eso conviene empezar por ahí.

**Haz tu propia tabla:** en el informe de PageSpeed Insights, el apartado de cargas de red enormes enumera los archivos más pesados con su tamaño. Cópialos en una tabla como esta y decide, uno por uno, si se reduce, se retrasa o se quita.

## Ejercicio resuelto: un salto de diseño medido

El CLS suma los saltos inesperados de la página. Según la explicación de web.dev, cada salto se puntúa multiplicando dos fracciones:

- **Fracción de impacto:** qué parte de la pantalla ocupan los elementos que se mueven (antes y después del salto, juntos).
- **Fracción de distancia:** cuánto se movieron, en proporción a la altura de la pantalla.

**Caso:** la foto de portada no tiene tamaño reservado. Cuando llega, empuja hacia abajo el titular y el botón de WhatsApp. La zona afectada ocupa el 60 % de la pantalla (fracción de impacto 0,6) y el contenido baja una cuarta parte de la altura de la pantalla (fracción de distancia 0,25).

> Puntuación del salto = 0,6 × 0,25 = **0,15**

Como 0,15 es mayor que 0,1, ese solo salto ya pone la página en «necesita mejorar».

**Después del arreglo:** se declara el ancho y el alto de la foto, y el navegador reserva su hueco desde el principio. Queda un salto pequeño causado por el cambio de tipo de letra del titular: afecta al 30 % de la pantalla y se mueve un 10 % de la altura.

> Puntuación del salto = 0,3 × 0,1 = **0,03**

Ahora el resultado está dentro de lo bueno. Lo importante no es hacer el cálculo exacto, sino entender que los saltos grandes vienen de elementos grandes que llegan tarde sin un hueco reservado: fotos, banners, avisos y anuncios.

## Prompts para arreglar la velocidad con la IA

Estos prompts están pensados para la misma herramienta con la que hiciste la web. Úsalos **de uno en uno**, revisa el resultado y vuelve a medir antes de pasar al siguiente. Si le pides todo a la vez, es más fácil que la IA rompa algo y no sepas qué fue. Si es la primera vez que pides correcciones, la guía sobre [cómo escribir un prompt para crear una página web](/guias/como-escribir-un-prompt-para-crear-una-pagina-web) explica cómo pedir cambios sin perder lo que ya funciona.

### Prompt 1: diagnóstico con el informe

```
Te pego el resultado de PageSpeed Insights (versión móvil) de la portada de mi web.
Quiero que la página cargue rápido en un teléfono con datos móviles.

1. Explícame en lenguaje sencillo, en una lista corta, las tres causas principales de lentitud.
2. Para cada una, dime qué cambiarías en la web y qué riesgo tiene el cambio.
3. No hagas ningún cambio todavía. Espera a que yo elija por cuál empezar.

Reglas: no quites el botón de WhatsApp, el de Llamar, el teléfono, la dirección ni el horario.
No cambies los textos ni el diseño general.

[PEGA AQUÍ LAS LÍNEAS DEL INFORME: nota, LCP, CLS y las oportunidades y diagnósticos]
```

### Prompt 2: imágenes

```
Optimiza todas las imágenes de la web sin cambiar el diseño:

- Redimensiona cada imagen al tamaño máximo en que se muestra (la de portada, como mucho 1600 px de ancho; las de galería, como mucho 1200 px).
- Conviértelas a WebP con una calidad que no se note a simple vista, y conserva una versión JPG solo si la herramienta lo necesita.
- Usa srcset y sizes para que el teléfono descargue una versión más pequeña que la computadora.
- Pon width y height en todas las etiquetas img para reservar su espacio.
- La imagen principal de la portada debe cargarse con prioridad alta (fetchpriority="high") y SIN loading="lazy".
- Todas las imágenes que están más abajo de la primera pantalla deben llevar loading="lazy".
- Mantén los textos alternativos que ya tienen; si alguna no tiene, escribe uno descriptivo.

Al terminar, dame una lista con cada imagen, su tamaño anterior y su tamaño nuevo.
```

### Prompt 3: vídeo, carrusel, mapa y animaciones

```
Quiero aligerar la portada sin perder lo que el cliente necesita:

- Sustituye el vídeo de fondo por esta foto: [NOMBRE DEL ARCHIVO]. Mantén el titular y los botones encima.
- Cambia el carrusel de portada por una sola imagen fija (la primera del carrusel).
- Quita el mapa incrustado de la portada y pon en su lugar un botón «Cómo llegar» que abra Google Maps con esta dirección: [DIRECCIÓN]. En la página de contacto, deja el mapa, pero que solo se cargue cuando la persona toque «Ver mapa».
- Quita las animaciones al desplazarse y las librerías que solo se usaban para eso.

No cambies los colores, los textos ni el orden de las secciones.
```

### Prompt 4: tipos de letra

```
Revisa las fuentes tipográficas de la web:

- Usa como máximo dos familias (una para títulos y otra para el texto) y solo los grosores que de verdad se usan.
- Añade font-display: swap para que el texto se vea desde el principio aunque la fuente tarde.
- Si una fuente no aporta nada al diseño, sustitúyela por la fuente del sistema.

Dime qué fuentes y grosores quitaste.
```

### Prompt 5: código de terceros

```
Haz una lista de todos los scripts de terceros que carga la web (chat, redes sociales, widgets de reseñas, analítica, mapas, fuentes externas) y para qué sirve cada uno.

Después:
- Elimina los que no se usan.
- Haz que el chat se cargue solo cuando el cliente toque el botón del chat, no al abrir la página.
- Sustituye el feed de Instagram incrustado por un enlace con el texto «Ver más trabajos en Instagram».
- Deja la analítica, pero que no bloquee la carga de la página.

No toques el botón de WhatsApp ni el de Llamar: deben seguir siendo enlaces normales que funcionan sin JavaScript.
```

### Prompt 6: saltos de diseño (CLS)

```
La página tiene saltos de diseño mientras carga (CLS). Corrígelos:

- Reserva el espacio de todas las imágenes, iframes y vídeos con width y height o con aspect-ratio.
- Si hay un aviso, banner de cookies o barra de anuncio, que no empuje el contenido: que aparezca superpuesto abajo o que tenga su espacio reservado desde el principio.
- Que ningún contenido se inserte encima de lo que ya se ve después de cargar.

Comprueba que el botón de WhatsApp y el de Llamar no cambian de posición durante la carga.
```

### Prompt 7: respuesta de los botones (INP)

```
Cuando toco el menú o los botones en el teléfono, la página tarda en reaccionar.
Revisa el JavaScript que se ejecuta al cargar y al tocar:

- Quita las librerías que no se usan o que se usan solo para un efecto pequeño.
- Retrasa todo lo que no haga falta en la primera pantalla.
- El menú del teléfono debe abrirse con un código mínimo.

Explícame qué quitaste o retrasaste y por qué.
```

Después de cada prompt, publica el cambio, vuelve a pasar PageSpeed Insights en móvil tres veces y anota la mediana en tu hoja de registro.

## Arreglos que puedes hacer tú sin tocar código

No todo pasa por la IA. Algunas mejoras dependen de decisiones tuyas:

- **Elige menos fotos y mejores.** Una galería de doce fotos buenas vende más que una de cuarenta parecidas, y pesa menos. Quita las repetidas.
- **Reduce las fotos antes de subirlas.** Si tu herramienta no optimiza las imágenes por sí sola, redúcelas tú con un compresor de imágenes gratuito antes de subirlas.
- **Pon el menú, los precios y los servicios en texto.** Un menú escaneado en una imagen pesa mucho más que el mismo menú escrito, y además no se puede leer bien en el teléfono ni lo entiende Google. Para restaurantes, el prompt del [menú de restaurante editable](/prompts/restaurantes/menu-restaurante-editable) lo crea en texto desde el principio.
- **Desactiva lo que no usas.** Si la herramienta tiene un panel de extensiones o integraciones (chat, ventanas emergentes, contadores, redes), apaga las que no te traen clientes.
- **No subas vídeos directamente a la web.** Si quieres mostrar un vídeo, súbelo a una plataforma de vídeo y enlázalo, o que se cargue solo al tocar «Reproducir».

## El plan de una tarde

Si tienes tres o cuatro horas, este orden te da la mayor mejora con el menor riesgo:

1. **Medición inicial (20 minutos).** Pasa PageSpeed Insights en móvil a la portada y a tu segunda página más importante. Tres pruebas cada una. Anota la mediana de la nota, el LCP y el CLS de laboratorio y, si los hay, los datos de usuarios reales.
2. **Prueba de calle (10 minutos).** Con datos móviles, sin wifi, abre la portada y cuenta los segundos hasta ver la foto principal y hasta poder tocar «Llamar». Anótalo.
3. **Imágenes (60 minutos).** Prompt 2. Es el cambio que más suele ayudar. Publica, mide y anota.
4. **Vídeo, carrusel y mapa (40 minutos).** Prompt 3. Publica, mide y anota.
5. **Terceros y fuentes (40 minutos).** Prompts 4 y 5. Publica, mide y anota.
6. **Saltos (20 minutos).** Si el CLS no está en verde, prompt 6.
7. **Repaso de botones (15 minutos).** En el teléfono, toca uno por uno: WhatsApp, Llamar, Cómo llegar, Reservar, el menú y el formulario. Todo tiene que seguir funcionando.
8. **Anotar y esperar (5 minutos).** Apunta la fecha de los cambios. Los datos de usuarios reales tardan hasta 28 días en reflejar la mejora por completo, así que vuelve a mirar dentro de un mes.

## Hoja de registro de velocidad

Lleva un registro sencillo; sin él, es imposible saber qué cambio ayudó. Una hoja de cálculo o una nota del teléfono bastan.

| Fecha y página | Nota móvil / LCP / CLS (laboratorio) | Cambio hecho antes de medir |
|---|---|---|
| 14 dic · portada | [nota] / [segundos] / [valor] | Medición inicial, sin cambios |
| 14 dic · portada | [nota] / [segundos] / [valor] | Imágenes optimizadas (prompt 2) |
| 14 dic · portada | [nota] / [segundos] / [valor] | Sin vídeo, sin carrusel, botón «Cómo llegar» |
| 14 ene · portada | Datos reales: [LCP] / [INP] / [CLS] | Revisión al mes |

Añade una columna aparte, si quieres, con los segundos de tu prueba de calle. Es la cifra que más se parece a lo que vive tu cliente.

Si además mides los clics en los botones con Google Analytics 4 (la guía de [Google Analytics 4 para medir cuántos clientes te trae la web](/guias/google-analytics-4-medir-clientes-web-negocio) explica cómo), compara el mes anterior y el posterior a los cambios: cuántas visitas desde el teléfono tocaron WhatsApp o Llamar. Ten en cuenta que muchas cosas influyen en esa cifra (la temporada, las reseñas, el clima), así que tómalo como una señal, no como una prueba.

## Qué mirar según tu tipo de negocio

### Restaurantes y food trucks

El peso suele estar en las fotos de platos y en el menú. Pon el menú en texto, limita las fotos de cada sección a las que de verdad abren el apetito y evita el vídeo de fondo con la cocina en movimiento. Si el food truck cambia de ubicación, que la ubicación del día sea un texto con un enlace a Google Maps, no un mapa incrustado.

### Contratistas: techos, aire acondicionado y plomería

Las galerías de antes y después suelen tener decenas de fotos enormes. Muestra pocas en la portada (tres o cuatro) y el resto en una página de trabajos con carga diferida. Lo que tiene que aparecer primero es el teléfono y el botón de emergencias; la foto puede esperar medio segundo, el botón no.

### Realtors e inmobiliarias

Las fichas de propiedades con muchas fotos y recorridos virtuales incrustados son las más pesadas. Carga una foto principal por propiedad en el listado y deja el resto para la ficha. Los recorridos virtuales y los vídeos, que se carguen al tocar.

### Barberías y salones

Los feeds de Instagram incrustados y los widgets de reserva de terceros son los sospechosos habituales. Sustituye el feed por una galería propia pequeña y un enlace a Instagram, y comprueba que el widget de reservas no se carga en la portada si el botón principal es WhatsApp.

## Errores al intentar acelerar la web

- **Quitar lo que vende para ganar puntos.** Sin la foto del local, sin reseñas y sin el titular grande, la nota sube, pero la web convence menos. La meta es cargar rápido lo que el cliente necesita, no una página vacía.
- **Poner carga diferida en la foto principal.** Es un error frecuente: la IA aplica loading="lazy" a todas las imágenes, incluida la de portada, y el LCP empeora. La foto de la primera pantalla debe cargarse cuanto antes.
- **Instalar «optimizadores» que añaden más código.** Algunos complementos prometen acelerar la web y lo que hacen es sumar otro script. Antes de añadir algo, prueba a quitar.
- **Medir una vez y sacar conclusiones.** La prueba de laboratorio varía. Mide tres veces y compara medianas.
- **Mirar solo la versión de computadora.** Ahí casi todo va bien. Tu cliente está en el teléfono.
- **Hacer muchos cambios a la vez.** Si algo se rompe, no sabrás qué fue. Un cambio, una medición.
- **Olvidar probar los botones.** Después de cada cambio, toca WhatsApp y Llamar en el teléfono. Una web rapidísima con el botón roto no sirve. La lista de [errores al crear una web con IA](/guias/errores-al-crear-una-web-con-ia) incluye otros fallos que conviene revisar de paso.

## Preguntas frecuentes

### ¿Qué nota de PageSpeed Insights necesito?

No hay una nota oficial que «apruebe» una web. Lo que Google evalúa son las Core Web Vitals con datos reales. Como orientación, una nota de laboratorio en verde (90 o más) es estupenda y una en naranja alta, con la portada cargando en unos dos segundos en tu prueba de calle, es razonable para una web de negocio. Si está en rojo, hay algo pesado que conviene quitar.

### ¿Por qué mi web va rápida en mi teléfono y PageSpeed dice que es lenta?

Porque tu teléfono probablemente tiene la web en caché, está conectado a un buen wifi y es más potente que el teléfono simulado de la prueba. La prueba de laboratorio imita una situación más difícil a propósito, parecida a la de muchos clientes.

### ¿La velocidad me hará subir en Google?

Ayuda, pero no es lo que más pesa. Google indica que la experiencia en la página es uno de los aspectos que tienen en cuenta sus sistemas y que el contenido relevante sigue siendo lo más importante. Para un negocio local, una ficha de Google completa, reseñas reales y una web clara sobre lo que haces y dónde influyen más. La velocidad evita que pierdas a quien ya llegó.

### ¿Cambiar de hosting arregla la lentitud?

Solo si el problema es el servidor, es decir, si el informe dice que la respuesta inicial tarda mucho. Si lo que pesa son las fotos y los scripts, un hosting más rápido apenas cambia nada. Arregla primero el peso y después evalúa el alojamiento.

### ¿Cada cuánto debo medir?

Después de cada cambio importante en la web (fotos nuevas, una sección nueva, un chat, un widget) y, además, una vez al mes como revisión. Es buena idea hacerlo el mismo día que revisas Search Console.

### ¿Tengo que entender el código para aplicar todo esto?

No. Basta con saber leer las sugerencias del informe, copiarlas en el prompt y comprobar el resultado en el teléfono. Si trabajas con alguien que te mantiene la web, la hoja de registro le dice exactamente qué se probó y qué cambió.

### ¿Qué pasa con el INP si mi web casi no tiene botones?

Aun así, el menú, el botón de WhatsApp y los desplegables de preguntas frecuentes son interacciones. Si la página ejecuta mucho código al cargar, esas interacciones tardan. Por eso conviene quitar scripts de terceros aunque la web sea sencilla.

## Resumen

- La velocidad se mide en el **teléfono**, que es donde está tu cliente y donde la web suele fallar.
- Las tres medidas de Google son **LCP** (lo principal aparece en 2,5 s o menos), **INP** (la página reacciona en 200 ms o menos) y **CLS** (saltos de 0,1 o menos), evaluadas en el **percentil 75** de las visitas.
- En **PageSpeed Insights**, separa los datos de usuarios reales (los que cuentan para Google) de la prueba de laboratorio (la que te dice las causas). Mide tres veces y usa la mediana.
- Los culpables habituales en webs hechas con IA son **fotos enormes**, **vídeo de fondo**, **carruseles**, **demasiadas fuentes**, **chats y widgets de terceros**, **mapas incrustados** e **imágenes sin tamaño reservado**.
- Corrige con **un prompt cada vez**, mide después de cada cambio y prueba los botones.
- Lleva una **hoja de registro** y vuelve a mirar los datos reales al mes.

## Fuentes

- Google Search Central. [Understanding Core Web Vitals and Google search results](https://developers.google.com/search/docs/appearance/core-web-vitals).
- web.dev. [Web Vitals](https://web.dev/articles/vitals) (umbrales y percentil 75).
- web.dev. [Largest Contentful Paint (LCP)](https://web.dev/articles/lcp).
- web.dev. [Interaction to Next Paint (INP)](https://web.dev/articles/inp).
- web.dev. [Cumulative Layout Shift (CLS)](https://web.dev/articles/cls) (cálculo de la puntuación de cada salto).
- Chrome for Developers. [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) (franjas de la nota de 0 a 100).
- Google. [PageSpeed Insights](https://pagespeed.web.dev/).

---
title: "Cómo escribir un prompt para crear una página web (con plantilla)"
h1: "Cómo escribir un prompt para crear una página web que sirva para vender"
description: "Las seis partes de un buen prompt para crear la web de un negocio con IA, con ejemplos buenos y malos, una plantilla para copiar y las frases que evitan datos inventados."
date: "2026-12-08"
---

Un prompt es la instrucción que le das a una herramienta de inteligencia artificial. Cuando la instrucción es «hazme una página web para mi barbería», la IA tiene que adivinar casi todo: qué secciones poner, qué decir, qué colores usar, qué datos tienes. Y cuando adivina, rellena con frases genéricas y con datos que no son tuyos.

Cuando el prompt es bueno, la IA deja de adivinar. Sabe para qué sirve la página, qué datos son reales, en qué orden van las secciones y qué no debe hacer. El resultado se parece mucho más a lo que tenías en la cabeza y necesita muchas menos correcciones.

Esta guía explica cómo escribir ese prompt bueno, parte por parte, con ejemplos pensados para negocios locales. Al final tienes una plantilla para copiar.

## La idea central: la IA no conoce tu negocio

Todo lo que viene después sale de esta idea. La IA ha visto millones de páginas web, así que sabe cómo suele ser la web de un restaurante. Pero no sabe cómo es **el tuyo**: tu horario, tus platos, tu forma de hablar, tus clientes, tus reglas. Si no se lo dices, usará lo típico. Y lo típico es justo lo que hace que tu web se parezca a todas las demás.

Escribir un buen prompt es, sobre todo, pasarle a la IA lo que sabes tú y ella no.

## Las seis partes de un buen prompt

### 1. El rol

Le dices a la IA desde qué experiencia tiene que trabajar.

- Débil: «Eres un experto».
- Mejor: «Actúa como diseñador web especializado en restaurantes hispanos».
- Mejor aún: «Actúa como diseñador web y redactor para empresas de servicios del hogar que trabajan con clientes hispanos en el sur de Florida».

El rol orienta las decisiones que la IA toma sola: qué secciones prioriza, qué tono usa, qué detalles cuida. Un diseñador «para restaurantes» piensa en el menú y el horario; uno «para contratistas» piensa en el teléfono y la confianza.

### 2. El objetivo

Dices qué tiene que construir y para qué.

- Débil: «Hazme una web».
- Mejor: «Crea una página web de una sola página para mi barbería».
- Mejor aún: «Crea una página web de una sola página para mi barbería. Su objetivo es que la gente reserve una cita por WhatsApp».

Incluir el para qué cambia el resultado. Si la IA sabe que el objetivo es reservar, pondrá el botón de reserva en la portada, lo repetirá al final y lo dejará fijo en el móvil.

### 3. Los datos del negocio

Aquí va todo lo que juntaste antes: nombre, ciudad, teléfono, horario, servicios, precios, zonas, idiomas, enlaces. Escríbelos como una lista, uno por línea, para que la IA no los mezcle.

```
DATOS DEL NEGOCIO
- Nombre: Barbería El Filo
- Ciudad: Kendall, FL
- WhatsApp: 17865550119
- Horario: martes a viernes 10 a. m. – 8 p. m.; sábado 9 a. m. – 7 p. m.; domingo 10 a. m. – 3 p. m.; lunes cerrado
- Servicios: corte clásico (30 min), fade (40 min), arreglo de barba (20 min)
```

Cuando falte un dato, no lo borres: déjalo entre corchetes, como `[PRECIO]`. Así la IA sabe que existe pero que no debe inventarlo, y tú sabes qué te falta completar.

### 4. Las secciones y su orden

Es la parte que más mejora el resultado. En lugar de dejar que la IA decida, dile qué secciones quieres y en qué orden, con lo que debe tener cada una.

```
SECCIONES, EN ESTE ORDEN
1. Portada: nombre, una frase con el estilo y la zona, botón «Reservar» y botón «Ver precios».
2. Servicios: lista con nombre, duración y precio. Texto, no imagen.
3. Trabajos: galería de 6 fotos (marcadores).
4. Reseñas: espacio para 3 reseñas reales que yo pegaré.
5. Cómo llegar: dirección, enlace a Google Maps y horario con el día de hoy resaltado.
```

Ordena las secciones según lo que el cliente necesita saber primero. Para casi cualquier negocio local, el orden que funciona es: **qué haces y dónde → qué ofreces → por qué confiar → cómo contactarte**.

### 5. El estilo

Describe el ambiente que quieres, no detalles técnicos que no dominas. La IA traduce bien las descripciones a colores y tipografías.

- Débil: «Que sea moderna y bonita».
- Mejor: «Ambiente clásico de barbería de barrio: colores oscuros con un acento dorado, letras grandes, fotos protagonistas».
- Mejor: «Sobrio y confiable: azul oscuro y blanco, mucho espacio, nada de animaciones».

Si tienes colores de marca, dalos con su código (por ejemplo `#1D4ED8`) o al menos con un nombre claro («el rojo de nuestro letrero»). Si tienes logo, dile dónde va.

Evita pedir cosas que perjudican a una web de negocio local: vídeos de fondo, animaciones al cargar, carruseles automáticos de imágenes. Se ven bien en una demostración y mal en un teléfono con poca señal.

### 6. Las reglas

Es la parte que casi nadie escribe y la que evita los problemas más graves. Las reglas le dicen a la IA qué no debe hacer y qué condiciones debe cumplir siempre. Estas son las que recomendamos para cualquier web de negocio:

```
REQUISITOS QUE DEBES CUMPLIR
- Diseña primero para el teléfono (360 px de ancho) y asegúrate de que también se vea bien en computadora.
- Escribe todo en español neutro, con tildes y eñes correctas.
- No inventes datos. Donde falte información, deja el texto entre corchetes. No inventes reseñas, premios, años de experiencia, licencias ni precios.
- Botones grandes y fáciles de tocar, con buen contraste.
- Donde vayan fotos, pon un marcador claro y un texto alternativo descriptivo.
- Incluye un título de página y una meta descripción con el nombre del negocio y la ciudad.
- Que cargue rápido: sin vídeos de fondo ni animaciones pesadas.
- Al terminar, dame la lista de los datos que quedaron entre corchetes.
```

La regla de «no inventes datos» merece una explicación aparte.

## Por qué hay que prohibirle inventar

Las herramientas de IA están hechas para dar respuestas completas y convincentes. Si les pides la web de una empresa de techos y no les das la experiencia, es muy probable que escriban algo como «más de 15 años protegiendo hogares». Suena bien. Y es falso.

Publicar datos inventados es un problema por varias razones:

- **Confianza:** si un cliente descubre que una afirmación de tu web no es cierta, deja de creer el resto.
- **Normas:** algunos sectores tienen reglas sobre lo que se puede afirmar en la publicidad. Una licencia, un seguro o una garantía que no existen pueden traerte problemas serios.
- **Reseñas:** publicar reseñas inventadas engaña al cliente y puede ir contra las normas de protección del consumidor.

Por eso la regla tiene que ser explícita y concreta: no basta con «no inventes», conviene nombrar lo que suele inventar (reseñas, premios, años de experiencia, cifras de clientes, licencias, garantías, precios). Y conviene cerrar con la petición de que te liste los huecos, para que nada se te escape.

## Ejemplo completo: de un prompt malo a uno bueno

**Prompt malo:**

> Hazme una página web para mi empresa de aire acondicionado en Hialeah. Que sea profesional.

Lo que suele salir: una web con un titular genérico («Tu confort es nuestra prioridad»), tres servicios vagos, una sección «Sobre nosotros» con una historia inventada, testimonios con nombres inventados, un formulario sin destino y ningún botón de llamada en la portada.

**Prompt bueno:**

```
Actúa como diseñador web especializado en empresas de servicios para el hogar con clientes hispanos. Crea una web de una sola página para mi empresa de aire acondicionado. El objetivo es que el cliente llame o pida una cotización.

DATOS DEL NEGOCIO
- Nombre: [NOMBRE]
- Zona: Hialeah, Miami Lakes y Doral
- Teléfono y WhatsApp: [TELÉFONO]
- Horario: lunes a viernes 7 a. m. – 6 p. m.; sábado 8 a. m. – 1 p. m.
- Emergencias: sí, de 6 p. m. a 10 p. m.
- Licencia: [NÚMERO DE LICENCIA]
- Idiomas: español e inglés

SECCIONES, EN ESTE ORDEN
1. Portada: «Reparación de aire acondicionado en Hialeah», botón «Llamar ahora» y botón «Pedir cotización con fotos».
2. Franja de emergencias con el horario.
3. Servicios: reparación, mantenimiento e instalación, cada uno con 3 problemas escritos como los diría el cliente.
4. Zonas que cubrimos.
5. Por qué confiar: licencia, idiomas y [GARANTÍA].
6. Formulario de cotización con fotos.

ESTILO
Sobrio y confiable: azul oscuro y blanco, botón «Llamar ahora» fijo abajo en el móvil.

REQUISITOS QUE DEBES CUMPLIR
(las reglas de la sección anterior)
```

La diferencia no es la longitud: es que el segundo prompt deja muy poco por adivinar.

## Cómo pedir correcciones sin romper lo que ya funciona

El primer resultado casi nunca es el final. Las correcciones también son prompts, y siguen las mismas ideas: concretas, con contexto y con límites.

**Fórmula útil:** «Cambia [qué] en [dónde] para que [resultado]. No toques [lo demás]».

Ejemplos:

- «Cambia el botón de la portada para que diga "Pedir por WhatsApp" y abra este enlace: https://wa.me/13055550142. No toques el resto de la portada».
- «En la sección de servicios, pon el precio a la derecha del nombre en la misma línea. Mantén el diseño de las demás secciones».
- «El texto de "Sobre nosotros" no suena a nosotros. Reemplázalo por este: [tu texto]. No cambies nada más».

Y estas tres peticiones de revisión conviene hacerlas siempre al final:

1. «Revisa todo el texto y marca entre corchetes cualquier dato que yo no te haya dado».
2. «Comprueba que todos los botones de WhatsApp y llamada usan este número: [número]».
3. «Revisa que en una pantalla de 360 píxeles de ancho nada se salga por los lados».

## Errores comunes al escribir el prompt

- **Pedir demasiadas cosas en una sola web.** Tienda en línea, blog, reservas, galería, chat y boletín a la vez. Empieza con una página que haga bien una cosa.
- **Mezclar los datos dentro de un párrafo.** «Abrimos de martes a domingo menos los domingos que cerramos temprano…». Escríbelos en lista, uno por línea.
- **Copiar el prompt de otro negocio sin cambiar el rol.** Si usas un prompt de restaurante para un food truck, ajusta las secciones: el cliente del food truck necesita saber dónde estás hoy.
- **No decir el idioma.** Si no lo dices, algunas herramientas mezclan textos en inglés, sobre todo en botones y mensajes de error del formulario.
- **Olvidar el móvil.** La mayoría de las visitas a un negocio local llegan desde el teléfono. Pide siempre que el diseño empiece por ahí.
- **Pedir que «se vea como» una marca conocida.** Además de que copiar el diseño de otra empresa puede traer problemas, tu web debe parecerse a tu negocio, no a otro.

En la guía [errores al crear una web con IA](/guias/errores-al-crear-una-web-con-ia) encontrarás más problemas típicos y cómo corregirlos una vez generada la web.

## Variaciones útiles del prompt

Una vez que tienes un buen prompt base, puedes reutilizarlo para piezas concretas:

- **Solo la portada:** cuando ya tienes web y quieres mejorar la primera pantalla. Mira el [prompt de portada para contratistas](/prompts/contratistas/portada-contratista-emergencias) o el de [portada para restaurantes](/prompts/restaurantes/portada-restaurante).
- **Solo una sección de datos editables:** menú, servicios o propiedades guardados en una lista aparte para actualizarlos sin tocar el diseño, como en el [prompt de propiedades destacadas](/prompts/inmobiliarias/propiedades-destacadas-realtor).
- **Solo el contacto:** un formulario o un botón que arme el mensaje de WhatsApp con los datos del cliente, como el [prompt de reservas por WhatsApp para barberías](/prompts/barberias/reservas-whatsapp-barberia).
- **Versión en inglés:** «Traduce todos los textos al inglés de Estados Unidos, mantén el diseño y añade un selector de idioma arriba a la derecha».

## Plantilla para copiar

Esta plantilla reúne todo lo anterior. Cópiala, rellena los corchetes y borra lo que no aplique a tu negocio.

```
Actúa como diseñador web especializado en [TIPO DE NEGOCIO] con clientes hispanos. Crea una página web de una sola página para mi negocio. El objetivo principal es que el visitante [ACCIÓN PRINCIPAL: llame / escriba por WhatsApp / reserve / pida cotización].

DATOS DEL NEGOCIO
- Nombre: [NOMBRE]
- Ciudad y zona: [CIUDAD / BARRIO]
- Teléfono y WhatsApp (con código de país): [NÚMERO]
- Dirección: [DIRECCIÓN o «vamos a domicilio»]
- Horario: [DÍA: HORARIO, uno por línea]
- Idiomas: [IDIOMAS]
- Redes y perfil de Google: [ENLACES]
- Datos propios del sector: [MENÚ / SERVICIOS / LICENCIA / PROPIEDADES]

SECCIONES, EN ESTE ORDEN
1. Portada: qué hacemos y dónde en una frase, botón de [ACCIÓN PRINCIPAL] y un botón secundario.
2. [SECCIÓN DE OFERTA: menú / servicios / propiedades]
3. [SECCIÓN DE CONFIANZA: fotos reales, reseñas que yo pegaré, credenciales]
4. [SECCIÓN DE CONTACTO: botones, horario y mapa]
5. Pie con datos de contacto.

ESTILO
[Describe el ambiente y los colores]. Botón de la acción principal fijo abajo en el móvil.

REQUISITOS QUE DEBES CUMPLIR
- Diseña primero para el teléfono (360 px de ancho) y asegúrate de que también se vea bien en computadora.
- Escribe todo en español neutro, con tildes y eñes correctas.
- No inventes datos. Donde falte información, deja el texto entre corchetes. No inventes reseñas, premios, años de experiencia, licencias ni precios.
- Botones grandes y fáciles de tocar, con buen contraste.
- Donde vayan fotos, pon un marcador claro y un texto alternativo descriptivo.
- Incluye un título de página y una meta descripción con el nombre del negocio y la ciudad.
- Que cargue rápido: sin vídeos de fondo ni animaciones pesadas.
- Al terminar, dame la lista de los datos que quedaron entre corchetes.
```

## Preguntas frecuentes

### ¿Un prompt más largo siempre es mejor?

No. Un prompt largo lleno de adjetivos («moderna, elegante, impactante, profesional, innovadora») no ayuda. Lo que mejora el resultado es la información concreta: datos, orden de secciones y reglas. Si cada línea aporta algo que la IA no sabría sola, el largo está justificado.

### ¿Escribo el prompt en español o en inglés?

En español, si tu web va a estar en español. Las herramientas actuales entienden bien instrucciones en español, y escribirlas en el idioma final reduce las frases traducidas que suenan raras.

### ¿El mismo prompt funciona en todas las herramientas?

La estructura sí. Cada herramienta interpreta algo distinto los detalles de diseño, así que es normal tener que hacer correcciones diferentes en cada una. Guarda tu prompt en un documento para reutilizarlo.

### ¿Puedo pedirle a la IA que me ayude a escribir el prompt?

Sí, y funciona bien: pídele que te haga preguntas sobre tu negocio una por una y que al final arme el prompt con tus respuestas. Revisa el resultado con la lista de las seis partes antes de usarlo.

## Siguiente paso

Si ya tienes tu prompt, sigue con la guía [cómo crear la página web de tu negocio con IA](/guias/como-crear-pagina-web-negocio-con-ia) para pasar del borrador a la web publicada. Y si prefieres partir de un prompt ya armado para tu negocio, elige el tuyo en la [colección de prompts](/prompts).

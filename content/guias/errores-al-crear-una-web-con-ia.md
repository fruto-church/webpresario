---
title: "12 errores al crear una web con IA (y cómo corregirlos)"
h1: "Los errores más comunes al crear la web de tu negocio con IA, y cómo corregirlos"
description: "Los fallos que más se repiten en las webs de negocios hechas con inteligencia artificial, desde datos inventados hasta botones de WhatsApp que no abren, con la petición exacta para corregir cada uno."
date: "2026-12-09"
---

Las herramientas de inteligencia artificial han hecho muy fácil tener una página web en una tarde. También han hecho muy fácil publicar una web con errores que nadie revisó. Algunos son de estética y apenas importan. Otros cuestan clientes todos los días sin que te des cuenta: un botón que no abre WhatsApp, un horario equivocado o una reseña inventada que un cliente reconoce.

Esta guía recoge los errores que más se repiten en las webs de negocios locales hechas con IA. Para cada uno explicamos cómo detectarlo y qué pedirle a la herramienta para corregirlo, con el texto listo para copiar.

## 1. Datos inventados

**Qué pasa:** la IA rellena lo que no sabe. Aparecen frases como «más de 20 años de experiencia», «más de 500 clientes satisfechos», «empresa galardonada», garantías que no ofreces o licencias que no tienes.

**Por qué importa:** es el error más grave de la lista. Daña la confianza en cuanto alguien lo descubre, y en sectores regulados (contratistas, inmobiliarias, salud) afirmar credenciales falsas puede traer problemas legales.

**Cómo detectarlo:** lee cada frase de la web y pregúntate: «¿Le di yo este dato a la IA? ¿Puedo demostrarlo?». Presta atención especial a números, premios, años, licencias, seguros y garantías.

**Qué pedir:**

```
Revisa todo el texto de la página. Elimina o marca entre corchetes cualquier afirmación que yo no te haya dado explícitamente: años de experiencia, cifras de clientes, premios, licencias, seguros, garantías y precios. Después, dame la lista de lo que cambiaste.
```

## 2. Reseñas y testimonios falsos

**Qué pasa:** la web incluye testimonios con nombres y fotos de personas que no existen, a veces con cinco estrellas y frases muy parecidas entre sí.

**Por qué importa:** los clientes cada vez reconocen mejor estos testimonios genéricos, y publicar reseñas inventadas engaña al consumidor. Las autoridades de protección al consumidor persiguen las reseñas falsas.

**Qué hacer:** borra todos los testimonios que no sean reales. Sustitúyelos por reseñas que tus clientes hayan publicado (por ejemplo, en Google) o que te hayan escrito y te hayan dado permiso para usar, con su nombre o inicial.

**Qué pedir:**

```
Elimina todos los testimonios de la página. En su lugar, crea una sección con espacio para 3 reseñas que yo pegaré, cada una con el texto, el nombre o la inicial y la fuente, y un botón «Ver más reseñas en Google» que enlace a [ENLACE A MI PERFIL].
```

## 3. El botón de WhatsApp no abre o abre otro número

**Qué pasa:** el enlace tiene el número mal escrito, con espacios, guiones, paréntesis o el signo +, o le falta el código de país. A veces la IA pone un número de ejemplo y nadie lo cambia.

**Cómo detectarlo:** toca el botón desde tu teléfono. Debe abrir WhatsApp con una conversación a tu número y, si lo configuraste, con el mensaje ya escrito.

**La forma correcta:** `https://wa.me/` seguido del número completo en formato internacional, solo con dígitos. Para un número de Estados Unidos como (305) 555-0142, sería `https://wa.me/13055550142`. Para añadir un mensaje: `https://wa.me/13055550142?text=Hola%2C%20quiero%20hacer%20un%20pedido`.

**Qué pedir:**

```
Revisa todos los enlaces de WhatsApp de la página. Deben usar el formato https://wa.me/[NÚMERO] con este número exacto: [NÚMERO CON CÓDIGO DE PAÍS, SOLO DÍGITOS], y el mensaje «[TU MENSAJE]» codificado para URL. Revisa también que los enlaces de llamada usen tel:+[NÚMERO].
```

## 4. El menú, la lista de precios o el folleto es una imagen

**Qué pasa:** para ahorrar tiempo, se sube el menú escaneado, un PDF o una captura de pantalla de la lista de precios.

**Por qué importa:** en el teléfono hay que hacer zoom, no se puede copiar ni buscar, Google no lo lee y cada cambio de precio obliga a diseñar la imagen de nuevo.

**Qué pedir:**

```
Convierte el menú en texto HTML, agrupado por categorías, con nombre, descripción corta y precio de cada plato. Guarda los platos en una lista de datos separada del diseño para que pueda editar precios sin tocar el resto. Aquí está el menú: [PEGA TU MENÚ EN TEXTO].
```

Tienes el prompt completo en [menú de restaurante fácil de editar](/prompts/restaurantes/menu-restaurante-editable).

## 5. Se ve bien en la computadora y mal en el teléfono

**Qué pasa:** muchas personas revisan su web en la pantalla grande de la herramienta y la publican. En el teléfono, el texto es diminuto, las columnas no caben, una tabla se sale por la derecha o el botón principal queda debajo de una foto enorme.

**Cómo detectarlo:** abre la web en tu teléfono y recórrela entera. Si en algún momento puedes desplazar la página en horizontal, hay algo que se sale.

**Qué pedir:**

```
Revisa el diseño en una pantalla de 360 píxeles de ancho. Nada debe salirse por los lados ni obligar a desplazar en horizontal. El texto del cuerpo debe tener al menos 16 píxeles, los botones al menos 44 píxeles de alto y la acción principal debe verse sin desplazar. Las tablas anchas deben poder desplazarse dentro de su propio recuadro.
```

## 6. Demasiadas cosas en la portada

**Qué pasa:** la portada intenta decirlo todo: eslogan, carrusel de fotos, tres botones, iconos de redes, un vídeo, una oferta y un formulario de suscripción.

**Por qué importa:** cuando hay muchas opciones, el cliente no elige ninguna. La portada tiene un solo trabajo: decir qué haces y dónde, y llevar a la acción principal.

**Qué pedir:**

```
Simplifica la primera pantalla. Deja solo: un titular de máximo 8 palabras que diga qué hacemos y dónde, una línea de apoyo con un dato concreto, el botón principal «[ACCIÓN]» y un botón secundario. Mueve el resto de elementos más abajo o elimínalos.
```

Los prompts de portada de Webpresario están pensados para esto, por ejemplo la [portada de una barbería con botón de reserva](/prompts/barberias/portada-barberia).

## 7. Fotos de banco de imágenes (o generadas) que no son tu negocio

**Qué pasa:** la web se llena de fotos genéricas de personas sonriendo, platos perfectos o casas de lujo que no tienen nada que ver con tu negocio. A veces son imágenes generadas por IA, con detalles raros que los clientes notan.

**Por qué importa:** el cliente quiere ver tu local, tu comida, tus trabajos, tu cara. Las fotos genéricas transmiten que no hay nada real que mostrar.

**Qué hacer:** sustitúyelas por fotos tuyas, aunque sean del teléfono. Con luz natural y un fondo ordenado bastan. Mientras no las tengas, es mejor un marcador neutro que una foto falsa.

**Qué pedir:**

```
Sustituye todas las imágenes por marcadores neutros con el texto de qué foto va en cada lugar (por ejemplo «Foto: fachada del local»). Añade a cada una un texto alternativo descriptivo.
```

## 8. La web tarda en cargar

**Qué pasa:** fotos sin comprimir de varios megas, vídeos de fondo, fuentes tipográficas de más, efectos de animación y librerías que no hacen falta.

**Por qué importa:** muchos clientes llegan desde el teléfono, en la calle, con datos móviles. Si la página tarda, se van antes de ver nada.

**Cómo detectarlo:** analiza tu web con PageSpeed Insights (gratuito, de Google) en la versión móvil, y ábrela tú mismo con datos móviles.

**Qué pedir:**

```
Optimiza la página para que cargue rápido en móviles: elimina vídeos de fondo y animaciones de entrada, usa imágenes en formato WebP con el tamaño justo, carga diferida para las imágenes que no se ven al principio y no más de dos familias tipográficas.
```

## 9. Textos en inglés mezclados o español «traducido»

**Qué pasa:** botones como «Submit», «Learn more» o «Book now»; mensajes de error del formulario en inglés; frases que suenan a traducción literal («Contáctenos hoy para todas sus necesidades de plomería»).

**Qué pedir:**

```
Revisa todos los textos visibles, incluidos botones, etiquetas del formulario, mensajes de error y de confirmación, y textos alternativos de imágenes. Todo debe estar en español natural, como hablaría el dueño de un negocio con sus clientes, con tildes y eñes correctas. Evita frases que suenen a traducción.
```

Y después léelo tú en voz alta. Si una frase no la dirías nunca a un cliente, cámbiala.

## 10. El formulario no envía a ninguna parte

**Qué pasa:** la IA crea un formulario precioso que, al pulsar «Enviar», muestra un mensaje de gracias… y el mensaje no llega a nadie. Muchas herramientas generan el diseño del formulario, pero el envío real necesita conectarse a un correo o a un servicio de formularios.

**Cómo detectarlo:** envíate un mensaje de prueba y comprueba que llega a tu correo.

**Qué hacer:** pide a la herramienta que te explique cómo conectar el formulario a un servicio de envío, o sustitúyelo por botones directos de WhatsApp y llamada, que no necesitan conexión. Para muchos negocios locales, un botón de WhatsApp con mensaje preescrito funciona mejor que un formulario.

**Qué pedir:**

```
Explícame paso a paso cómo hacer que este formulario envíe los mensajes a [MI CORREO]. Si no es posible desde aquí, sustitúyelo por un botón que abra WhatsApp con un mensaje que incluya los datos que escriba la persona.
```

## 11. Datos distintos en la web, en Google y en las redes

**Qué pasa:** la web dice que abres a las 9, Google dice que a las 10 y tu Instagram tiene un teléfono viejo.

**Por qué importa:** el cliente no sabe qué creer, y si llega a una hora equivocada no vuelve. Además, Google muestra tu horario y tu teléfono a partir de tu Perfil de Empresa: si no coincide con la web, uno de los dos está engañando al cliente.

**Qué hacer:** decide cuál es el dato correcto y cámbialo en todos los lugares el mismo día: web, Perfil de Empresa en Google, redes sociales, WhatsApp Business, directorios donde aparezcas.

## 12. Nadie contesta lo que la web genera

**Qué pasa:** este no es un error de la web, pero es el que más dinero cuesta. La web funciona, los clientes escriben y llaman… y nadie responde a tiempo porque estás cocinando, en un tejado o con un cliente en la silla.

**Por qué importa:** quien escribe a un negocio local suele escribir también a otros. El primero que responde suele quedarse con el cliente.

**Qué hacer:**

- Configura en WhatsApp Business un mensaje de bienvenida y otro de ausencia con tu horario y el tiempo en que sueles responder.
- Revisa mensajes y llamadas perdidas en momentos fijos del día.
- Si se te escapan muchos, plantéate un sistema que conteste por ti los primeros minutos, recoja los datos del cliente y te pase la conversación.

## Una revisión final antes de publicar

Cuando hayas corregido lo anterior, pide a la herramienta esta revisión general y luego compruébala tú:

```
Haz una revisión final de la página y dime:
1. Qué datos quedaron entre corchetes o parecen inventados.
2. Qué enlaces y botones hay y a dónde lleva cada uno.
3. Si hay algún texto en inglés.
4. Si algún elemento se sale de la pantalla en 360 píxeles de ancho.
5. Si alguna imagen no tiene texto alternativo.
No cambies nada todavía; solo dame la lista.
```

Pedirle que no cambie nada evita que «arregle» cosas que estaban bien.

## Preguntas frecuentes

### ¿Estos errores son culpa de la herramienta?

En parte. Las herramientas tienden a rellenar huecos y a priorizar lo vistoso. Pero casi todos estos errores se evitan con un prompt que dé los datos, fije el orden de las secciones y prohíba inventar. En [cómo escribir un prompt para crear una página web](/guias/como-escribir-un-prompt-para-crear-una-pagina-web) explicamos cómo.

### ¿Es mejor corregir la web que tengo o empezar de nuevo?

Si la estructura es buena y fallan detalles (textos, botones, fotos), corrige. Si la estructura no funciona (la portada no dice qué haces, falta la acción principal, las secciones están desordenadas), suele ser más rápido rehacerla con un prompt completo. Puedes usar uno de los [prompts por tipo de negocio](/prompts) como punto de partida.

### ¿Cada cuánto debo revisar estos puntos?

Haz la revisión completa antes de publicar y cada vez que hagas cambios grandes. Además, una revisión rápida cada mes: horario, precios, botones y fotos. La [lista de lo que debe tener la web de un negocio local](/guias/que-debe-tener-la-web-de-un-negocio-local) te sirve de guía.

---
title: "Cómo poner un botón de WhatsApp en tu página web (con mensaje predefinido)"
h1: "Cómo poner un botón de WhatsApp en la web de tu negocio, con mensaje predefinido"
description: "Cómo poner un botón de WhatsApp en tu web: formato oficial wa.me, mensaje predefinido, botón flotante, formulario que arma el mensaje y errores comunes."
date: "2026-12-08"
---

Para muchos negocios hispanos, WhatsApp es el canal donde de verdad se cierran las ventas: el pedido del restaurante, la cotización del techo, la cita en la barbería, la primera pregunta sobre una casa. Por eso, el botón más importante de la web suele ser el de WhatsApp. Si funciona bien, el cliente pasa de mirar a escribir con un toque. Si está mal hecho (abre otro número, no abre nada o llega un «Hola» suelto que obliga a cinco mensajes más), pierdes clientes sin enterarte.

Esta guía explica cómo crear el enlace correcto según el formato oficial de WhatsApp, cómo hacer que el mensaje llegue ya escrito, cómo poner el botón en la web (incluido el botón flotante), cómo construir un pequeño formulario que arme el mensaje completo, qué errores son los más frecuentes y qué hacer para que alguien conteste a tiempo. Sirve tanto si tu web la hiciste con IA como si la tienes desde hace años.

## Cómo funciona un enlace de WhatsApp

WhatsApp tiene una función llamada «clic para chatear» que permite abrir una conversación con un número sin tener que guardarlo en los contactos. Funciona con un enlace con este formato:

```
https://wa.me/NUMERO
```

Según la ayuda oficial de WhatsApp, el número debe ir **completo y en formato internacional**: con el código de país, y sin ceros iniciales, paréntesis, guiones, espacios ni el signo +.

Ejemplos con un número de Estados Unidos, (305) 555-0142:

| Forma de escribirlo | ¿Funciona? |
| --- | --- |
| `https://wa.me/13055550142` | Sí |
| `https://wa.me/+13055550142` | No (lleva +) |
| `https://wa.me/1-305-555-0142` | No (lleva guiones) |
| `https://wa.me/3055550142` | No (falta el código de país, 1) |

El código de país de Estados Unidos y Canadá es 1. Si tu número es de otro país, usa su código (52 para México, 57 para Colombia, 58 para Venezuela, 34 para España, por ejemplo) y quita el cero inicial del número nacional si lo tiene.

Cuando alguien toca el enlace desde el teléfono, se abre WhatsApp con la conversación. Desde una computadora, se abre WhatsApp Web o la aplicación de escritorio, si la tiene instalada.

## El mensaje predefinido

Un «Hola» suelto obliga a varias idas y vueltas: «Hola, ¿en qué te puedo ayudar?», «Quería saber el precio», «¿De qué servicio?»… Cada paso es una oportunidad de que el cliente se distraiga y no vuelva.

WhatsApp permite añadir un mensaje que aparece ya escrito en la caja de texto. El cliente solo tiene que tocar enviar (y puede cambiarlo antes, si quiere). El formato es:

```
https://wa.me/NUMERO?text=MENSAJE_CODIFICADO
```

El mensaje tiene que ir **codificado para URL**: los espacios se convierten en `%20`, las comas en `%2C`, y las letras con tilde y la eñe en códigos como `%C3%A1` (á) o `%C3%B1` (ñ). No hace falta hacerlo a mano. Pídeselo a tu herramienta de IA o usa la función de JavaScript `encodeURIComponent`, que lo hace automáticamente.

Por ejemplo, el mensaje «Hola, quiero hacer un pedido» queda así:

```
https://wa.me/13055550142?text=Hola%2C%20quiero%20hacer%20un%20pedido
```

### Mensajes que ahorran trabajo

Un buen mensaje predefinido hace dos cosas: le dice al cliente qué escribir y te da a ti la información para contestar rápido. Algunos ejemplos por tipo de negocio:

- **Restaurante:** «Hola, quiero hacer un pedido para [recoger / delivery]. Nombre: … Pedido: … Hora: …»
- **Contratista:** «Hola, necesito una cotización para [servicio]. Estoy en [ciudad / código postal]. Les mando fotos.»
- **Realtor:** «Hola, me interesa [comprar / vender] en [zona]. ¿Podemos hablar?»
- **Barbería:** «Hola, quiero reservar un [servicio] para el [día] por la [mañana / tarde].»
- **Desde una propiedad concreta:** «Hola, me interesa la casa de [zona] de [precio]. ¿Sigue disponible?»

Dos consejos:

1. **Que el mensaje identifique de dónde viene.** Si el botón de la web abre «Hola, vengo de la web…», sabrás qué conversaciones te trae la web. Es la forma más sencilla de medirla.
2. **Que no sea larguísimo.** Si el mensaje ocupa toda la pantalla, el cliente no lo lee. Dos o tres líneas bastan.
3. **Que suene a tu negocio.** Si tratas a tus clientes de usted, que el mensaje también lo haga; si tu barbería es informal, el mensaje puede serlo. El cliente lo va a enviar en su nombre, así que tiene que sonar natural en su boca, no como un formulario frío.

### Enlace sin número

Existe una variante sin número, `https://wa.me/?text=MENSAJE`, que abre WhatsApp y deja elegir a quién enviar el mensaje. No sirve para contactar con tu negocio, pero es útil para un botón de «Compartir con un amigo» (por ejemplo, compartir tu menú o una propiedad).

## Dónde poner el botón en la web

El botón de WhatsApp debe estar donde el cliente lo necesita, sin que tenga que buscarlo:

1. **En la portada**, como botón principal o secundario, según tu acción principal.
2. **Fijo en la parte inferior de la pantalla en el móvil**, para que esté siempre a mano mientras el cliente lee.
3. **Al final de las secciones clave**: después del menú, de los servicios, de cada propiedad.
4. **En la sección de contacto**, junto a la llamada y la dirección.

### El texto del botón

Que diga exactamente lo que hace: «Pedir por WhatsApp», «Escribir por WhatsApp», «Reservar por WhatsApp», «Pedir cotización por WhatsApp». Evita textos vagos como «Contáctanos» o un icono solo, sin texto: no todo el mundo reconoce el icono, y los lectores de pantalla necesitan un texto.

### El diseño del botón

- **Grande y fácil de tocar**: una referencia habitual es que mida al menos 44 píxeles de alto.
- **Con contraste suficiente** para leerse a pleno sol.
- **Con el icono de WhatsApp acompañando al texto**, si quieres, pero no sustituyéndolo.
- **Que no tape contenido importante**: el botón flotante no debe cubrir otros botones, el menú ni el texto legal del pie.

### Botón flotante: cómo pedírselo a la IA

Si tu web la haces con una herramienta de IA, pídelo así:

```
Añade un botón de WhatsApp fijo en la parte inferior de la pantalla en el móvil (oculto en computadora, donde ya hay botones en la portada). Texto: "Pedir por WhatsApp". Enlace: https://wa.me/[NÚMERO]?text= con el mensaje "[TU MENSAJE]" codificado para URL. Que mida al menos 44 px de alto, que tenga buen contraste, que no tape el pie de página y que se pueda usar con el teclado.
```

Si editas el código tú mismo, un botón básico es un enlace normal:

```html
<a href="https://wa.me/13055550142?text=Hola%2C%20quiero%20hacer%20un%20pedido"
   class="boton-whatsapp">Pedir por WhatsApp</a>
```

No necesitas plugins ni servicios externos para esto. Muchos plugins de «botón de WhatsApp» añaden código pesado, ventanas emergentes o rastreo que no hace falta.

## Un formulario que arma el mensaje completo

Para negocios donde los mensajes llegan incompletos (reservas sin día, pedidos sin hora, cotizaciones sin dirección), un pequeño formulario en la web resuelve el problema. El cliente elige o escribe unos pocos datos y, al tocar el botón, se abre WhatsApp con el mensaje completo ya escrito.

Lo importante es entender que **el formulario no envía nada a ningún servidor**. Solo arma el texto y abre WhatsApp. No necesitas configurar correos ni bases de datos, y no guardas datos de nadie en tu web.

### Ejemplo: reserva en una barbería

Campos:

1. Servicio (lista).
2. Barbero (lista, con «cualquiera»).
3. Día (selector de fecha que no permite los días cerrados).
4. Franja (mañana, mediodía, tarde).
5. Nombre.

Mensaje resultante:

> Hola, soy Carlos. Quiero reservar un fade con Luis el sábado por la mañana. ¿Hay hueco?

### Ejemplo: cotización de un contratista

Campos: servicio, código postal, qué está pasando, urgencia. Mensaje:

> Hola, necesito una cotización de reparación de aire acondicionado en el 33012. El aire enfría poco desde ayer. Es para esta semana. Les mando fotos.

### Cómo pedírselo a la IA

```
Crea una sección de reservas que funcione con WhatsApp, sin enviar nada a ningún servidor. Campos: [LISTA DE CAMPOS]. Al tocar "Reservar por WhatsApp", arma este mensaje con los datos elegidos: "[PLANTILLA DEL MENSAJE]", codifícalo con encodeURIComponent y abre https://wa.me/[NÚMERO]?text=MENSAJE. Debajo del botón, añade: "La cita queda confirmada cuando te respondamos por WhatsApp".
```

Tienes este formulario completo en el [prompt de reservas por WhatsApp para barberías](/prompts/barberias/reservas-whatsapp-barberia), y una versión para cotizaciones en el [prompt de cotización con fotos para contratistas](/prompts/contratistas/cotizacion-fotos-contratista).

### Si el formulario envía fotos

WhatsApp no permite adjuntar archivos desde un enlace `wa.me`. Si quieres fotos (para una cotización, por ejemplo), pon en el mensaje «Les mando fotos» para que el cliente las envíe en la conversación, o usa un formulario de verdad que suba las fotos a tu correo. No prometas en la web que las fotos se adjuntan solas si no es así.

## Errores más comunes

### El número está mal escrito

Es el fallo número uno: un + de más, un guion, el código de país que falta o un número viejo. El botón parece funcionar, pero abre una conversación con otro número o con ninguno. **Pruébalo siempre desde tu teléfono y desde el de otra persona** después de publicar y cada vez que cambies algo.

### El mensaje llega roto

Si el mensaje no está bien codificado, pueden aparecer símbolos raros en lugar de tildes, o cortarse en la primera coma o el primer «&». Usa `encodeURIComponent` o pídele a la IA que lo codifique, y revisa cómo llega el mensaje en el teléfono.

### El número de WhatsApp no coincide con el de la web

Si la web muestra un número para llamar y el botón de WhatsApp abre otro, el cliente se confunde. Si usas números distintos, explícalo («Llamadas: … / WhatsApp: …»). Lo ideal es que coincidan con los de tu Perfil de Empresa en Google.

### Botón tapando contenido

Un botón flotante enorme que tapa el menú, el formulario o el aviso legal molesta. Revisa la web en un teléfono pequeño.

### Ventana emergente de chat que se abre sola

Algunos plugins abren una ventana de «¿En qué podemos ayudarte?» al entrar. Interrumpe al cliente justo cuando iba a mirar el menú o los precios. Deja que el cliente decida cuándo escribir.

### Nadie contesta

El error más caro no está en la web. Una web bien hecha multiplica los mensajes, y un mensaje sin respuesta es un cliente que escribe al siguiente negocio. Lo vemos más abajo.

En [los errores más comunes al crear una web con IA](/guias/errores-al-crear-una-web-con-ia) tienes la petición exacta para revisar todos los enlaces de WhatsApp de tu web de una vez.

## WhatsApp Business: prepara la otra mitad

El botón de la web es la mitad del trabajo. La otra mitad está en la aplicación. Si usas WhatsApp para el negocio, la aplicación WhatsApp Business (gratuita) tiene herramientas pensadas para esto:

- **Perfil de empresa:** nombre, descripción, horario, dirección, web. Que coincidan con los de tu web y tu perfil de Google.
- **Mensaje de bienvenida:** se envía automáticamente cuando alguien te escribe por primera vez o después de un tiempo sin hablar. Úsalo para decir que recibiste el mensaje y cuándo sueles contestar.
- **Mensaje de ausencia:** se envía cuando escriben fuera de tu horario. Úsalo para indicar cuándo vas a responder y, si atiendes emergencias, cómo contactarte.
- **Respuestas rápidas:** textos guardados que insertas con un atajo. Ideales para el menú, los precios, la dirección, las zonas o la política de citas.
- **Etiquetas:** para organizar las conversaciones (pedido nuevo, cotización pendiente, cliente habitual).
- **Catálogo:** para mostrar productos o servicios con foto y precio dentro de WhatsApp.

### Ejemplos de mensajes automáticos

**Bienvenida:**

> ¡Hola! Gracias por escribir a [negocio]. Te respondemos en breve. Si quieres hacer un pedido, dinos qué te gustaría y a qué hora lo recoges.

**Ausencia:**

> Gracias por escribirnos. Ahora estamos cerrados; abrimos [día] a las [hora] y te respondemos en cuanto abramos. Nuestro horario: [horario].

Escribe el horario real. Si tu mensaje de ausencia dice que contestas a las 9 y contestas a las 11, el cliente lo nota.

## Contestar a tiempo

La rapidez de respuesta decide muchas ventas en WhatsApp. Quien escribe a un restaurante a la hora de la cena, a un plomero con una fuga o a una barbería para mañana suele escribir a varios a la vez, y se queda con el primero que responde bien. Algunas prácticas que ayudan:

1. **Momentos fijos para revisar mensajes**, aunque estés ocupado: cada hora, al terminar cada cliente, antes de cada servicio.
2. **Respuestas rápidas preparadas** para las preguntas de siempre.
3. **Una persona responsable** de WhatsApp en cada turno, si sois varios.
4. **Mensajes de bienvenida y ausencia** bien configurados, para que nadie se quede sin respuesta.
5. **Un sistema que conteste por ti** cuando el volumen supera lo que puedes atender: hay servicios que responden al instante, hacen las primeras preguntas y te pasan la conversación lista, para que no se te escape ningún cliente mientras trabajas.

## El botón según tu tipo de negocio

El mismo botón no sirve igual para todos. Algunas recomendaciones concretas:

### Restaurantes y food trucks

- **Botón principal:** «Pedir por WhatsApp», fijo abajo en el móvil.
- **Mensaje:** con espacio para nombre, pedido y hora de recogida o dirección de entrega.
- **Junto al menú:** un botón al final de cada categoría o un formulario sencillo donde el cliente marca los platos y se arma el pedido.
- **Food truck:** un segundo botón «¿Dónde están hoy?» que abra WhatsApp con esa pregunta, si no publicas la ubicación diaria en la web.
- **Hora punta:** prepara respuestas rápidas con el tiempo de espera estimado («Tu pedido estará en unos 20 minutos») y úsalas solo si es verdad.

### Contratistas y servicios a domicilio

- **Botón principal:** muchas veces es «Llamar ahora»; WhatsApp va como segundo botón, sobre todo para cotizaciones.
- **Mensaje:** servicio, código postal y una frase sobre el problema, más «Les mando fotos».
- **Emergencias:** si atiendes emergencias, que el mensaje de ausencia diga cómo contactarte en ese horario. Si no las atiendes, dilo con claridad para que el cliente busque ayuda en otro lado.
- **Fotos:** pide en el mensaje que el cliente mande fotos y vídeo cortos del problema; te ahorran visitas.

### Realtors

- **Botón en cada propiedad:** «Preguntar por esta casa», con la zona y el precio en el mensaje.
- **Botón general:** «Escribir por WhatsApp», con una pregunta inicial («Me interesa comprar / vender en…»).
- **Publicidad regulada:** en Florida, el nombre con licencia de la corredora debe ir junto a tus datos de contacto en la web, también junto a los botones de WhatsApp. Lo explicamos en la [guía de webs para realtors en Florida](/guias/pagina-web-realtor-florida-con-ia).

### Barberías y salones

- **Botón principal:** «Reservar por WhatsApp», con formulario que arme servicio, día y franja.
- **Confirmación clara:** «La cita queda confirmada cuando te respondamos».
- **Recordatorio:** una respuesta rápida preparada para recordar la cita el día antes.

## Si tu web ya existe

No hace falta rehacer la web para añadir el botón. Según cómo esté hecha:

- **Web hecha con una herramienta de IA:** pide el cambio en la misma herramienta con el texto del apartado «Botón flotante: cómo pedírselo a la IA». Revisa después que no haya cambiado otras partes.
- **Web hecha con un constructor de páginas o un gestor de contenidos:** casi todos permiten añadir un botón con un enlace. Pon el enlace `https://wa.me/…` en el botón que ya tienes o en uno nuevo. Para el botón flotante, algunos constructores tienen una opción propia; si usas una extensión, elige una ligera y revisa que no abra ventanas solas.
- **Web hecha a mano o por un desarrollador:** pásale el enlace exacto y las indicaciones de diseño de esta guía. Es un cambio pequeño.

En todos los casos, el enlace es lo que importa: si el número y el mensaje están bien escritos, el botón funciona igual en cualquier web.

## WhatsApp fuera de la web: códigos QR y enlaces en redes

El mismo enlace sirve en todas partes:

- **Código QR:** convierte el enlace `wa.me` (con su mensaje) en un código QR y ponlo en el mostrador, en las mesas, en el menú impreso, en el vehículo de trabajo, en las tarjetas o en el espejo de la barbería. El cliente lo escanea y escribe sin teclear tu número. WhatsApp Business también ofrece un enlace corto y un código QR propios desde las herramientas de la aplicación.
- **Redes sociales:** pon el enlace en la biografía de Instagram, TikTok o Facebook, con un mensaje distinto («Hola, vengo de Instagram…») para saber de dónde llega cada cliente.
- **Perfil de Empresa en Google:** si tu categoría lo permite, añade el enlace en los enlaces de pedido o de reserva, y asegúrate de que el número de teléfono coincide.
- **Correos y facturas:** un enlace «Escríbenos por WhatsApp» al final de cada correo o factura facilita que el cliente vuelva.

Un consejo práctico: guarda en una nota todos los enlaces que uses, cada uno con su mensaje y dónde está puesto. Si algún día cambias de número, sabrás exactamente qué tienes que actualizar.

## Privacidad y buenas prácticas

- **No pidas datos sensibles por WhatsApp** a través del formulario de la web: números de tarjeta, documentos de identidad, contraseñas. Si necesitas cobrar, usa un medio de pago adecuado.
- **Explica en tu política de privacidad** que, si el cliente te escribe por WhatsApp, la conversación queda en WhatsApp y la usas solo para atenderle.
- **No añadas a nadie a listas de difusión** sin su permiso. Si envías promociones, que el cliente las haya pedido y que pueda dejar de recibirlas.
- **Tu número oficial, visible.** Publica en la web cuál es tu único número oficial de WhatsApp. Ayuda a que tus clientes reconozcan a quien intente hacerse pasar por tu negocio. Lo explicamos en la [guía de protección contra el fraude con IA](/guias/proteccion-fraude-ia-pequenos-negocios-guia).

## Cómo probar el botón en cinco minutos

Antes de dar la web por terminada, y cada vez que cambies algo:

1. **Desde tu teléfono,** con datos móviles (no solo con el wifi del negocio), abre la web y toca el botón de WhatsApp. Comprueba que se abre la conversación con el número correcto, que el nombre del negocio aparece arriba y que el mensaje llega completo, con tildes y eñes.
2. **Desde el teléfono de otra persona,** que no tenga tu número guardado. Así ves lo que ve un cliente nuevo.
3. **Desde una computadora,** para ver qué ocurre si la persona no tiene WhatsApp en ella.
4. **Prueba el formulario,** si lo tienes: elige opciones distintas y comprueba que el mensaje cambia en consecuencia y que no faltan datos.
5. **Envía el mensaje de prueba** y comprueba que te llega el mensaje de bienvenida o de ausencia de WhatsApp Business, según la hora.

Si algo falla, pide a tu herramienta de IA: «Revisa todos los enlaces de WhatsApp de la página. Deben usar https://wa.me/[NÚMERO] con este número exacto y el mensaje codificado con encodeURIComponent. Dime cuántos enlaces hay y dónde está cada uno».

## Lista de revisión

- [ ] El enlace usa `https://wa.me/` y el número completo con código de país, solo dígitos.
- [ ] El mensaje predefinido llega bien escrito, con tildes y eñes.
- [ ] El mensaje identifica que viene de la web.
- [ ] El botón dice lo que hace, en texto.
- [ ] En el móvil, el botón está siempre a mano y no tapa contenido.
- [ ] Probado desde dos teléfonos distintos.
- [ ] El número coincide con el de tu perfil de Google y tus redes.
- [ ] WhatsApp Business tiene perfil, bienvenida, ausencia y respuestas rápidas.
- [ ] Hay una persona y un horario para contestar.

## Preguntas frecuentes

### ¿Necesito WhatsApp Business o sirve el WhatsApp normal?

Los enlaces `wa.me` funcionan con los dos. Pero para un negocio, WhatsApp Business es más práctico: perfil de empresa, mensajes automáticos, respuestas rápidas, etiquetas y catálogo, sin costo para la aplicación.

### ¿Puedo poner varios números (uno por barbero o por departamento)?

Sí. Cada botón puede llevar a un número distinto. Explica bien cuál es cuál («Reservas con Luis», «Cotizaciones de techos») y asegúrate de que cada número tiene a alguien que conteste.

### ¿El botón funciona en computadora?

Sí. En computadora, el enlace abre WhatsApp Web o la aplicación de escritorio si la persona la tiene. Si no tiene WhatsApp en la computadora, verá instrucciones para abrirlo. Por eso conviene mostrar también el número escrito, para quien prefiera llamar o escribir desde el teléfono.

### ¿Puedo cobrar por WhatsApp?

WhatsApp sirve para recibir el pedido y confirmar los detalles, pero para cobrar usa un medio de pago adecuado: en el local, al entregar, o con un enlace de pago de un procesador conocido. Nunca pidas a los clientes que te manden datos de su tarjeta por mensaje, y avísales de que tu negocio nunca les pedirá esos datos por WhatsApp: así reconocerán a quien intente suplantarte.

### ¿Puedo saber cuántos clientes vienen del botón?

La forma más sencilla es el mensaje predefinido que menciona la web. Si tu web usa una herramienta de analítica, también puedes contar los clics en el botón; si lo haces, menciónalo en tu política de privacidad.

### ¿Qué hago si cambio de número?

Actualiza el número en todos los lugares el mismo día: los botones de la web, los códigos QR impresos, las biografías de las redes, el Perfil de Empresa en Google y las firmas de correo. Si guardaste una nota con todos tus enlaces, como recomendamos más arriba, sabrás exactamente qué cambiar. Si puedes, mantén el número antiguo activo un tiempo con un mensaje de ausencia que indique el nuevo.

### ¿Es mejor un formulario o WhatsApp?

Para muchos negocios locales hispanos, WhatsApp funciona mejor porque es donde el cliente ya está y la respuesta es inmediata. Un formulario tiene sentido cuando necesitas información ordenada o archivos (como fotos para una cotización) y tienes a alguien que revise el correo. Lo ideal es ofrecer los dos y dejar que el cliente elija.

## Resumen

1. Usa el formato oficial: `https://wa.me/` y el número completo con código de país, solo dígitos.
2. Añade un mensaje predefinido corto, codificado para URL, que diga de dónde viene.
3. Pon el botón en la portada, fijo en el móvil y al final de las secciones clave, con un texto claro.
4. Si los mensajes llegan incompletos, usa un formulario que arme el mensaje sin enviar datos a ningún servidor.
5. Prueba el botón desde varios teléfonos.
6. Prepara WhatsApp Business y organiza quién contesta y cuándo.

Si todavía estás creando tu web, todos los [prompts de Webpresario](/prompts) incluyen el botón de WhatsApp con el formato correcto.

## Fuentes

- WhatsApp. [Cómo usar la función de clic para chatear](https://whatsapp.com/faq/en/general/26000030).

---
title: "Formulario de contacto o cotización para tu web hecho con IA"
h1: "Formulario de contacto o de cotización para tu web: cómo hacerlo con IA para que funcione de verdad"
description: "Qué campos pedir, prompt listo para copiar, cómo evitar el spam, qué decir sobre privacidad y cómo comprobar que el formulario de tu web hecho con IA funciona."
date: "2026-12-10"
---

Un formulario de contacto parece la parte más sencilla de una web. Le pides a la IA «pon un formulario de contacto», aparece una caja bonita con nombre, correo y mensaje, y das el trabajo por terminado. Semanas después descubres que nadie te ha escrito. O peor: que sí te escribieron, pero los mensajes nunca llegaron, porque el formulario no estaba conectado a nada. O que llegan cuarenta mensajes al día, todos de robots que venden posicionamiento web en inglés.

Esta guía explica cómo hacer un formulario de contacto o de cotización **que funcione de verdad** en la web de tu negocio, aunque la hayas creado con inteligencia artificial y no seas técnico. Vas a encontrar:

- Cómo funciona un formulario por dentro, en lenguaje sencillo, para que entiendas por qué tantos formularios hechos con IA no envían nada.
- **Qué campos pedir** según tu tipo de negocio, y cuáles no pedir nunca.
- Un **prompt completo listo para copiar**, con variantes para restaurantes, contratistas, realtors y barberías.
- Cómo **protegerte del spam** sin complicarle la vida al cliente.
- Qué decir sobre **privacidad** y qué normas conviene conocer si tu negocio está en Florida.
- Una **lista de pruebas** para comprobar que todo funciona antes de publicar, y una rutina para responder a tiempo.

Si lo que buscas es que el cliente te escriba directamente por WhatsApp, con un mensaje que ya llega escrito, eso lo explicamos en la guía del [botón de WhatsApp para tu página web](/guias/boton-whatsapp-pagina-web). Allí también hay un formulario sencillo que solo arma el texto y abre WhatsApp, sin enviar datos a ningún lado. Esta guía trata del otro caso: el formulario que **envía** la información a tu correo o a un servicio, para que la tengas ordenada y puedas responder con calma.

## ¿Formulario, WhatsApp o los dos?

Antes de construir nada, decide qué necesitas. No todos los negocios necesitan un formulario.

| Situación | Lo que mejor funciona | Por qué |
|---|---|---|
| Pedidos rápidos, reservas del día, preguntas cortas | WhatsApp y llamada | El cliente quiere respuesta inmediata y ya usa WhatsApp |
| Cotizaciones con fotos, medidas o direcciones | Formulario de cotización | Recibes todo ordenado y puedes preparar el precio antes de llamar |
| Clientes que escriben fuera de horario | Formulario más WhatsApp | El formulario no se pierde entre chats personales |
| Consultas que necesitan dejar constancia | Formulario con copia al cliente | Tienes un registro con fecha de lo que pidió |
| Negocios con varias personas atendiendo | Formulario que llega a un correo compartido | Nadie depende del teléfono de una sola persona |

La recomendación para la mayoría de los negocios locales hispanos es **ofrecer las dos vías** y dejar que el cliente elija: botón de WhatsApp y botón de llamada arriba, y formulario para quien prefiere escribir con calma o necesita mandar fotos. Lo que no conviene es esconder el teléfono y dejar **solo** el formulario: muchos clientes no lo van a llenar.

## Cómo funciona un formulario por dentro (y por qué tantos no envían nada)

Un formulario tiene dos partes, y la IA suele hacer bien solo la primera.

**La parte visible** son las cajas donde el cliente escribe, el botón «Enviar» y los mensajes de error. Esto lo genera cualquier herramienta de IA en segundos.

**La parte invisible** es el destino: algo tiene que recibir los datos cuando el cliente toca «Enviar», guardarlos o reenviarlos a tu correo, y avisarte. Una página web por sí sola **no puede mandar correos**. Necesita un servicio o un servidor que lo haga.

Cuando le pides a la IA «haz un formulario de contacto» sin decir a dónde van los datos, pasa una de estas tres cosas:

1. El formulario **no tiene destino**. El cliente toca «Enviar», ve un mensaje de «¡Gracias!» y los datos se pierden. Es el error más grave y el más común, porque el negocio nunca se entera.
2. El formulario usa un enlace `mailto:`, que abre el programa de correo del cliente. En muchos teléfonos no hay uno configurado y no pasa nada al tocar el botón.
3. La IA inventa un código de servidor que tu hosting no puede ejecutar.

### Las opciones para el destino

No necesitas programar para resolver la parte invisible. Estas son las vías más habituales; cada una tiene planes y condiciones distintas, así que revisa la página oficial de la que elijas antes de decidir:

- **El formulario integrado de tu creador de webs.** Si hiciste la web con una plataforma que incluye su propio bloque de formulario (muchos creadores de webs con IA lo tienen), úsalo. Los mensajes llegan al panel y a tu correo sin configurar nada más. Es la opción más sencilla.
- **La función de formularios de tu hosting.** Algunos servicios de alojamiento detectan los formularios de tu web y guardan los envíos en su panel. Se activa con un atributo en el código, que la IA puede añadir si le dices qué hosting usas.
- **Un servicio de formularios.** Son empresas que te dan una dirección a la que el formulario envía los datos, y ellas te los reenvían por correo. Solo hay que pegar esa dirección en el código.
- **Un formulario de Google Forms o similar incrustado.** Funciona y guarda todo en una hoja de cálculo, pero se ve distinto al resto de tu web y en el móvil a veces queda incómodo.

Si no sabes qué hosting tienes o cómo publicaste la web, repasa la guía de [dominio, hosting y cómo publicar tu web hecha con IA](/guias/dominio-hosting-publicar-web-hecha-con-ia). Saber dónde está tu web te dice qué opción tienes más a mano.

Una regla de seguridad que la IA a veces olvida: **nunca pegues contraseñas, claves secretas ni la clave privada de un servicio dentro del código de la página**. El código de una web lo puede ver cualquiera que la visite. Los servicios de formularios y de verificación anti-spam suelen darte dos claves, una pública (que sí va en la página) y una secreta (que solo va en el panel del servicio o en el servidor). Si la IA te pide la secreta para ponerla en el HTML, no lo hagas.

## Qué campos pedir: menos es más

Cada campo que añades es una razón más para que el cliente abandone. Pero cada campo que falta es una llamada extra para preguntar lo que no pusiste. El equilibrio es pedir **lo mínimo para poder responder bien**.

### Los campos básicos de cualquier formulario

1. **Nombre.** Obligatorio. Un solo campo, no «nombre» y «apellido» por separado: muchas personas hispanas tienen dos apellidos o nombres compuestos que no encajan en dos cajas.
2. **Teléfono.** Obligatorio para casi todos los negocios locales. Usa un campo de tipo teléfono para que el móvil muestre el teclado numérico.
3. **Correo electrónico.** Opcional, salvo que vayas a responder por correo. Muchos clientes prefieren que los llamen o les escriban por WhatsApp.
4. **¿Cómo prefiere que le respondamos?** Llamada, WhatsApp o correo. Es un campo pequeño que evita llamar a quien no quiere hablar por teléfono.
5. **Mensaje o «¿En qué podemos ayudarle?».** Obligatorio, con un ejemplo dentro del campo para orientar («Ej.: Quiero cotizar la instalación de un aire de 2 toneladas en una casa en Kendall»).

Con estos cinco campos tienes un formulario de contacto completo.

### Los campos extra de un formulario de cotización

Un formulario de cotización pide más porque su objetivo es que puedas preparar un precio o filtrar antes de visitar. Elige solo los que necesites:

- **Servicio:** una lista con tus servicios reales, más «Otro».
- **Zona o código postal:** para saber si trabajas allí. Si no estás seguro de rechazar a alguien, muestra un aviso amable en lugar de bloquear el envío.
- **Urgencia:** «Es una emergencia», «Esta semana», «Solo estoy comparando precios».
- **Fotos:** hasta tres, opcional. Para contratistas es el campo que más ahorra visitas.
- **Fecha deseada:** para eventos, catering, mudanzas o citas.
- **Mejor horario para llamarle:** mañana, tarde o noche.

### Campos por tipo de negocio

| Negocio | Campos clave además de los básicos | Lo que no hace falta pedir |
|---|---|---|
| Restaurante (eventos y catering) | Fecha, número de personas, tipo de evento, restricciones alimentarias | Dirección completa en el primer contacto |
| Contratista | Servicio, código postal, urgencia, fotos, horario para llamar | Presupuesto del cliente (asusta y no ayuda) |
| Realtor | Comprar, vender o alquilar; zona; plazo; si ya tiene preaprobación | Ingresos, estado migratorio, número de seguro social |
| Barbería o salón | Servicio, día y franja, barbero preferido | Correo (casi siempre basta WhatsApp) |

Para un realtor hay un cuidado adicional: las preguntas del formulario no deben dar a entender preferencias sobre quién puede comprar o alquilar según características protegidas por la ley federal de vivienda justa. La guía de [página web para realtors en Florida](/guias/pagina-web-realtor-florida-con-ia) explica qué exige la ley para la web de un agente.

### Lo que nunca debes pedir en un formulario web

- **Números de seguro social, ITIN, licencias de conducir o pasaportes.**
- **Números de tarjeta de crédito o de cuenta bancaria.** Si necesitas cobrar, usa una plataforma de pagos hecha para eso.
- **Contraseñas** de ningún tipo.
- **Información médica**, salvo que tu negocio esté preparado para tratarla según las normas que le apliquen.
- **Estado migratorio.**

No solo es una cuestión de confianza: cuanto más sensible es lo que recoges, más responsabilidades tienes si esos datos se filtran. Lo vemos en la sección de privacidad.

## Los mensajes que ve el cliente

Un formulario no termina en el botón. Hay cuatro mensajes que la IA suele dejar en inglés, genéricos o falsos, y que conviene escribir tú.

### El botón

No uses «Enviar» ni, menos aún, «Submit». Usa un verbo que diga lo que el cliente consigue: **«Pedir mi cotización»**, **«Solicitar cita»**, **«Enviar consulta»**, **«Quiero que me llamen»**.

### Los errores

Cada error debe aparecer **debajo del campo que falla**, en español, diciendo cómo corregirlo:

- «Escriba su nombre.»
- «Escriba un teléfono de 10 dígitos, por ejemplo 305 555 0142.»
- «Ese correo parece incompleto. Revise que tenga @ y un punto.»
- «La foto es muy pesada. Suba una de menos de [TAMAÑO] o envíela por WhatsApp.»

Nunca borres lo que el cliente ya escribió cuando aparece un error. Es la forma más rápida de que abandone.

### La confirmación en pantalla

El mensaje que aparece después de enviar es una promesa. Tiene que ser **real**:

> «Recibimos su solicitud, [NOMBRE]. Le responderemos [PLAZO QUE DE VERDAD PUEDAS CUMPLIR: hoy antes de las 6 p. m. / el siguiente día hábil]. Si es urgente, llámenos al [TELÉFONO] o escríbanos por WhatsApp.»

No prometas «en minutos» si atiendes desde una obra. Un plazo honesto y cumplido genera más confianza que uno rápido que no cumples.

### El correo automático al cliente (opcional)

Si el formulario pide correo y tu servicio lo permite, una copia automática ayuda al cliente a recordar que te escribió:

```
Asunto: Recibimos su solicitud – [NEGOCIO]

Hola, [NOMBRE]:

Gracias por escribirnos. Recibimos su solicitud de [SERVICIO] y le responderemos [PLAZO].

Esto es lo que nos envió:
[RESUMEN DE LOS DATOS]

Si necesita algo antes, llámenos al [TELÉFONO] o escríbanos por WhatsApp al [NÚMERO].

[NEGOCIO]
[DIRECCIÓN O ZONA DE SERVICIO]
```

Este correo es transaccional: responde a algo que el cliente pidió. No lo conviertas en publicidad con ofertas y promociones; eso cambia las reglas, como veremos.

## Prompt para crear tu formulario con IA (listo para copiar)

Este prompt está pensado para pegarlo en la herramienta con la que creaste tu web. Rellena los corchetes y borra las líneas que no apliquen.

```
Actúa como desarrollador web con experiencia en negocios locales. Crea una sección de contacto para la web de mi negocio, [NEGOCIO], un [TIPO DE NEGOCIO] en [CIUDAD O ZONA].

ESTRUCTURA
- Arriba de la sección: un titular «[¿Necesita una cotización? / Escríbanos]» y una frase con el plazo real de respuesta: [PLAZO].
- Dos botones grandes antes del formulario: «Llamar» (tel:[TELÉFONO]) y «Escribir por WhatsApp» (https://wa.me/[NÚMERO CON CÓDIGO DE PAÍS]).
- Debajo, el formulario.

CAMPOS (en este orden)
1. Nombre completo (obligatorio, un solo campo).
2. Teléfono (obligatorio, tipo tel, autocompletado de teléfono).
3. Correo electrónico (opcional, tipo email).
4. ¿Cómo prefiere que le respondamos? Llamada / WhatsApp / Correo.
5. [CAMPOS EXTRA DE MI NEGOCIO: servicio (lista: [SERVICIOS] y «Otro»), código postal, urgencia, fecha, número de personas, fotos (hasta 3, opcional)...]
6. Mensaje (obligatorio), con este ejemplo dentro del campo: «[EJEMPLO REALISTA DE MI NEGOCIO]».
7. Casilla OPCIONAL y desmarcada: «Quiero recibir ofertas y novedades de [NEGOCIO]». Si no la marco, solo se usan mis datos para responder.

ENVÍO
- Los datos se envían a [DESTINO: el formulario integrado de mi plataforma / la dirección de mi servicio de formularios: URL / la función de formularios de mi hosting: NOMBRE]. Si no sabes cómo conectarlo, déjalo indicado con un comentario claro y NO muestres un mensaje de éxito falso.
- No uses mailto.
- No pongas en el código ninguna clave secreta ni contraseña.

PROTECCIÓN CONTRA SPAM
- Añade un campo trampa oculto (honeypot) que las personas no ven y los robots rellenan; si viene relleno, descarta el envío sin avisar.
- [Si mi servicio lo admite: añade una verificación anti-spam invisible o de un clic, con la clave pública que te daré: CLAVE PÚBLICA.]
- No muestres mi correo electrónico en texto dentro de la página.

MENSAJES
- Botón: «[Pedir mi cotización / Enviar consulta]».
- Errores en español, debajo de cada campo, diciendo cómo corregirlos. No borres lo que la persona ya escribió.
- Mientras se envía, el botón dice «Enviando…» y no se puede tocar dos veces.
- Después de enviar: «Recibimos su solicitud. Le responderemos [PLAZO]. Si es urgente, llámenos al [TELÉFONO].»
- Si el envío falla: «No pudimos enviar su solicitud. Llámenos al [TELÉFONO] o escríbanos por WhatsApp.»

PRIVACIDAD Y ACCESIBILIDAD
- Debajo del botón: «Usamos sus datos solo para responder a esta solicitud. Más información en nuestra [política de privacidad](/privacidad).»
- Cada campo con su etiqueta visible encima (no solo texto dentro del campo).
- Se puede llenar con el teclado, con buen contraste y con letra de al menos 16 px en el móvil para que no haga zoom.
- Todo en español, con tildes y eñes correctas.

No inventes datos de mi negocio. Lo que no sepas, déjalo entre corchetes.
```

### Por qué el prompt pide cada cosa

- **Botones de llamada y WhatsApp antes del formulario:** quien tiene prisa no debería tener que llenar nada.
- **«No muestres un mensaje de éxito falso»:** es la frase que evita el error más grave, el formulario que dice «gracias» y no envía nada.
- **«No uses mailto»:** por lo que explicamos antes, en muchos teléfonos no funciona.
- **Casilla de ofertas desmarcada y opcional:** separa responder a una consulta de enviar publicidad. Es más honesto y te protege, como veremos en privacidad.
- **Etiquetas visibles y letra de 16 px:** las etiquetas que desaparecen al escribir confunden, y en algunos teléfonos una letra más pequeña hace que la pantalla se acerque sola al tocar el campo.
- **«Enviando…» y no tocar dos veces:** evita recibir la misma solicitud repetida.

### Variantes por sector

En Webpresario ya tienes prompts específicos que incluyen formularios o contacto pensados para cada tipo de negocio. Puedes usarlos como base y añadir las partes de envío, spam y privacidad del prompt general:

- Contratistas: el [prompt de formulario de cotización con fotos](/prompts/contratistas/cotizacion-fotos-contratista) pide código postal, urgencia y fotos.
- Realtors: el [prompt para agendar una cita con un realtor](/prompts/inmobiliarias/agendar-cita-realtor).
- Barberías y salones: el [prompt de reservas por WhatsApp para barberías](/prompts/barberias/reservas-whatsapp-barberia), si prefieres que la reserva termine en WhatsApp.
- Restaurantes: el [prompt de contacto y WhatsApp para restaurantes](/prompts/restaurantes/contacto-whatsapp-restaurante), al que puedes añadir un formulario de eventos y catering.

Si nunca has escrito un prompt largo, la guía de [cómo escribir un prompt para crear una página web](/guias/como-escribir-un-prompt-para-crear-una-pagina-web) explica la lógica de dar contexto, reglas y formato.

## Cómo protegerte del spam

En cuanto tu formulario esté publicado, los robots lo van a encontrar. Es normal. El objetivo no es eliminar el spam al cien por cien, sino reducirlo a algo manejable **sin poner obstáculos a los clientes reales**.

### Capa 1: el campo trampa (honeypot)

Es un campo oculto que las personas no ven, pero que muchos robots rellenan porque llenan todo lo que encuentran. Si llega relleno, el envío se descarta. Es invisible para el cliente y frena una buena parte del spam más básico. El prompt de arriba ya lo incluye.

Un detalle: el campo trampa tiene que estar oculto de forma que los lectores de pantalla tampoco lo anuncien a las personas ciegas, y no debe poder alcanzarse con la tecla de tabulación. Pídeselo a la IA con esas palabras.

### Capa 2: la verificación anti-spam

Son los sistemas que comprueban si quien envía es una persona: las casillas «No soy un robot», los desafíos invisibles que analizan el comportamiento o las comprobaciones de un clic. Google, Cloudflare y otras empresas ofrecen servicios de este tipo; cada uno tiene sus condiciones y algunos tratan datos del visitante, así que menciónalos en tu política de privacidad si los usas.

Consejos:

- **Prefiere las verificaciones invisibles o de un clic.** Los acertijos de imágenes frustran a mucha gente, sobre todo en el móvil y a las personas mayores.
- **Activa la verificación solo si el campo trampa no basta.** Para muchos negocios pequeños, la primera capa y el filtro del servicio de formularios son suficientes.
- **Recuerda la regla de las claves:** la pública va en la página; la secreta, nunca.

### Capa 3: el filtro del servicio

La mayoría de los servicios de formularios y de las plataformas de creación de webs tienen su propio filtro de spam y una carpeta donde quedan los envíos sospechosos. Revísala de vez en cuando: a veces un cliente real cae ahí.

### Capa 4: no publicar tu correo en texto

Si tu correo aparece escrito en la página, los robots que recorren internet lo recogen y te llega spam directo, sin pasar por el formulario. Si quieres mostrar un correo, que sea uno genérico del negocio (por ejemplo, contacto@tunegocio.com) y no tu correo personal.

### Lo que no conviene hacer

- **Preguntas trampa difíciles** («¿Cuánto es la raíz cuadrada de 144?»). Molestan a los clientes y los robots modernos las resuelven.
- **Bloquear países enteros o todos los mensajes en inglés.** Puedes perder clientes reales.
- **Responder al spam.** Solo confirma que el correo está activo.

## Privacidad: qué decir y qué normas conocer

Cuando tu formulario recoge el nombre, el teléfono y el correo de una persona, estás tratando datos personales. Para un negocio pequeño que solo los usa para responder, las obligaciones son razonables, pero conviene hacerlo bien desde el principio.

### Lo mínimo que debe tener tu web

1. **Una línea junto al botón** que diga para qué usas los datos: «Usamos sus datos solo para responder a esta solicitud».
2. **Una página de política de privacidad** enlazada desde esa línea y desde el pie de la web, que explique en lenguaje claro qué datos recoges, para qué, con qué servicios los compartes (el servicio de formularios, el de verificación anti-spam, tu correo), cuánto tiempo los guardas y cómo puede pedirte alguien que los borres.
3. **Coherencia:** si la política dice que no compartes datos con nadie, pero usas un servicio de formularios, ya los estás compartiendo con ese proveedor. Dilo.

Puedes pedirle a la IA un borrador de política de privacidad con tus datos reales, pero **revísalo**: la IA tiende a copiar textos de grandes empresas que no reflejan lo que haces, y una política que describe prácticas que no tienes es engañosa. Si tu negocio maneja datos sensibles o tienes dudas, consulta a un abogado.

### Separar «responder» de «hacer publicidad»

Responder a quien te pidió una cotización no es lo mismo que mandarle ofertas cada semana. Para enviar publicidad intervienen normas específicas:

- **Correos promocionales:** la ley federal CAN-SPAM establece, entre otras cosas, que el correo comercial no puede engañar en el remitente ni en el asunto, debe identificar que es publicidad, incluir una dirección postal y ofrecer una forma de darse de baja que se respete. La guía oficial de la FTC para empresas está en las fuentes.
- **Mensajes de texto y llamadas promocionales:** la ley federal TCPA, que aplica la Comisión Federal de Comunicaciones (FCC), regula las llamadas y los mensajes de texto de telemercadeo, y en Florida existe además la Ley de Solicitud Telefónica de Florida (sección 501.059 de los Estatutos de Florida). Ambas ponen el foco en el consentimiento de la persona para recibir ese tipo de comunicaciones.

Por eso el prompt incluye una casilla **separada, opcional y desmarcada** para recibir ofertas. Quien la marca te da un permiso claro; quien no la marca solo recibe la respuesta a su consulta. Si piensas enviar mensajes promocionales por SMS o automatizar campañas, lee las normas oficiales y consulta a un profesional antes de empezar: esta guía no sustituye ese asesoramiento.

### Si tu negocio está en Florida: proteger los datos que guardas

La Ley de Protección de la Información de Florida (sección 501.171 de los Estatutos de Florida) obliga a las entidades que guardan información personal de residentes de Florida a tomar medidas razonables para protegerla y fija obligaciones de aviso si se produce una filtración. La ley define qué cuenta como «información personal» a sus efectos (por ejemplo, el nombre junto con un número de seguro social, de licencia de conducir o de cuenta financiera, entre otros datos que enumera); lee la definición completa en el texto oficial enlazado en las fuentes.

La conclusión práctica para un negocio pequeño es doble:

- **No recojas lo que no necesitas.** Si tu formulario nunca pide números de identificación ni de cuentas, reduces mucho el riesgo.
- **Protege lo que recibes.** Usa una contraseña fuerte y la verificación en dos pasos en el correo y en el servicio donde llegan los formularios, no reenvíes las solicitudes a cuentas personales de empleados, y borra cada cierto tiempo las solicitudes antiguas que ya no necesitas.

La guía de [protección contra el fraude con IA para pequeños negocios](/guias/proteccion-fraude-ia-pequenos-negocios-guia) explica cómo proteger tus cuentas del negocio frente a los engaños más frecuentes.

## Accesibilidad: un formulario que todos puedan llenar

Un formulario accesible es, sencillamente, un formulario más fácil para todos: personas mayores, gente con la pantalla rota, clientes que leen con dificultad o personas que usan lectores de pantalla. El tutorial de formularios de la Iniciativa de Accesibilidad Web del W3C (enlazado en las fuentes) recoge las buenas prácticas. Las más importantes:

- **Etiqueta visible para cada campo**, encima de la caja, conectada al campo en el código. No basta con el texto de ejemplo dentro de la caja, que desaparece al escribir.
- **Indicar qué es obligatorio** con texto («obligatorio»), no solo con un asterisco rojo.
- **Errores en texto**, junto al campo, no solo con un borde rojo.
- **Orden lógico** al pasar de un campo a otro con el teclado.
- **Botones grandes**, fáciles de tocar con el pulgar.
- **Buen contraste** entre el texto y el fondo, que se lea al sol.

Cuando pruebes el formulario, intenta llenarlo solo con el teclado de la computadora, usando la tecla de tabulación. Si te pierdes, un cliente también se perderá.

## Lista de pruebas antes de publicar

No publiques el formulario sin hacer estas pruebas. Te llevan quince minutos y evitan semanas de clientes perdidos.

**Prueba 1. El envío llega.** Llena el formulario desde tu teléfono con datos reales tuyos y envíalo. ¿Llegó al correo o al panel? ¿Cuánto tardó? ¿Llegaron todos los campos?

**Prueba 2. No cae en spam.** Revisa la carpeta de spam de tu correo. Si el aviso cayó ahí, márcalo como «no es spam» y añade la dirección del remitente a tus contactos.

**Prueba 3. Desde otro teléfono y otra red.** Pide a alguien de confianza que lo llene desde su teléfono con datos móviles, no con el wifi del negocio.

**Prueba 4. Los errores.** Envía el formulario vacío. Luego con un teléfono de 7 dígitos. Luego con un correo sin @. ¿Aparece cada error en español, junto al campo, sin borrar lo demás?

**Prueba 5. Las fotos.** Si pides fotos, sube una foto tomada con el teléfono tal cual, sin reducir. ¿Se envía? ¿Llega? Si falla por el tamaño, ¿el mensaje de error lo explica?

**Prueba 6. El doble toque.** Toca «Enviar» dos veces rápido. ¿Llegan dos solicitudes iguales?

**Prueba 7. El mensaje de confirmación.** ¿Dice el plazo real? ¿Incluye el teléfono para urgencias?

**Prueba 8. El correo al cliente.** Si lo activaste, ¿llega? ¿Tiene los datos correctos y ninguna promoción?

**Prueba 9. El enlace de privacidad.** ¿Abre la página correcta?

**Prueba 10. El teclado.** ¿Puedes llenarlo completo solo con el teclado de la computadora?

Repite las pruebas 1 y 2 **una vez al mes**. Los servicios cambian, las contraseñas caducan y los filtros de correo se actualizan; un formulario que funcionaba puede dejar de hacerlo sin avisar.

### Hoja de pruebas para copiar

| Prueba | Fecha y resultado | Qué corregí |
|---|---|---|
| 1. Envío llega | [fecha] · [sí/no, tardó X min] | |
| 2. No cae en spam | [fecha] · [bandeja / spam] | |
| 3. Otro teléfono y red | [fecha] · [sí/no] | |
| 4. Errores en español | [fecha] · [sí/no] | |
| 5. Fotos | [fecha] · [sí/no] | |
| 6. Doble toque | [fecha] · [1 o 2 envíos] | |
| 7. Confirmación con plazo | [fecha] · [sí/no] | |
| 8. Correo al cliente | [fecha] · [sí/no / no aplica] | |
| 9. Enlace de privacidad | [fecha] · [sí/no] | |
| 10. Solo teclado | [fecha] · [sí/no] | |

## Errores típicos de los formularios hechos con IA

Estos son los fallos que más se repiten cuando la IA genera el formulario sin instrucciones precisas. La guía de [errores al crear una web con IA](/guias/errores-al-crear-una-web-con-ia) recoge otros que afectan a toda la web.

1. **Mensaje de éxito sin envío real.** El cliente cree que te escribió. Tú nunca lo sabrás. Por eso la prueba 1 es la más importante.
2. **Botones y errores en inglés:** «Submit», «This field is required», «Please enter a valid email».
3. **Demasiados campos obligatorios.** Dirección completa, apellidos separados, cómo nos conoció, presupuesto... Cada uno resta.
4. **Texto de ejemplo en lugar de etiquetas.** Al empezar a escribir, el cliente ya no sabe qué campo está llenando.
5. **Selector de país con Estados Unidos al final de una lista de 200 países**, o un campo de teléfono que rechaza los números escritos con espacios o guiones.
6. **Una política de privacidad genérica** que habla de cookies de publicidad que no usas o de servicios que no tienes.
7. **Claves secretas en el código** de la página.
8. **El formulario es lo único que hay.** Sin teléfono ni WhatsApp visibles, quien tiene prisa se va.
9. **Fotos obligatorias.** Hay clientes que no pueden o no saben subir una foto; pídelas como opcionales.
10. **Promesas de respuesta inmediata** que nadie puede cumplir.

## Después del envío: responder a tiempo

Un formulario solo es útil si alguien contesta. La parte técnica termina en el correo; la parte comercial empieza ahí.

### Organiza dónde llegan las solicitudes

- **Un correo del negocio**, no el personal de un empleado. Si esa persona se va, no pierdes las solicitudes.
- **Activa las notificaciones** de ese correo en el teléfono de quien responde.
- **Una hoja de cálculo sencilla** para seguir cada solicitud: muchos servicios de formularios permiten exportar o conectar con una hoja; si no, cópialas a mano una vez al día.

### Plantilla de seguimiento

| Solicitud | Respuesta | Resultado |
|---|---|---|
| [Fecha y hora] · [Nombre] · [Servicio] | [Fecha y hora de la respuesta] · [canal] | [Cotizado / Cita / Ganado / Perdido: motivo] |

Con esta hoja verás en un mes dos cosas muy útiles: **cuánto tardas en responder** de media, y **qué servicios piden más**. Si tardas más de lo que prometes en la confirmación, ajusta la promesa o la rutina, no al revés.

### Guion para la primera respuesta

Cuando respondas por WhatsApp o por teléfono a alguien que llenó el formulario, empieza mostrando que leíste lo que escribió:

> «Hola, [NOMBRE]. Le habla [TU NOMBRE], de [NEGOCIO]. Recibimos su solicitud por la web sobre [LO QUE PIDIÓ, con un detalle: el aire que no enfría en el cuarto principal]. Para darle un precio necesito confirmar [UNA O DOS PREGUNTAS]. ¿Le viene bien que lo hablemos ahora o prefiere que lo llame a las [HORA]?»

Si alguien pide algo que no haces o en una zona que no cubres, contéstale igual, con amabilidad, y si puedes recomienda a otro profesional. Ese cliente puede volver con otra necesidad, o recomendarte.

### Conecta el formulario con el resto de tu web

- Pon un enlace al formulario en cada página de servicio: «Pida su cotización para [SERVICIO]».
- Si te encuentran por Google, revisa con la guía de [SEO local para tu web](/guias/seo-local-pagina-web-negocio) que la página de contacto tenga tu nombre, zona y teléfono iguales a los de tu Perfil de Empresa.
- Cuando cierres un trabajo que llegó por el formulario, pide la reseña. Lo explicamos en la guía de [cómo pedir y responder reseñas de Google](/guias/como-pedir-y-responder-resenas-de-google).

## Preguntas frecuentes

### ¿Puedo hacer el formulario sin pagar ningún servicio?

Depende de cómo publicaste tu web. Muchas plataformas de creación de webs incluyen formularios, algunos hostings tienen una función de formularios y varios servicios tienen planes de entrada; las condiciones cambian, así que revisa la página oficial de cada uno. Lo importante no es el servicio que elijas, sino comprobar con la prueba 1 que los mensajes llegan.

### ¿Es mejor que el formulario llegue al correo o a WhatsApp?

Lo más fiable es que llegue al correo o al panel de un servicio, porque queda guardado y ordenado. Algunos servicios permiten además avisarte por otras vías. Si tu equipo vive en WhatsApp, la alternativa sencilla es el formulario que arma el mensaje y abre WhatsApp, explicado en la guía del botón de WhatsApp.

### ¿Cuántos campos son demasiados?

No hay un número mágico. La pregunta útil es: «¿Necesito este dato para responder bien la primera vez?». Si la respuesta es no, quítalo y pregúntalo en la llamada.

### ¿Tengo que poner una casilla de «acepto la política de privacidad»?

Para responder a una consulta, lo habitual es informar con una línea junto al botón y un enlace a la política. La casilla que sí recomendamos es la de recibir ofertas, separada y desmarcada. Si tu negocio está sujeto a normas específicas por su sector o atiende a clientes de otros países, consulta a un profesional.

### ¿Me sirve el formulario para aparecer en Google?

No directamente. El formulario sirve para convertir visitas en clientes. Para que esas visitas lleguen, trabaja el SEO local y tu Perfil de Empresa en Google.

### ¿Qué hago si de repente me llegan muchísimos mensajes de spam?

Comprueba que el campo trampa sigue en el código, activa la verificación anti-spam si no la tenías y revisa el filtro de tu servicio de formularios. Si el spam llega directo a tu correo y no por el formulario, probablemente tu dirección está publicada en la web o en algún directorio.

## Resumen

- Un formulario tiene una parte visible y un **destino**. Sin destino, no envía nada aunque diga «gracias».
- Pide **solo los campos necesarios** para responder bien; nunca datos de identificación, cuentas ni contraseñas.
- Escribe tú el botón, los errores y la confirmación, **en español y con un plazo real**.
- Frena el spam con un **campo trampa**, una verificación sencilla si hace falta y sin publicar tu correo.
- Informa sobre la **privacidad**, separa la publicidad con una casilla opcional y protege lo que recibes.
- **Prueba el envío** antes de publicar y una vez al mes, y responde en el plazo que prometes.

## Fuentes

- Federal Trade Commission. [CAN-SPAM Act: A Compliance Guide for Business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business).
- Federal Communications Commission. [Stop Unwanted Robocalls and Texts](https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts) (TCPA y consentimiento para llamadas y mensajes).
- Florida Legislature. [Estatutos de Florida, sección 501.059 (Florida Telephone Solicitation Act)](http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0501/Sections/0501.059.html).
- Florida Legislature. [Estatutos de Florida, sección 501.171 (Florida Information Protection Act)](http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0501/Sections/0501.171.html).
- W3C Web Accessibility Initiative. [Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/).

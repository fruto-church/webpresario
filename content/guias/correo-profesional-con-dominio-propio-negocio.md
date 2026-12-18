---
title: "Correo profesional con tu dominio: guía para tu negocio"
h1: "Correo profesional con el dominio de tu negocio: crearlo, configurarlo y que no llegue a spam"
description: "Crea un correo como hola@tunegocio.com, configura MX, SPF, DKIM y DMARC sin romper la web, conecta el formulario y evita que tus mensajes caigan en spam."
date: "2026-12-18"
---

Ya tienes la web hecha con IA, el dominio comprado y el botón de WhatsApp funcionando. Pero en la tarjeta, en las facturas y en el pie de la web sigue apareciendo una dirección como juanplomeria1987@ seguida de un proveedor gratuito. No es un drama, y muchos negocios funcionan así durante años. El problema llega cuando un cliente duda de si la cotización es tuya, cuando tus facturas empiezan a caer en spam o cuando quieres que tu ayudante conteste correos sin darle tu contraseña personal.

Un correo con tu propio dominio, del tipo hola@tunegocio.com, resuelve esas tres cosas. Y hoy no es difícil de montar. Lo difícil es hacerlo **sin romper nada**: sin que la web se caiga por tocar el registro equivocado, sin dejar de recibir correos durante un día y sin que tus mensajes acaben en la carpeta de spam de tus clientes porque faltan tres registros que nadie te explicó.

Esta guía te lleva de principio a fin:

- Las **tres formas** de tener correo con tu dominio y cuál conviene a cada negocio.
- Qué **direcciones** crear y quién debe tener acceso a cada una.
- Qué hace cada registro: **MX, SPF, DKIM y DMARC**, explicado sin jerga.
- Cómo conectar el **formulario de la web**, la agenda y las facturas para que envíen en tu nombre sin caer en spam.
- Lo que Google exige hoy a quien envía correos a Gmail, según su página oficial.
- Dos **ejercicios resueltos**: contar las consultas del registro SPF y planificar DMARC con fechas.
- Un **prompt** para la firma y las respuestas tipo, y una lista de comprobación final.

## Qué es exactamente un correo con tu dominio

Tu dominio, por ejemplo tunegocio.com, sirve para dos cosas que funcionan por separado: **la web** y **el correo**. Es como un edificio con una dirección: la web es la tienda de la planta baja y el correo es el buzón. Comparten la dirección, pero cada uno lo administra un servicio distinto.

Eso tiene dos consecuencias prácticas:

1. **Puedes tener la web en un sitio y el correo en otro.** Es lo más habitual. La herramienta de IA o el alojamiento donde publicaste la web no tiene por qué ser quien te dé el correo.
2. **Los dos se configuran en el mismo panel: el DNS de tu dominio.** Ahí cada servicio tiene sus registros. Los de la web suelen ser de tipo A o CNAME. Los del correo son de tipo MX y TXT. Si borras los de uno, rompes ese servicio.

Si todavía no tienes claro qué es el registrador, qué es el alojamiento y qué es el DNS, empieza por nuestra guía de [dominio, hosting y DNS para publicar la web que hiciste con IA](/guias/dominio-hosting-publicar-web-hecha-con-ia). Esta guía da por hecho que ya sabes entrar a tu panel DNS.

## Tres formas de tener correo con tu dominio

No todos los negocios necesitan lo mismo. Estas son las opciones, de la más simple a la más completa:

| Opción | Cuándo encaja | Qué tener en cuenta |
|---|---|---|
| Reenvío de correo | Quieres recibir en hola@tunegocio.com y leer en tu correo de siempre | Responder «como» tu dominio suele ser incómodo o no funciona bien |
| Buzón incluido en el alojamiento | Tu plan de hosting lo trae y eres una o dos personas | Depende del mismo proveedor que la web; revisa cuánto espacio y qué seguridad ofrece |
| Proveedor de correo para empresas | Tienes empleados, compartes buzones o envías muchos correos | Más control de usuarios y seguridad; hay que configurar todo con cuidado |

### Reenvío: lo mínimo

Muchos registradores ofrecen reenvío: todo lo que llega a hola@tunegocio.com se reenvía a tu cuenta personal. Sirve para poner una dirección bonita en la web sin pagar un buzón. Su punto débil es la respuesta: cuando contestas, lo haces desde tu cuenta personal, y el cliente ve otra dirección. Algunos proveedores gratuitos permiten «enviar como» otra dirección, pero esos correos pueden fallar en las comprobaciones de autenticidad que veremos más abajo si no se configuran bien.

El reenvío es una buena **primera etapa**, no un destino. Si en algún momento envías cotizaciones o facturas desde el dominio, pasa a un buzón real.

### Buzón del alojamiento: cómodo, pero atado

Si tu hosting incluye correo, es tentador usarlo. Funciona, pero ata dos cosas que conviene tener separadas. Si un día cambias la web de proveedor, también tendrás que mudar el correo. Y si el servidor del alojamiento tiene un problema, te quedas sin web y sin correo a la vez.

### Proveedor de correo para empresas: lo más sólido

Los grandes proveedores de correo para empresas te dan buzones, alias, calendarios, verificación en dos pasos, administración de usuarios y buena entrega. No vamos a recomendarte uno ni a hablar de precios, porque cambian. Lo que importa es que el proveedor te permita:

- Crear y borrar usuarios tú mismo.
- Activar la verificación en dos pasos y exigirla a todo el equipo.
- Configurar **DKIM** con tu dominio (si no lo permite, descártalo).
- Ver desde un panel quién entra a cada buzón.

## Qué direcciones crear

Antes de tocar nada, decide qué direcciones vas a tener. Un error muy común es crear una sola dirección con el nombre del dueño y usarla para todo. El día que contratas a alguien, o que quieres separar facturas de consultas, ya es tarde.

Distingue entre dos cosas:

- **Buzón:** una cuenta con su propia contraseña, que alguien abre y lee. Normalmente cuesta por usuario.
- **Alias:** otra dirección que llega a un buzón existente. Por ejemplo, facturas@ puede ser un alias que llega al buzón de la dueña.

Una estructura sencilla para un negocio de una a cinco personas:

| Dirección | Tipo | Para qué |
|---|---|---|
| tu nombre@ | Buzón | Tu correo personal de trabajo |
| hola@ | Alias o buzón compartido | La dirección pública: web, Google, tarjetas |
| facturas@ | Alias | Facturas que te envían y que envías |
| citas@ | Alias | Confirmaciones de la agenda en línea |
| dmarc@ | Alias | Informes técnicos de DMARC (más abajo) |

Tres reglas que ahorran sustos:

1. **La dirección pública nunca debe ser la de una persona.** Si en la web pones maria@ y María se va, pierdes ese canal o tienes que mantener su buzón abierto.
2. **Nada de compartir la contraseña de un buzón.** Si varias personas tienen que leer hola@, usa un buzón compartido o un alias que llegue a varios buzones. Cada persona entra con su propia cuenta.
3. **El correo de recuperación de tu cuenta de administrador no debe ser del mismo dominio.** Si el dominio falla, perderías también la forma de recuperar el acceso. Usa un correo personal que leas y protejas con verificación en dos pasos. Esto encaja con lo que explicamos en la guía de [mantenimiento de la web del negocio](/guias/mantenimiento-web-negocio-hecha-con-ia).

## Antes de tocar el DNS: la foto de seguridad

Este paso dura cinco minutos y te puede salvar un día entero.

1. Entra al panel DNS de tu dominio.
2. Haz **capturas de pantalla de toda la tabla de registros**, o copia cada fila en un documento. Que se vea el tipo, el nombre, el valor y el TTL.
3. Apunta qué registros son de la web (normalmente A, AAAA o CNAME en el nombre raíz y en www) y **no los toques**.
4. Mira si ya hay registros MX. Si los hay, alguien ya recibe correo en este dominio. Averigua quién antes de cambiarlos.
5. Mira si ya hay un registro TXT que empiece por v=spf1. Lo vas a necesitar más adelante: **solo puede haber uno**.

Elige un momento tranquilo, como un domingo por la mañana. Los cambios de DNS pueden tardar en verse en todas partes, desde minutos hasta horas según el TTL, y no conviene hacerlos con una cotización importante en camino.

## Paso a paso: los registros que hay que poner

El proveedor que elijas te dará en su panel los valores exactos para tu dominio. **Copia sus valores, no los de un ejemplo de internet ni los que te sugiera una IA.** Aquí te explicamos qué es cada registro para que sepas qué estás pegando.

### 1. La verificación del dominio

Casi todos los proveedores te piden primero demostrar que el dominio es tuyo. Te dan un registro TXT con un código largo. Lo pegas en el DNS, esperas y pulsas «Verificar». Ese registro no afecta a la web ni al correo; puedes dejarlo puesto.

### 2. MX: a dónde llega tu correo

Los registros MX le dicen al mundo a qué servidores entregar el correo de tu dominio. Si pones los de tu proveedor, el correo empieza a llegar allí. Cada MX tiene una prioridad: un número más bajo indica el servidor preferido.

Lo que debes saber:

- Si ya tenías MX de otro servicio (por ejemplo, el reenvío del registrador), al cambiarlos el correo empezará a llegar al nuevo sitio. **No mezcles MX de dos proveedores distintos**: el correo se repartiría entre ambos de forma impredecible.
- Los MX no tocan la web. Puedes cambiarlos sin miedo a que se caiga la página, siempre que no borres los registros A o CNAME.

### 3. SPF: quién puede enviar en tu nombre

SPF es un registro TXT que empieza por `v=spf1` y enumera qué servidores están autorizados a enviar correo con tu dominio. Tiene una forma como esta:

`v=spf1 include:[VALOR DE TU PROVEEDOR] ~all`

El `include:` autoriza a los servidores de tu proveedor de correo. El final indica qué hacer con el resto: `~all` (marcar como sospechoso) o `-all` (rechazar). Tu proveedor te dirá cuál recomienda.

Dos reglas que la mayoría de la gente descubre tarde:

- **Un solo registro SPF por dominio.** Si tu hosting ya puso uno y tu proveedor de correo te da otro, no añadas un segundo registro: **combínalos** en uno, poniendo los dos `include:` en la misma línea. Dos registros SPF hacen que la comprobación falle.
- **Como máximo 10 consultas.** La norma técnica de SPF (RFC 7208) limita a 10 las consultas DNS que puede provocar un registro, contando las que hay dentro de cada `include:`. Si te pasas, SPF da error. Lo vemos en el ejercicio de más abajo.

### 4. DKIM: la firma de tus correos

DKIM añade a cada correo una firma digital que el destinatario puede comprobar con una clave pública publicada en tu DNS. Así sabe que el mensaje salió de un servidor autorizado y que nadie lo cambió por el camino.

En la práctica, el proveedor te genera la clave y te da un registro, normalmente TXT o CNAME, con un nombre del tipo `[selector]._domainkey`. Lo pegas en el DNS y después **activas la firma** en el panel del proveedor. Mucha gente pega el registro y se olvida de ese último botón.

Google pide que las claves DKIM tengan al menos 1024 bits. Si tu proveedor te deja elegir, elige la opción más larga que ofrezca.

### 5. DMARC: qué hacer con los correos falsos

DMARC une SPF y DKIM y le dice al resto de proveedores qué hacer con un correo que dice venir de tu dominio pero no pasa las comprobaciones. Es un registro TXT con el nombre `_dmarc` y un valor como este:

`v=DMARC1; p=none; rua=mailto:dmarc@tunegocio.com`

- `p=none` significa «no hagas nada todavía, solo infórmame».
- `p=quarantine` significa «manda a spam lo que falle».
- `p=reject` significa «rechaza lo que falle».
- `rua=` es la dirección a la que llegan informes diarios en un formato técnico (XML) con quién está enviando correo en nombre de tu dominio.

Se empieza **siempre** por `p=none`. Si pasas directamente a `reject` y tu formulario web o tu programa de facturas no estaba bien configurado, esos correos dejarán de llegar sin que nadie te avise.

Los informes de DMARC son difíciles de leer a simple vista. Hay servicios que los resumen en gráficos; también puedes pegarle uno a una IA y pedirle que te diga qué servidores aparecen y si pasan SPF y DKIM. No le pegues otros correos ni datos de clientes junto con el informe.

## Lo que exige Google a quien envía correos a Gmail

Muchos de tus clientes usan Gmail. Google publica unas directrices para remitentes que se aplican desde el 1 de febrero de 2024. Resumidas desde su página oficial:

**Para todos los remitentes:**

- Configurar **SPF o DKIM** para el dominio que envía.
- Tener registros DNS directos e inversos válidos para los servidores que envían (de esto se encarga tu proveedor, no tú).
- Usar conexión cifrada (TLS) al enviar.
- Mantener la tasa de spam que muestra Postmaster Tools **por debajo del 0,3 %**.
- Formatear los mensajes según la norma técnica del correo y no hacerse pasar por Gmail en el remitente.

**Para quien envía más de 5.000 mensajes al día a cuentas personales de Gmail**, además:

- Configurar **SPF y DKIM**, los dos.
- Configurar **DMARC**, aunque sea con `p=none`.
- Que el dominio del remitente coincida con el de SPF o DKIM (lo que se llama «alineación»).
- En los correos de marketing, ofrecer **baja con un clic** y un enlace de baja visible en el cuerpo.

Un negocio local rara vez envía 5.000 correos al día. Aun así, configura SPF, DKIM y DMARC desde el primer día. Es el mismo trabajo, protege tu dominio de suplantaciones y te ahorra problemas cuando crezcas o mandes un boletín.

## Los que envían en tu nombre: formulario, agenda y facturas

Aquí está la causa más frecuente de «mis correos llegan a spam» en un negocio con web hecha con IA. No eres solo tú quien envía correos con tu dominio. También lo hacen:

- El **formulario de contacto** de la web, que te manda un aviso y quizá una confirmación al cliente.
- La **agenda en línea**, que envía confirmaciones y recordatorios de cita.
- El programa de **facturas o cotizaciones**.
- La herramienta de **boletines**, si tienes.
- La **tienda en línea**, con sus avisos de pedido.

Cada uno de esos servicios tiene que estar autorizado en tu dominio, normalmente añadiendo su `include:` al SPF (sin pasarte de 10 consultas) y su propio DKIM. Si no, sus correos dirán «de: hola@tunegocio.com» y fallarán las comprobaciones. Con DMARC en `p=none` no pasará nada grave; con `reject`, dejarán de llegar.

Haz una lista antes de empezar. Esta hoja te sirve:

| Servicio | Desde qué dirección envía | ¿Autorizado con SPF y DKIM? |
|---|---|---|
| Proveedor de correo | tu nombre@, hola@ | |
| Formulario de la web | | |
| Agenda | | |
| Facturas | | |
| Boletín | | |

### El error del formulario que «envía como el cliente»

Muchos formularios hechos con IA envían el aviso con el remitente puesto como el correo del cliente, para que puedas darle a «Responder». Parece cómodo, pero es una mala idea: tu servidor está enviando un correo que dice venir de un dominio ajeno, y el proveedor de ese cliente lo marcará como falso.

La forma correcta es:

- **Remitente (From):** una dirección de tu dominio, por ejemplo web@tunegocio.com.
- **Responder a (Reply-To):** el correo que el cliente escribió en el formulario.

Así, cuando pulsas «Responder», el correo va al cliente, y el aviso pasa todas las comprobaciones. Nuestra guía del [formulario de contacto o de cotización con IA](/guias/formulario-de-contacto-cotizacion-web-con-ia) explica cómo montar el formulario; añádele esta regla cuando se lo pidas a la IA.

## Ejercicio resuelto 1: ¿cabe todo en el registro SPF?

Rosa tiene una empresa de limpieza. Su registro SPF actual es este (los nombres son de ejemplo):

`v=spf1 include:spf.proveedorcorreo.example include:mail.agenda.example include:envios.boletin.example a mx ~all`

Revisó los registros de cada servicio y vio que:

- El `include:` del proveedor de correo contiene a su vez **3** `include:`.
- El de la agenda contiene **1**.
- El del boletín contiene **2**.

Según RFC 7208, cuentan como consulta los mecanismos `include`, `a`, `mx`, `ptr` y `exists`, y el modificador `redirect`. No cuentan `ip4`, `ip6` ni `all`. Contamos:

- Nivel principal: 3 `include` + `a` + `mx` = **5 consultas**.
- Dentro de los `include`: 3 + 1 + 2 = **6 consultas**.
- Total: 5 + 6 = **11 consultas**. Se pasa del límite de 10 y SPF da error para **todos** sus correos.

¿Qué sobra? Los mecanismos `a` y `mx` autorizan a los servidores de la web y del correo entrante a enviar. Rosa no envía correo desde el servidor de la web, y su proveedor ya está autorizado por su `include:`. Los quita:

`v=spf1 include:spf.proveedorcorreo.example include:mail.agenda.example include:envios.boletin.example ~all`

Nuevo total: 3 + 6 = **9 consultas**. Cabe, con un hueco libre para un servicio sencillo más.

Antes de quitar `a` o `mx` en tu propio registro, comprueba que de verdad ningún servicio envía desde ahí. Si dudas, pregúntaselo a tu proveedor. Y si te faltan huecos, la solución no es añadir un segundo registro SPF, sino revisar qué servicios realmente necesitan enviar con tu dominio. Algunos permiten enviar desde un subdominio, como avisos.tunegocio.com, que tiene su propio SPF.

## Ejercicio resuelto 2: plan de DMARC con fechas

Rosa empieza hoy, viernes 18 de diciembre de 2026. Un ritmo prudente, que puedes adaptar:

| Fecha | Política | Qué hacer |
|---|---|---|
| Viernes 18 de diciembre de 2026 | `p=none` | Publicar DMARC con informes a dmarc@ |
| Viernes 1 de enero de 2027 | `p=none` | Revisar informes de dos semanas; autorizar lo que falte |
| Viernes 15 de enero de 2027 | `p=quarantine` | Solo si todos los servicios propios pasan |
| Viernes 12 de febrero de 2027 | `p=reject` | Solo si en cuatro semanas no apareció nada legítimo fallando |

Las fechas salen de sumar 14, 28 y 56 días a la fecha de inicio. No son un plazo oficial: es un ritmo que da tiempo a que aparezcan servicios que envían poco, como el recordatorio mensual de la agenda o la factura de fin de mes. Si en la revisión aparece un servicio propio fallando, **no avances**: arréglalo, espera otras dos semanas y vuelve a revisar.

Si eres una sola persona y solo envías desde tu proveedor de correo, puedes ir algo más rápido. Si tienes muchos servicios, ve más despacio. Lo que no conviene es quedarse en `p=none` para siempre: protege poco frente a quien quiera suplantar tu dominio.

## Cómo comprobar que todo funciona

No te fíes del «Verificado» verde del panel. Comprueba con un correo real:

1. Envía un correo desde hola@tunegocio.com a una cuenta de Gmail que tengas.
2. En Gmail, abre el mensaje, pulsa los tres puntos y elige **«Mostrar original»**.
3. Arriba verás tres líneas: **SPF, DKIM y DMARC**. Las tres deberían decir **PASS**.
4. Repite la prueba con el formulario de la web, con una cita de prueba en la agenda y con una factura de prueba.

Para comprobar que **recibes**, pide a alguien que te escriba desde otra cuenta, y escríbete tú desde el teléfono con los datos móviles. Prueba también los alias: un correo a facturas@ debe llegar al buzón correcto.

Si algo falla, esta tabla te orienta:

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| No llega ningún correo | MX mal puestos o con valores viejos | Compara los MX con los del panel del proveedor |
| SPF dice FAIL o PERMERROR | Dos registros SPF o más de 10 consultas | Combínalos en uno y cuenta las consultas |
| DKIM dice FAIL o no aparece | Registro mal copiado o firma sin activar | Revisa el nombre del registro y el botón de activar |
| DMARC FAIL aunque SPF pasa | El dominio del remitente no coincide | Que el servicio envíe con DKIM de tu dominio |
| La web dejó de funcionar | Se borró un A o CNAME al tocar el DNS | Restaura desde tus capturas |
| Llegan los del formulario a spam | Formulario enviando como el cliente | Remitente de tu dominio y Reply-To del cliente |

## La firma y las respuestas tipo, con IA

Con el correo funcionando, toca que se vea profesional. Aquí la IA ayuda de verdad. Una buena firma es **corta**, en texto, con lo que el cliente necesita para volver a contactarte. Nada de imágenes enormes, citas motivacionales ni cinco iconos de redes.

Usa este prompt para generar la firma y cinco respuestas tipo:

```
Actúa como redactor para un pequeño negocio hispano en Florida. Escribe en español claro, con tono cercano y profesional, sin frases de relleno.

DATOS DEL NEGOCIO (usa solo estos; si falta algo, déjalo entre corchetes)
- Nombre: [NOMBRE DEL NEGOCIO]
- Servicio principal: [SERVICIO]
- Ciudad o zona: [ZONA]
- Teléfono y WhatsApp: [TELÉFONO]
- Web: [https://tunegocio.com]
- Horario de respuesta: [HORARIO]

1. FIRMA DE CORREO
Máximo 4 líneas, solo texto: nombre de la persona y cargo, nombre del negocio, teléfono y web. Dame una versión en español y otra en inglés.

2. RESPUESTAS TIPO (máximo 90 palabras cada una)
a) Respuesta a una consulta nueva que llegó por el formulario de la web.
b) Envío de una cotización adjunta, con qué hacer si tiene dudas.
c) Recordatorio amable de una cotización sin respuesta después de 5 días.
d) Respuesta automática de fuera de horario, diciendo cuándo responderemos y dando el teléfono para urgencias.
e) Respuesta a un cliente molesto, que reconoce el problema sin culpar a nadie y propone una llamada.

REGLAS
- No inventes plazos, precios, garantías ni descuentos.
- No pidas datos sensibles por correo (números de tarjeta, Seguro Social, contraseñas).
- Asuntos cortos y claros para cada respuesta.
```

Guarda las respuestas como plantillas en tu proveedor de correo y revísalas antes de cada envío: un nombre o una fecha que se quedó del cliente anterior da muy mala imagen. Para la cotización y su seguimiento, nuestra guía de [cotizaciones con IA y seguimiento de clientes](/guias/cotizacion-con-ia-y-seguimiento-de-clientes) tiene mensajes más completos.

## Dónde poner el correo en la web y en Google

Una vez que hola@ funciona, cámbialo en todas partes a la vez. Haz una lista y táchala:

- Pie de página y página de contacto de la web.
- [Perfil de Empresa en Google](/guias/perfil-de-empresa-en-google-guia) y otras fichas (directorios, redes).
- Tarjetas, facturas, plantillas de cotización y la firma del teléfono.
- Cuentas de proveedores y del banco que usen tu correo viejo, cambiando una por una.

En la web, pon el correo como enlace (`mailto:`), pero **no como única vía de contacto**. En el teléfono, mucha gente no tiene una aplicación de correo configurada y el enlace no hace nada. Al lado van siempre el botón de llamar, el de WhatsApp y el formulario. Si estás pidiendo a la IA la página de contacto, puedes partir del [prompt de contacto con WhatsApp para restaurantes](/prompts/restaurantes/contacto-whatsapp-restaurante) o del [prompt de cotización con fotos para contratistas](/prompts/contratistas/cotizacion-fotos-contratista) y añadir el correo como tercera opción.

Los robots que recogen direcciones para mandar spam leen las webs. No hay truco perfecto contra eso; los filtros de tu proveedor se encargan de la mayoría. Lo que sí ayuda es publicar el alias público (hola@) y no las direcciones personales del equipo.

## Seguridad: el correo es la llave de todo

Quien controla tu correo puede pedir «olvidé mi contraseña» en tu banco, tu registrador de dominio, tu Perfil de Empresa y tu herramienta de IA. Por eso el correo merece más protección que cualquier otra cuenta.

- **Verificación en dos pasos para todos**, empezando por la cuenta de administrador. Mejor con una aplicación de autenticación o una llave de seguridad que con SMS, si tu proveedor lo permite.
- **Una cuenta de administrador separada** de tu buzón diario, si tu proveedor lo permite. Así un correo de phishing abierto en el buzón diario no da acceso a todo el panel.
- **Salida de empleados el mismo día:** suspende su buzón, redirige su correo a otra persona y cambia las claves compartidas. Mejor si nunca las compartiste.
- **Desconfía de los avisos de «tu buzón está lleno» o «tu dominio vence hoy».** Entra siempre escribiendo la dirección del proveedor en el navegador.
- **Cambios de cuenta bancaria por correo, nunca.** Confírmalos por teléfono con un número que ya tenías. Es el fraude más caro para un negocio pequeño.

En nuestra guía de [protección contra el fraude con IA](/guias/proteccion-fraude-ia-pequenos-negocios-guia) tienes más señales de alerta y un plan por capas.

## Si vas a mandar boletines o promociones

Un correo con tu dominio te tienta a mandar promociones a tu lista de clientes. Se puede, con cuidado. La ley federal CAN-SPAM, según la guía de la FTC, exige en los correos comerciales, entre otras cosas:

- Que los datos del remitente y del encabezado sean correctos y te identifiquen.
- Que el asunto refleje el contenido del mensaje.
- Que quede claro que el mensaje es publicidad.
- Que incluyas una **dirección postal física válida**.
- Que ofrezcas una forma clara de darse de baja y que la apliques **en un máximo de 10 días hábiles**; el mecanismo debe funcionar al menos 30 días después del envío.

Los mensajes puramente transaccionales, como la confirmación de una cita o la factura de un trabajo, están exentos de la mayoría de esas reglas, aunque su encabezado tampoco puede ser engañoso. Si un mensaje mezcla las dos cosas, la FTC mira cuál es su propósito principal.

Dos consejos prácticos: manda los boletines con una herramienta pensada para ello (y autorízala en SPF y DKIM), no desde tu buzón personal con cien destinatarios en copia. Y escribe solo a quien te dio permiso. Un aumento de denuncias de spam puede afectar también a los correos normales de tu dominio.

## Lista de comprobación final

- [ ] Tengo capturas de la tabla DNS de antes del cambio.
- [ ] Los registros de la web (A, AAAA, CNAME) siguen igual y la web funciona.
- [ ] El dominio está verificado en el proveedor de correo.
- [ ] Los MX son solo los de mi proveedor.
- [ ] Hay un único registro SPF y no pasa de 10 consultas.
- [ ] DKIM está publicado **y activado** en el proveedor.
- [ ] DMARC está en `p=none` con informes a una dirección que existe, y tengo fecha para revisarlo.
- [ ] El formulario envía desde mi dominio con Reply-To del cliente.
- [ ] Agenda, facturas y boletín pasan SPF, DKIM y DMARC en «Mostrar original».
- [ ] Todas las cuentas tienen verificación en dos pasos.
- [ ] El correo de recuperación del administrador no es de mi dominio.
- [ ] Cambié la dirección en la web, en Google, en las tarjetas y en las facturas.

## Errores frecuentes

- **Borrar los MX al «limpiar» el DNS** y dejar de recibir correo durante días.
- **Añadir un segundo registro SPF** en lugar de combinar el que había.
- **Pegar DKIM y no activarlo** en el panel del proveedor.
- **Empezar DMARC en `reject`** sin haber revisado quién envía en tu nombre.
- **Usar la dirección personal como pública** y tener que mantener el buzón de alguien que ya no trabaja contigo.
- **Copiar valores de un tutorial** en vez de los de tu proveedor.
- **Pedir a la IA los registros DNS de memoria.** Puede darte valores de otro proveedor o antiguos. Úsala para entender, no para inventar valores.

## Preguntas frecuentes

### ¿Pierdo los correos viejos si cambio de proveedor?

Los correos guardados en el buzón antiguo no se mueven solos. La mayoría de proveedores ofrece una herramienta de importación. Haz la importación antes de cancelar el servicio viejo y no cambies los MX hasta tener el buzón nuevo listo.

### ¿Puedo tener el correo en un proveedor y la web en otro?

Sí, y es lo más habitual. Cada uno tiene sus registros en el mismo panel DNS. Solo hay que tener cuidado de no borrar los del otro.

### ¿Cuánto tardan los cambios?

Depende del TTL de cada registro y de cada proveedor. A veces son minutos; a veces, unas horas. Si tras un día no funciona, el problema casi nunca es la espera: revisa los valores.

### ¿El correo con dominio mejora mi posicionamiento en Google?

No directamente. Lo que hace es dar confianza al cliente y mejorar la entrega de tus correos. Lo que sí ayuda en las búsquedas locales es que tus datos de contacto sean coherentes en todas partes; lo explicamos en la guía de [SEO local](/guias/seo-local-pagina-web-negocio).

### ¿Necesito DMARC si solo mando unos pocos correos?

Google solo lo exige a quien envía más de 5.000 al día a Gmail. Pero DMARC no sirve solo para entregar: también hace más difícil que alguien envíe correos falsos haciéndose pasar por tu negocio. Por eso merece la pena aunque envíes poco.

### ¿Y si mi negocio usa sobre todo WhatsApp?

Perfecto: el correo no lo sustituye. Lo usas para lo que necesita quedar por escrito y ordenado, como cotizaciones, facturas, contratos y proveedores. Para la atención rápida, sigue con WhatsApp y su [botón en la web](/guias/boton-whatsapp-pagina-web).

## Resumen

- El correo y la web comparten dominio, pero son servicios distintos que conviven en el mismo panel DNS.
- Empieza con reenvío si quieres, pero pasa a buzones reales cuando envíes cotizaciones o facturas.
- La dirección pública es un alias (hola@), no una persona.
- MX para recibir, SPF y DKIM para demostrar que eres tú, DMARC para decidir qué hacer con los falsos.
- Un solo SPF, como máximo 10 consultas. DKIM publicado y activado. DMARC de `none` a `reject` por etapas.
- El formulario envía desde tu dominio y responde al cliente con Reply-To.
- Comprueba con «Mostrar original» en Gmail, no con el verde del panel.
- Protege el correo más que nada: es la llave de todas tus cuentas.

## Fuentes

- Google. [Directrices para remitentes de correo electrónico](https://support.google.com/mail/answer/81126?hl=es) (requisitos para todos los remitentes y para quien envía más de 5.000 mensajes al día).
- IETF. [RFC 7208: Sender Policy Framework (SPF)](https://www.rfc-editor.org/rfc/rfc7208), sección 4.6.4 sobre el límite de consultas DNS. En inglés.
- IETF. [RFC 7489: Domain-based Message Authentication, Reporting, and Conformance (DMARC)](https://www.rfc-editor.org/rfc/rfc7489). En inglés.
- Comisión Federal de Comercio (FTC). [CAN-SPAM Act: guía de cumplimiento para empresas](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business). En inglés.

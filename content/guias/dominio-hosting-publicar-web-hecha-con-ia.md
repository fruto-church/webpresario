---
title: "Dominio, hosting y cómo publicar tu web hecha con IA"
h1: "Dominio, hosting y DNS: cómo publicar la web que hiciste con IA"
description: "Explicación sin tecnicismos de qué es un dominio, qué es el hosting y cómo conectar los dos para publicar con tu propia dirección la web que creaste con inteligencia artificial."
date: "2026-12-08"
---

Ya tienes tu web. La ves en la herramienta de IA, funciona en el teléfono y los botones abren WhatsApp. Ahora falta lo que para mucha gente es la parte más confusa: que esté en internet con tu propia dirección, como `tunegocio.com`, y que cualquiera pueda abrirla.

Esta guía explica, sin tecnicismos innecesarios, las tres piezas que intervienen (dominio, hosting y DNS), cómo encajan y qué pasos seguir para publicar. También repasa los errores que más dolores de cabeza dan, como quedarse sin correo por tocar lo que no había que tocar.

## Las tres piezas, con una comparación

Piensa en tu negocio físico:

- **El dominio** es tu dirección: `tunegocio.com`. Es lo que la gente escribe o toca para llegar.
- **El hosting** (alojamiento) es el local: el lugar donde están guardados los archivos de tu web y desde donde se entregan a cada visitante.
- **El DNS** es el directorio que dice «la dirección `tunegocio.com` corresponde a este local». Sin esa entrada en el directorio, la dirección no lleva a ninguna parte.

Puedes tener las tres cosas en la misma empresa o en empresas distintas. Es muy común comprar el dominio en un registrador (GoDaddy, Namecheap, Cloudflare y muchos otros) y alojar la web en otro servicio (por ejemplo, la propia herramienta de IA donde la creaste, o servicios de alojamiento de sitios como Vercel o Netlify). Lo que las une es el DNS.

## Parte 1: el dominio

### Cómo elegirlo

Un buen dominio para un negocio local es:

- **Fácil de decir por teléfono.** Si tienes que deletrearlo («es con be larga, sin guion, y luego…»), la gente se equivocará.
- **Corto y sin guiones.** Cada guion es una oportunidad de error.
- **Parecido al nombre del negocio.** Si el nombre exacto está ocupado, añade la ciudad o el tipo de negocio: `barberiaelfilokendall.com` es largo pero inequívoco.
- **Con una extensión conocida.** `.com` sigue siendo la que la gente escribe por defecto en Estados Unidos. Otras extensiones funcionan igual técnicamente, pero conviene saber que algunos clientes escribirán `.com` por costumbre.

Antes de comprar, comprueba que el nombre no es una marca registrada de otro negocio y que las redes sociales con ese nombre están disponibles, para que todo coincida.

### Cómo comprarlo

1. Entra en un registrador y busca el nombre.
2. Si está libre, añádelo al carrito. Lee bien el precio del primer año y **el precio de renovación**, que suele ser distinto.
3. Desconfía de los extras que se añaden solos: paquetes de correo, constructores de webs o «protección» que no necesitas. Algunos son útiles, pero decide tú.
4. Activa la **renovación automática** y comprueba que la tarjeta registrada sea una que no vaya a caducar pronto. Perder un dominio por no renovarlo es más común de lo que parece y recuperarlo puede ser difícil.
5. Si el registrador ofrece privacidad de los datos de contacto del dueño del dominio, actívala para que tu dirección personal no aparezca en las consultas públicas de dominios.

### Quién debe ser el dueño

El dominio debe estar a nombre del negocio o tuyo, y la cuenta del registrador debe ser tuya. Si alguien te ayuda, dale acceso como colaborador o compártele la contraseña temporalmente y cámbiala después, pero no dejes que compre el dominio en su cuenta. Es uno de los conflictos más comunes cuando una relación con un proveedor se termina.

## Parte 2: el hosting

### Opción A: publicar desde la herramienta de IA

Muchas herramientas que crean webs con IA permiten publicarla con un clic en una dirección suya (algo como `tu-proyecto.herramienta.app`) y luego conectar tu dominio. Es la opción más rápida. Antes de elegirla, comprueba:

- Si conectar tu propio dominio está incluido en tu plan.
- Qué pasa con la web si dejas de pagar la herramienta.
- Si puedes exportar el código para llevártelo a otro lado.

### Opción B: exportar el código y alojarlo en un servicio de sitios web

Si la herramienta te da los archivos de la web, puedes subirlos a un servicio de alojamiento de sitios. Muchos de estos servicios tienen planes gratuitos o económicos para sitios pequeños, y se conectan con GitHub (un lugar donde se guarda el código) para que cada cambio se publique solo. Sus condiciones cambian, así que revisa los planes actuales de cada servicio.

Esta opción tiene una ventaja importante: tu web no depende de una sola herramienta. Si mañana quieres seguir editándola con otra IA, el código es tuyo.

### Opción C: el hosting del registrador

Muchos registradores también venden hosting. Puede servir, pero asegúrate de que el tipo de hosting acepta el tipo de web que generaste. Una web hecha con IA suele ser un sitio estático (archivos HTML, CSS y JavaScript) o una aplicación construida con un marco como Next.js o React. No todos los planes de hosting tradicionales están pensados para eso.

### Qué debe tener cualquier opción

- **HTTPS con certificado incluido.** Es el candado del navegador. Los servicios de alojamiento modernos lo activan automáticamente cuando conectas el dominio. Sin él, los navegadores marcan tu web como «no segura».
- **Velocidad.** Que tu web cargue rápido en el teléfono. Los servicios que sirven los archivos desde varios lugares del mundo (una red de distribución de contenido o CDN) ayudan.
- **Copias o historial.** Poder volver a una versión anterior si algo se rompe.

## Parte 3: el DNS, paso a paso

Aquí se conectan las piezas. El proceso general es el mismo en casi todos los servicios, aunque los botones cambien de sitio.

### Paso 1: añade tu dominio en el servicio donde está la web

En la herramienta de IA o en el servicio de alojamiento, busca una sección llamada «Dominios», «Custom domain» o similar. Escribe tu dominio. El servicio te mostrará **qué registros DNS debes crear** y con qué valores. Copia esos valores tal como aparecen; no los busques en otra guía, porque cada servicio usa los suyos.

Lo más habitual es que te pida dos cosas:

| Para | Tipo de registro | Nombre | Valor |
| --- | --- | --- | --- |
| `tunegocio.com` | A | `@` | La dirección IP que te indique el servicio |
| `www.tunegocio.com` | CNAME | `www` | El nombre de destino que te indique el servicio |

`@` representa el dominio «a secas», sin `www`. Algunos servicios piden registros distintos (por ejemplo, cambiar los servidores de nombres completos). Sigue siempre lo que te indique el tuyo.

### Paso 2: entra en la zona DNS de tu registrador

En tu registrador, abre la lista de tus dominios, elige el tuyo y busca la sección «DNS», «Administrar DNS», «Zona DNS» o «Registros». Verás una tabla con registros que ya existen.

**Antes de tocar nada, haz una captura de pantalla de la tabla completa.** Si algo sale mal, podrás volver a como estaba.

### Paso 3: crea o edita los registros

- Si ya existe un registro **A** con nombre `@` que apunta a una página de «dominio aparcado» del registrador, edítalo y pon el valor nuevo.
- Si ya existe un **CNAME** para `www`, edítalo con el valor nuevo. Si no existe, créalo.
- **No borres registros que no entiendes**, sobre todo los de tipo **MX** y **TXT**. Los MX dirigen tu correo electrónico: si usas un correo con tu dominio (`tu@tunegocio.com`) y los borras, dejarás de recibir correos. Los TXT suelen verificar tu dominio con otros servicios (Google, tu proveedor de correo).

### Paso 4: espera y comprueba

Los cambios de DNS no son instantáneos. Normalmente funcionan en minutos o en pocas horas; algunos registradores avisan de que puede tardar hasta 48 horas. Mientras tanto, puede que en tu teléfono se vea la web nueva y en la computadora todavía la antigua: es normal.

Cuando el servicio de alojamiento detecta los registros correctos, suele marcar el dominio como verificado y emitir el certificado HTTPS. Comprueba:

1. Que `https://tunegocio.com` abre tu web con el candado.
2. Que `https://www.tunegocio.com` también abre y, mejor aún, que redirige a la versión principal que elegiste (con o sin `www`; elige una y usa siempre esa).
3. Que funciona desde datos móviles, no solo desde el wifi de tu casa.

### Si algo no funciona

- **«Dominio no verificado» después de varias horas:** revisa letra por letra los valores. Un punto final de más o de menos, o un espacio copiado por error, basta para que falle.
- **Ves la página del registrador en lugar de tu web:** probablemente queda un registro A antiguo o un reenvío (forwarding) activo en el registrador. Desactiva el reenvío y deja un solo registro A para `@`.
- **El navegador dice «no seguro»:** el certificado aún no se ha emitido. Espera un poco más; si persiste, revisa en el servicio de alojamiento si hay algún aviso sobre el dominio.
- **Dejaste de recibir correos:** restaura los registros MX que tenías con la captura del paso 2.

## Después de publicar: cinco tareas que no conviene saltarse

### 1. Conecta tu Perfil de Empresa en Google

Añade la dirección de tu web en tu Perfil de Empresa en Google (es gratuito). Comprueba que el nombre, la dirección, el teléfono y el horario sean idénticos en el perfil y en la web.

### 2. Da de alta la web en Google Search Console

Search Console es una herramienta gratuita de Google que te muestra si tu web aparece en las búsquedas, con qué palabras y si hay errores. Al añadir tu dominio, te pedirá verificar que es tuyo, normalmente con un registro TXT en el DNS (como el del paso 3). Una vez verificada, envía el mapa del sitio (`sitemap.xml`) si tu web tiene uno.

### 3. Cambia los enlaces viejos

Si antes usabas otra dirección (una página de Facebook, un enlace de una plataforma de reservas), cámbiala por la de tu web en tus redes, en WhatsApp Business, en tus tarjetas y en tu vehículo.

### 4. Prueba los botones otra vez

Con la web ya en tu dominio, vuelve a probar WhatsApp, la llamada, el mapa y el formulario. Envíate un mensaje de prueba por el formulario y comprueba que llega.

### 5. Apunta los accesos

Guarda en un lugar seguro: en qué registrador está el dominio y con qué correo, dónde está alojada la web, cuándo se renueva cada cosa y quién más tiene acceso. Dentro de un año te lo vas a agradecer.

## ¿Y el correo con mi dominio?

Tener un correo como `hola@tunegocio.com` da una imagen más profesional que una dirección gratuita genérica. Funciona aparte de la web: lo contratas con un proveedor de correo y configuras sus registros MX (y algunos TXT) en el mismo panel DNS. Es compatible con tener la web en otro servicio. El orden no importa, pero si haces las dos cosas, hazlas con calma y con la captura de pantalla de la tabla DNS a mano.

## Preguntas frecuentes

### ¿Puedo cambiar de hosting más adelante sin perder el dominio?

Sí. El dominio es tuyo mientras lo renueves. Para mudar la web, la publicas en el servicio nuevo, añades allí el dominio y actualizas los registros DNS con los valores nuevos.

### ¿Es mejor usar la dirección con www o sin www?

Ninguna es mejor para Google ni para los clientes. Lo importante es elegir una como principal, que la otra redirija a ella y que uses siempre la misma en tus enlaces y en tu Perfil de Empresa en Google.

### ¿Cuánto cuesta todo esto?

Depende del registrador, de la extensión del dominio y del servicio de alojamiento, y los precios cambian. Revisa el precio de renovación del dominio (no solo el del primer año) y lo que incluye cada plan de alojamiento antes de decidir. Para una web de negocio local de una página, no suelen hacer falta planes caros.

### ¿Necesito comprar un certificado SSL aparte?

En la mayoría de los servicios de alojamiento modernos no: el certificado se emite gratis y se renueva solo cuando conectas el dominio. Si un proveedor te lo vende como extra obligatorio, pregunta qué incluye exactamente antes de pagar.

### Mi registrador me ofrece su constructor de webs. ¿Lo uso?

Puedes, pero si ya creaste tu web con IA no lo necesitas. Usar el constructor del registrador suele implicar rehacer la web dentro de su sistema.

## Resumen

1. El dominio es tu dirección, el hosting es tu local y el DNS es el directorio que los une.
2. Compra el dominio a tu nombre, con renovación automática y privacidad activada.
3. Publica la web en un servicio que acepte tu dominio y emita HTTPS solo.
4. Copia los registros que te indique ese servicio y créalos en la zona DNS de tu registrador, sin borrar los MX ni los TXT.
5. Espera, comprueba con y sin `www`, y conecta la web con Google y tus redes.

¿Todavía no tienes la web? Empieza por la [guía paso a paso para crear la web de tu negocio con IA](/guias/como-crear-pagina-web-negocio-con-ia) o elige un [prompt para tu tipo de negocio](/prompts).

---
title: "Google Analytics 4 para tu negocio: mide llamadas, WhatsApp y formularios"
h1: "Google Analytics 4 para dueños de negocio: cómo medir cuántos clientes te trae tu web (llamadas, WhatsApp y formularios)"
description: "Instala Google Analytics 4 en la web de tu negocio hecha con IA, mide los clics en WhatsApp y Llamar y los formularios, y descubre de dónde llegan tus clientes."
date: "2026-12-12"
---

Tienes la web del negocio publicada. La hiciste con IA, la revisaste, pusiste el botón de WhatsApp y el de llamar. Pasan las semanas y alguien te pregunta: «¿y la web te trae clientes?». Tú intuyes que sí, porque de vez en cuando alguien dice «lo vi en su página», pero no sabes cuántos, ni desde dónde llegan, ni qué botón tocan.

Para responder a esa pregunta con datos existe **Google Analytics 4** (GA4), la herramienta gratuita de Google que mide lo que hacen las personas **dentro** de tu web. Bien configurada, te dice cuántas personas entraron, de dónde venían (Google, tu Perfil de Empresa, Instagram, un código QR) y, lo más importante, cuántas tocaron «Escribir por WhatsApp», «Llamar» o enviaron el formulario.

El problema es que GA4, recién instalado, mide muchas cosas que no te importan y no mide bien justo las que sí: los toques en el botón de llamar casi nunca aparecen solos, y los formularios hechos con IA a veces no se registran. Esta guía va directo a lo útil:

- Cómo **instalar** GA4 en una web hecha con IA, con un prompt listo para copiar.
- Los **cuatro ajustes** que conviene hacer el primer día.
- Cómo medir los **clics en WhatsApp, en «Llamar», en reservas y los formularios** enviados.
- Cómo saber **de dónde vienen** esos clientes, incluido tu Perfil de Empresa en Google.
- Qué **informes mirar** cada mes, con un ejercicio resuelto y una hoja para copiar.
- Qué dicen las **condiciones de Google Analytics** sobre privacidad y qué datos no debes enviar nunca.

## Qué mide Analytics y qué no

Antes de instalar nada, conviene saber qué herramienta responde a cada pregunta, porque se confunden mucho:

| Herramienta | Qué mide | Pregunta que responde |
|---|---|---|
| Google Analytics 4 | Lo que pasa dentro de tu web | ¿Cuántos entraron y cuántos me contactaron? |
| Google Search Console | Lo que pasa en Google antes del clic | ¿Con qué búsquedas aparezco y cuántos hacen clic? |
| Perfil de Empresa en Google | Lo que pasa en tu ficha de Google Maps y la Búsqueda | ¿Cuántos llamaron o pidieron indicaciones desde la ficha? |

Las tres se complementan. Si todavía no tienes la web dada de alta en Search Console, la guía de [Google Search Console para dueños de negocio](/guias/google-search-console-para-duenos-de-negocio) te lleva paso a paso; y la del [Perfil de Empresa en Google](/guias/perfil-de-empresa-en-google-guia) explica sus estadísticas. Aquí nos centramos en Analytics.

Y una advertencia honesta: **Analytics mide clics, no clientes**. Te dirá que 37 personas tocaron el botón de WhatsApp, pero no si escribieron, ni si compraron. Para eso necesitas cruzar los datos con tu propio registro, como verás en el ejercicio resuelto.

## Antes de empezar: lo que necesitas

- **Una cuenta de Google del negocio**, no la personal de un empleado. Si esa persona se va, te quedas sin acceso. Lo ideal es que el dueño sea administrador y que los demás tengan permisos limitados.
- **Acceso a la herramienta donde está la web**, para añadir el código o el identificador de Analytics.
- **Una política de privacidad publicada**, que tendrás que actualizar (más abajo verás qué decir).
- **Una lista de las acciones que te traen clientes.** Antes de abrir Analytics, escribe qué quieres contar. Por ejemplo, para una barbería: toques en «Reservar», en «WhatsApp» y en «Llamar». Para un contratista: toques en «Llamar», en «WhatsApp» y formularios de cotización enviados.

### Hoja de trabajo: las acciones que vas a medir

| Acción en la web (tipo de enlace) | Evento |
|---|---|
| Tocar «Escribir por WhatsApp» (enlace wa.me) | clic_whatsapp |
| Tocar «Llamar» (enlace tel:) | clic_llamar |
| Enviar el formulario (lleva a una página de gracias) | formulario_enviado |
| Tocar «Reservar» o «Pedir» (lleva a la web de reservas o pedidos) | clic_reservar |
| [Otra acción tuya] | [ ] |

Usa nombres cortos, en minúsculas, sin acentos ni espacios. Los usarás tal cual en Analytics y en el prompt.

## Paso 1: crea la cuenta y la propiedad

En Analytics, la estructura tiene tres niveles: la **cuenta** (tu negocio), la **propiedad** (los datos de tu web) y el **flujo de datos** (la conexión con tu web concreta).

1. Entra en Google Analytics con la cuenta de Google del negocio.
2. Crea una cuenta con el nombre del negocio.
3. Crea una propiedad. Elige la **zona horaria** donde está tu negocio (por ejemplo, la del este de Estados Unidos si estás en Florida) y la **moneda** en dólares. La zona horaria importa: si queda mal, los informes por hora y por día no cuadrarán con tu horario.
4. Cuando te pregunte por la plataforma, elige **Web** y escribe la dirección de tu sitio.
5. Al crear el flujo, verás un **ID de medición** que empieza por «G-». Cópialo; lo necesitas en el paso siguiente.

En la pantalla del flujo verás la opción de **medición mejorada**, activada por defecto. Déjala activada: es la que registra sola, sin código, las visitas a cada página, los clics en enlaces que llevan a otros sitios, las descargas de archivos y algunas interacciones con formularios.

## Paso 2: instala Analytics en tu web

Hay dos caminos, según cómo hiciste la web.

### Opción A: tu plataforma tiene una casilla para Analytics

Muchos constructores de webs y servicios de publicación tienen en sus ajustes un campo llamado «Google Analytics», «ID de medición» o similar. Si existe, pega ahí el ID que empieza por «G-» y guarda. Es la opción más sencilla y la que menos se rompe al hacer cambios.

### Opción B: pegar el código en la web

Si tu web es código que generó la IA (o no encuentras la casilla), hay que poner la etiqueta de Google en todas las páginas. En el flujo de datos, busca las **instrucciones de instalación** y copia el fragmento que te da Google. Después, pídele a la herramienta de IA que lo coloque:

```
Voy a instalar Google Analytics 4 en mi web. Te pego abajo el código de la etiqueta de Google que me dio Analytics. Instálalo con estas reglas:

1. Pega el código exactamente como está, sin cambiar nada, dentro de la sección <head> de TODAS las páginas de la web, una sola vez por página.
2. Si la web ya tiene otro código de Google Analytics o de la etiqueta de Google, avísame antes de tocar nada y no lo dupliques.
3. A todos los enlaces de WhatsApp (los que empiezan por https://wa.me/) añádeles un evento al tocarlos: gtag('event', 'clic_whatsapp', {ubicacion: 'X'}), donde X describe dónde está el botón (cabecera, flotante, contacto, pie).
4. A todos los enlaces de llamada (los que empiezan por tel:) añádeles: gtag('event', 'clic_llamar', {ubicacion: 'X'}).
5. A los botones de reservar o pedir que llevan a otra web [ENLACE DE RESERVAS O PEDIDOS], añádeles: gtag('event', 'clic_reservar', {ubicacion: 'X'}).
6. El formulario de contacto, cuando se envía bien, debe llevar a una página de agradecimiento con la dirección /gracias. Si ya funciona así, no lo cambies; si no, dime qué habría que cambiar antes de hacerlo.
7. No envíes a Analytics nombres, teléfonos, correos ni mensajes de los clientes, ni en los eventos ni en las direcciones de las páginas.
8. Añade a la política de privacidad un párrafo marcado [REVISAR] que diga que la web usa Google Analytics y cookies para medir visitas, con un enlace a https://policies.google.com/technologies/partner-sites
9. No cambies nada más.

Código de la etiqueta:
[PEGA AQUÍ EL CÓDIGO]
```

### Por qué el prompt pide cada cosa

- **Una sola vez por página.** Si la etiqueta se instala dos veces (una por la casilla de la plataforma y otra en el código), cada visita cuenta doble y todos tus datos quedan inflados.
- **Eventos propios para WhatsApp y llamadas.** La medición mejorada registra los clics en enlaces que llevan a otro sitio, como wa.me, pero la ayuda de Google no menciona los enlaces de llamada (tel:). Con un evento propio para cada botón, los cuentas sin depender de eso y además sabes **qué botón** funciona mejor gracias a la ubicación.
- **La página de gracias.** Es la forma más fiable de contar formularios enviados: si alguien llega a /gracias, es que el envío salió bien. La guía del [formulario de contacto o cotización](/guias/formulario-de-contacto-cotizacion-web-con-ia) explica cómo montar esa confirmación.
- **Nada de datos personales.** Lo exigen las condiciones de Google Analytics, como verás en la sección de privacidad.

## Paso 3: comprueba que funciona (antes de esperar un mes)

No esperes a fin de mes para descubrir que no se midió nada. Analytics tiene un informe de **Tiempo real** que muestra la actividad de los últimos minutos.

1. Abre Analytics en la computadora, en **Informes > Tiempo real**.
2. En tu teléfono, **con datos móviles** (no con el wifi del negocio), abre tu web.
3. En unos segundos deberías ver un usuario activo en el informe.
4. Toca el botón de WhatsApp (puedes cerrar WhatsApp sin enviar nada), el de llamar (cuelga antes de que suene) y el de reservar.
5. En la tarjeta de eventos del informe de Tiempo real deberían aparecer clic_whatsapp, clic_llamar y clic_reservar.
6. Envía un formulario de prueba con datos ficticios, que llegues a /gracias y comprueba que aparece la visita a esa página.

Si no aparece nada, las causas más comunes son: el código no está en todas las páginas, el ID de medición está mal copiado, el navegador tiene un bloqueador de anuncios que impide la medición (prueba en otro navegador) o la web publicada todavía no tiene los cambios (vuelve a publicar).

### Hoja de pruebas

| Prueba | Qué deberías ver | ¿Funciona? |
|---|---|---|
| Abrir la portada desde el teléfono | 1 usuario en Tiempo real | [ ] |
| Botón WhatsApp de la cabecera | clic_whatsapp | [ ] |
| Botón WhatsApp flotante | clic_whatsapp (otra ubicación) | [ ] |
| Botón Llamar | clic_llamar | [ ] |
| Botón Reservar o Pedir | clic_reservar | [ ] |
| Formulario de prueba | Visita a /gracias | [ ] |
| Página de servicios y contacto | Aparecen en las páginas vistas | [ ] |

## Paso 4: los ajustes del primer día

Con los datos llegando, dedica diez minutos a estos ajustes en **Administrar**:

### 1. Amplía el tiempo de conservación de datos

En la configuración de **Retención de datos**, las propiedades estándar pueden elegir entre 2 y 14 meses. Elige **14 meses**. Según la ayuda de Google, este ajuste no afecta a los informes estándar, pero sí a las exploraciones y a los embudos; con 14 meses podrás comparar este diciembre con el del año que viene.

### 2. Excluye tus propias visitas

Tú y tu equipo abrís la web muchas veces al día para revisarla. Esas visitas inflan los datos. En la configuración de la etiqueta del flujo de datos puedes **definir el tráfico interno** con la dirección IP de la conexión del negocio, y después activar el **filtro de datos** de tráfico interno. Ten en cuenta que solo excluye las visitas desde esa conexión; si revisas la web con los datos del teléfono, contarán igual.

### 3. Vincula Search Console

En **Vinculaciones de productos**, vincula tu propiedad de Search Console. Así podrás ver en Analytics con qué búsquedas llegó la gente a tu web, junto con lo que hizo después.

### 4. Revisa quién tiene acceso

En **Administración de acceso**, comprueba que la cuenta del negocio es administradora y que nadie que ya no trabaja contigo sigue teniendo acceso. Si te ayuda un diseñador o una agencia, dales acceso con su propio correo, no tu contraseña, y retíraselo cuando terminen.

## Paso 5: marca lo que importa como «evento clave»

Analytics registra decenas de eventos (visitas a páginas, desplazamientos, clics). Para no perderte, marca como **evento clave** solo las acciones que te traen clientes: clic_whatsapp, clic_llamar, clic_reservar y formulario_enviado.

### Cómo crear el evento del formulario sin código

Los tres primeros ya llegan con su nombre gracias al código del paso 2. El del formulario lo creas a partir de la visita a la página de gracias:

1. Ve a **Administrar > Visualización de datos > Eventos** y pulsa **Crear evento**.
2. Ponle el nombre formulario_enviado.
3. Elige crearlo **sin código**, a partir del evento page_view, con la dirección de tu página /gracias.
4. Activa el interruptor **Marcar como evento clave** y guarda.

Para los otros tres, cuando aparezcan en la lista de eventos (puede tardar hasta un día después de las pruebas), activa también **Marcar como evento clave**. Para marcar eventos clave hace falta un rol de «Profesional del marketing» o superior en la propiedad; si eres administrador, lo tienes.

### Si no puedes tocar el código

Si tu plataforma no te deja añadir los eventos del paso 2, todavía puedes aprovechar la medición mejorada para WhatsApp: crea un evento nuevo **sin código** que se active cuando el evento click tenga un link_url que contenga «wa.me», llámalo clic_whatsapp y márcalo como clave. Para las llamadas no hay atajo equivalente; te queda contar las llamadas que entran desde el Perfil de Empresa en sus estadísticas y preguntar a cada cliente cómo te encontró.

## Paso 6: saber de dónde viene cada cliente

Saber que 30 personas tocaron WhatsApp está bien. Saber que 20 de ellas venían de tu Perfil de Empresa en Google cambia dónde pones tu tiempo.

Analytics clasifica las visitas por **canal**: búsqueda orgánica (Google sin anuncios), directo, redes sociales, referencias de otras webs. Lo ves en **Informes > Adquisición > Adquisición de tráfico**. El problema es que algunas fuentes llegan mal clasificadas o mezcladas: las visitas desde el botón «Sitio web» de tu Perfil de Empresa suelen aparecer como búsqueda orgánica de Google, igual que las de la búsqueda normal, y las del enlace de tu biografía de Instagram pueden llegar como directas si se abren dentro de la app.

### La solución: enlaces etiquetados (UTM)

Puedes añadir al final de cada enlace que pones fuera de la web unas etiquetas que Analytics lee: los **parámetros UTM**. No cambian nada para el cliente; solo le dicen a Analytics de dónde vino. Los tres que necesitas son utm_source (de dónde), utm_medium (qué tipo de canal) y utm_campaign (para qué).

Ejemplos de etiquetas para cada lugar (la fuente va en utm_source, el medio en utm_medium y la campaña en utm_campaign):

| Dónde pones el enlace | Fuente · medio | Campaña |
|---|---|---|
| Botón «Sitio web» del Perfil de Empresa | google · perfil | gbp |
| Biografía de Instagram | instagram · social | bio |
| Código QR de la tarjeta o la camioneta | qr · impreso | tarjeta |
| Firma del correo | correo · firma | firma |

Así queda, por ejemplo, el enlace del Perfil de Empresa (sustituye tunegocio.com por tu dominio):

```
https://tunegocio.com/?utm_source=google&utm_medium=perfil&utm_campaign=gbp
```

En Analytics aparecerá como «google / perfil», separado del resto de visitas que llegan desde Google.

Reglas para que funcionen:

- **Siempre en minúsculas** y siempre escritos igual. «Instagram» e «instagram» aparecen como dos fuentes distintas.
- **Solo en enlaces que pones fuera** de la web. Nunca los uses en los enlaces internos de tu propia web: cortan la sesión y la atribuyen mal.
- **Apúntalos en una lista** para recordar qué enlace va en cada sitio.

Para verlos, en el informe de Adquisición de tráfico cambia la dimensión a **Fuente/medio de la sesión**.

Si tu web aparece cada vez más por búsquedas locales, la guía de [SEO local](/guias/seo-local-pagina-web-negocio) explica cómo mejorar esa fuente; Analytics te dirá si el esfuerzo se traduce en contactos.

## Paso 7: los cuatro informes que importan

No hace falta aprender todo Analytics. Para un negocio local, cuatro vistas responden casi todo:

1. **Informes > Adquisición > Adquisición de tráfico.** Cuántas sesiones llegaron de cada fuente y cuántos eventos clave generó cada una.
2. **Informes > Interacción > Eventos.** Cuántas veces ocurrió cada evento (clic_whatsapp, clic_llamar...) en el periodo.
3. **Informes > Interacción > Páginas y pantallas.** Qué páginas se visitan más. Si tu página de servicios casi no recibe visitas, quizá no está bien enlazada desde la portada.
4. **Informes > Tecnología > Descripción general**, para ver qué parte de las visitas llega desde el teléfono. En casi todos los negocios locales será la mayoría, lo que confirma que la web debe pensarse primero para el celular.

Para cada informe, elige arriba a la derecha el **periodo**: el mes pasado completo, y compáralo con el mes anterior.

### Ejercicio resuelto: ¿qué canal trae más contactos?

Los números de este ejemplo son **inventados** para practicar el cálculo; sustitúyelos por los tuyos. Un taller de reparación de electrodomésticos mira el mes pasado en Analytics y anota:

- Sesiones totales: **820**.
- Eventos clave: **37** clic_whatsapp, **21** clic_llamar y **6** formulario_enviado. En total, 37 + 21 + 6 = **64** acciones de contacto.

La **tasa de contacto** del mes es 64 ÷ 820 = 0,078, es decir, alrededor del **7,8 %**: de cada 100 sesiones, unas 8 terminan en un toque de contacto.

Después mira la misma información por fuente:

| Fuente | Sesiones · acciones | Tasa de contacto |
|---|---|---|
| Perfil de Empresa (enlace etiquetado) | 210 · 29 | 29 ÷ 210 = 13,8 % |
| Google orgánico | 340 · 22 | 22 ÷ 340 = 6,5 % |
| Instagram | 150 · 7 | 7 ÷ 150 = 4,7 % |
| Directo | 120 · 6 | 6 ÷ 120 = 5,0 % |

Comprobación: 210 + 340 + 150 + 120 = 820 sesiones, y 29 + 22 + 7 + 6 = 64 acciones. Cuadra con el total.

¿Qué conclusiones saca el taller?

- El **Perfil de Empresa** trae menos visitas que Google orgánico, pero quien llega desde ahí contacta con más del doble de frecuencia. Mantener el perfil al día, con fotos y reseñas recientes, es una de las tareas más rentables.
- **Instagram** trae visitas, pero pocas terminan en contacto. Puede ser normal (la gente mira por curiosidad) o una señal de que la página a la que lleva el enlace no tiene el botón de WhatsApp a la vista.
- La búsqueda orgánica trae el mayor volumen: vale la pena revisar en Search Console con qué búsquedas llegan.

### Del clic al cliente: cruza los datos con tu registro

El último paso es comparar los clics con lo que pasó de verdad. Siguiendo el ejemplo, el taller revisa su WhatsApp Business y cuenta que ese mes **22 personas** escribieron diciendo que venían de la web. De 37 toques en el botón, 22 conversaciones: 22 ÷ 37 = 0,59, alrededor del **59 %**. El resto abrió WhatsApp y no envió el mensaje.

Si ese porcentaje es bajo, revisa el mensaje predefinido del botón: un texto claro y fácil de enviar ayuda a que el cliente no se quede a medias. La guía del [botón de WhatsApp](/guias/boton-whatsapp-pagina-web) explica cómo prepararlo.

Para saber de dónde viene cada conversación, un truco sencillo es que el mensaje predefinido del botón de la web sea distinto del que usas en otros canales, por ejemplo: «Hola, vi su página web y quería información sobre...».

## Plantilla de revisión mensual (para copiar)

Una vez al mes, 15 minutos, rellena esta tabla. Al cabo de unos meses verás la tendencia sin abrir Analytics.

| Mes · sesiones | Acciones de contacto (WhatsApp / llamar / formulario / reservar) | Mejor fuente · cambio que harás |
|---|---|---|
| [mes] · [ ] | [ ] / [ ] / [ ] / [ ] | [ ] · [ ] |
| | | |

Y responde tres preguntas:

1. ¿Subieron o bajaron las acciones de contacto respecto al mes anterior? ¿Por qué crees?
2. ¿Qué página se visita mucho pero casi no genera contactos? Revisa que tenga un botón claro.
3. ¿Qué fuente trae contactos y merece más tiempo?

## Qué mirar según tu tipo de negocio

### Restaurantes y food trucks

Lo más importante: toques en «Pedir» (WhatsApp o plataforma de pedidos), en «Llamar» y visitas a la página del menú. Compara por día de la semana: si los viernes la página del menú se visita mucho, asegúrate de que el menú de la web está actualizado antes del fin de semana. Si el food truck cambia de ubicación, mira si la página o sección de «Dónde estamos hoy» recibe visitas: indica que la gente la usa y que tiene que estar al día.

### Contratistas y servicios a domicilio

Lo más importante: clic_llamar (las urgencias se llaman, no se escriben), formularios de cotización y WhatsApp. Mira qué páginas de servicio generan más contactos. Si piensas pedir fotos del trabajo en la cotización, el [prompt de cotización con fotos para contratistas](/prompts/contratistas/cotizacion-fotos-contratista) incluye un formulario pensado para eso, con su página de confirmación.

### Barberías y salones

Lo más importante: clic_reservar y WhatsApp. Si usas una plataforma de reservas externa, Analytics registra el clic que sale hacia ella, pero no si la reserva se completó; para eso, mira las estadísticas de la propia plataforma y compara.

### Realtors e inmobiliarias

Lo más importante: solicitudes de cita o de llamada, WhatsApp y las páginas de propiedades o zonas más visitadas. Si una zona recibe muchas visitas, puede merecer más contenido o más publicaciones en redes.

## Privacidad: lo que exigen las condiciones de Analytics

Al usar Google Analytics aceptas sus condiciones de servicio. Entre otras cosas, la sección de privacidad pide:

- **No enviar a Google información que identifique a una persona.** Nada de nombres, teléfonos ni correos en los eventos, en los parámetros ni en las direcciones de las páginas.
- **Tener una política de privacidad** adecuada y cumplirla, con aviso de las cookies que se usan para recoger datos.
- **Informar de que usas Google Analytics** y de cómo recoge y procesa los datos, por ejemplo con un enlace destacado a la página de Google sobre cómo usa la información de los sitios que usan sus servicios.
- **Pedir el consentimiento** para las cookies cuando la ley aplicable lo exija.

### El error que más se repite: datos personales en la dirección

Algunos formularios hechos con IA envían los datos por la dirección de la página. Después de enviarlos, la URL queda algo así como «/gracias?nombre=Ana&telefono=3055550142». Analytics registra esa dirección completa, con el nombre y el teléfono dentro, y eso incumple las condiciones.

Comprueba después de enviar el formulario de prueba que la dirección de la página de gracias es limpia (solo «/gracias»). Si no lo es, pide a la herramienta de IA: «El formulario debe enviar los datos por el método POST y redirigir a /gracias sin ningún parámetro en la dirección». Repite la prueba.

### Lo que conviene decir en tu política de privacidad

Un párrafo sencillo basta para empezar; revísalo con quien te ayude con los temas legales del negocio:

> «Usamos Google Analytics para conocer de forma agregada cuántas personas visitan esta web, desde dónde llegan y qué páginas y botones usan. Google Analytics usa cookies y recoge datos como el tipo de dispositivo, el navegador y la ubicación aproximada. No enviamos a Google su nombre, teléfono ni correo. Puede obtener más información sobre cómo usa Google estos datos en policies.google.com/technologies/partner-sites.»

## Usa la IA para interpretar tus datos

Si los números te abruman, la IA puede ayudarte a leerlos. Copia los totales de tu plantilla mensual (nunca datos de clientes) y usa este prompt:

```
Soy dueño de un [TIPO DE NEGOCIO] en [CIUDAD]. Estos son los datos de Google Analytics de mi web de los dos últimos meses:

[PEGA AQUÍ TU TABLA: sesiones, acciones de contacto por tipo, sesiones y acciones por fuente, páginas más visitadas]

1. Calcula la tasa de contacto total y por fuente de cada mes, y muestra las cuentas.
2. Dime en tres frases qué cambió de un mes a otro.
3. Propón como máximo tres cambios concretos en mi web o en mis canales para el mes que viene, ordenados por facilidad.
4. No inventes datos que no estén en la tabla. Si falta algo para sacar una conclusión, dímelo.
```

Revisa las cuentas que te devuelva: la IA también se equivoca con los números. Con una calculadora, comprueba al menos el total.

## Si cambias de web o de plataforma

Las webs hechas con IA se rehacen con facilidad: un día pruebas otra herramienta, cambias el diseño o pasas a otro servicio de publicación. Cada cambio es un momento en que la medición suele romperse sin que nadie lo note. Antes de publicar la web nueva, repasa esta lista:

1. **Usa la misma propiedad y el mismo ID de medición.** No crees una propiedad nueva; si lo haces, pierdes la comparación con los meses anteriores.
2. **Vuelve a pedirle a la IA los eventos** clic_whatsapp, clic_llamar y clic_reservar con el prompt del paso 2. Las herramientas suelen regenerar los botones y borrar el código que tenían.
3. **Conserva la página /gracias** con la misma dirección, o actualiza el evento formulario_enviado si la cambias.
4. **Repite la hoja de pruebas** en Tiempo real el mismo día del cambio.
5. **Anota la fecha del cambio** en tu plantilla mensual. Si las cifras suben o bajan de golpe ese mes, sabrás por qué.

Si además cambias de dominio, recuerda actualizar los enlaces etiquetados del Perfil de Empresa, Instagram y los códigos QR, y sigue los pasos que explica la guía de Search Console para los cambios de dirección.

## Errores frecuentes

- **Instalar la etiqueta dos veces.** Todas las cifras salen dobles. Revísalo en Tiempo real: una visita tuya debe contar una sola vez.
- **Medirlo todo y no mirar nada.** Bastan cuatro eventos clave y una revisión al mes.
- **Confiar en la medición mejorada para las llamadas.** Crea tu propio evento clic_llamar.
- **Contar formularios con el evento form_submit** sin comprobar que funciona con tu formulario. La página de gracias es más fiable.
- **Usar UTM en enlaces internos.** Rompe los informes de fuentes.
- **Olvidar el periodo de comparación.** Un mes malo puede ser solo un mes con un festivo largo; compara con el mismo mes del año anterior cuando tengas datos.
- **Dejar la cuenta de Analytics a nombre de quien hizo la web.** El acceso debe ser del negocio.
- **Leer los clics como ventas.** Un clic en WhatsApp no es un cliente. Cruza los datos con tu registro.

## Preguntas frecuentes

### ¿Google Analytics es gratis?

La versión estándar de Google Analytics no tiene coste. Es la que necesita un negocio local.

### ¿Analytics hace que mi web aparezca mejor en Google?

No. Analytics mide; no influye en tu posición. Lo que te ayuda es usar lo que aprendes (qué páginas funcionan, qué fuentes traen contactos) para mejorar la web.

### ¿Por qué Analytics y el Perfil de Empresa dan números distintos?

Porque miden cosas distintas. El Perfil de Empresa cuenta, entre otras cosas, las llamadas y los clics en «Sitio web» desde la ficha; Analytics cuenta lo que pasa una vez dentro de la web. Alguien puede llamar desde la ficha sin entrar nunca en la web.

### ¿Cuánto tarda en aparecer la información?

En el informe de Tiempo real, en segundos. En los informes normales, los datos pueden tardar hasta un día en procesarse, y un evento recién creado no aparece en la lista hasta que Analytics lo procesa. Por eso conviene probar con Tiempo real y revisar los informes al día siguiente.

### ¿Necesito un aviso de cookies?

Depende de la ley que se aplique a tus visitantes. Las condiciones de Google Analytics piden informar del uso de cookies en la política de privacidad y pedir consentimiento cuando la ley lo exija. Si dudas en tu caso, consúltalo con un profesional.

### ¿Puedo ver cuántas personas me llamaron desde la web?

Puedes ver cuántas tocaron el botón de llamar (con el evento clic_llamar). Que la llamada se completara, y quién era, solo lo sabes por tu teléfono. Cruza los dos datos.

## Resumen

- Analytics mide lo que pasa **dentro de tu web**; Search Console, lo que pasa **en Google**; el Perfil de Empresa, lo que pasa **en tu ficha**.
- Instálalo **una sola vez** por página, con la casilla de tu plataforma o con el prompt de esta guía.
- Crea eventos propios para **WhatsApp, llamar y reservar**, y cuenta los formularios con una **página de gracias**.
- **Comprueba en Tiempo real** que todo funciona el mismo día.
- Haz los ajustes del primer día: **14 meses** de conservación, **tráfico interno** excluido, **Search Console** vinculado y **accesos** revisados.
- Marca como **eventos clave** solo las acciones que traen clientes.
- Etiqueta con **UTM** los enlaces del Perfil de Empresa, Instagram y códigos QR.
- Revisa **cuatro informes una vez al mes** y cruza los clics con tu registro de clientes.
- **Nunca envíes datos personales** a Analytics y explica su uso en tu política de privacidad.

## Fuentes

- Ayuda de Google Analytics. [Eventos de medición optimizada](https://support.google.com/analytics/answer/9216061?hl=es-419).
- Ayuda de Google Analytics. [Crear o modificar eventos clave](https://support.google.com/analytics/answer/12844695?hl=es).
- Ayuda de Google Analytics. [Retención de datos](https://support.google.com/analytics/answer/7667196?hl=es-mx).
- Ayuda de Google Analytics. [Creadores de URLs: recopilar datos de campañas con URLs personalizadas](https://support.google.com/analytics/answer/10917952).
- Google Analytics. [Condiciones de servicio de Google Analytics](https://support.google.com/analytics/answer/7124332?hl=en).

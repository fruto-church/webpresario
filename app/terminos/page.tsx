import Link from 'next/link';
import type { Metadata } from 'next';
import { OPERADOR } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Términos de uso',
  description: 'Condiciones para usar los prompts, ejemplos y guías de Webpresario.',
  alternates: { canonical: '/terminos' },
};

export default function Terminos() {
  return (
    <article className="detalle">
      <div className="contenedor">
        <h1>Términos de uso</h1>
        <div className="prosa">
          <p className="meta">Última actualización: 9 de diciembre de 2026.</p>
          <p>Al usar webpresario.co («Webpresario»), sitio operado por {OPERADOR}, aceptas estas condiciones.</p>
          <h2>Uso de los prompts</h2>
          <p>
            Puedes copiar, modificar y usar los prompts de Webpresario para crear la web de tu propio negocio o la de tus
            clientes. No puedes volver a publicar la colección de prompts ni las guías, total o parcialmente, como si
            fueran tuyas, ni venderlas como producto.
          </p>
          <h2>Resultados de la inteligencia artificial</h2>
          <p>
            Los prompts son instrucciones para herramientas de terceros. Lo que esas herramientas generen depende de
            ellas y puede contener errores. Antes de publicar, revisa que los datos, precios, horarios, avisos legales y
            permisos de tu web sean correctos y cumplan las normas que te aplican. Webpresario no responde de lo que
            publiques.
          </p>
          <h2>Información de las guías</h2>
          <p>
            Las guías son informativas y no sustituyen el consejo de un abogado, un contador o la autoridad que regula tu
            actividad. Cuando un requisito depende de tu estado, tu ciudad o tu proveedor, confírmalo con la fuente
            oficial.
          </p>
          <h2>Ejemplos</h2>
          <p>Los negocios, nombres, teléfonos y precios de los ejemplos son ficticios.</p>
          <h2>Enlaces y servicios de terceros</h2>
          <p>
            Webpresario enlaza a herramientas y servicios de terceros, incluido ForgeFlow, servicio hermano de este
            sitio. Cada uno tiene sus propias condiciones.
          </p>
          <h2>Contacto</h2>
          <p>
            Para cualquier duda sobre estos términos, usa la página de <Link href="/contacto">contacto</Link>.
          </p>
        </div>
      </div>
    </article>
  );
}

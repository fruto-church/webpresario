import type { Metadata } from 'next';
import { CONTACT_EMAIL, forgeflowLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Cómo contactar con Webpresario para sugerir un prompt, avisar de un error o pedir ayuda con la web de tu negocio.',
  alternates: { canonical: '/contacto' },
};

export default function Contacto() {
  return (
    <article className="detalle">
      <div className="contenedor">
        <h1>Contacto</h1>
        <div className="prosa">
          <p className="lead">¿Quieres sugerir un prompt para tu tipo de negocio, avisarnos de un error o pedir ayuda con tu web? Escríbenos.</p>
          {CONTACT_EMAIL ? (
            <p>
              Correo: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          ) : (
            <p>
              Por ahora atendemos los mensajes a través de ForgeFlow, nuestro servicio hermano:{' '}
              <a href={forgeflowLink('contacto', 'contacto')}>escríbenos desde la web de ForgeFlow</a> e indica que vienes de Webpresario.
            </p>
          )}
          <h2>Antes de escribir</h2>
          <ul>
            <li>Si encontraste un error en un prompt o una guía, dinos en qué página está y qué habría que corregir.</li>
            <li>Si quieres un prompt para un tipo de negocio que no está, cuéntanos qué negocio es y qué necesitan sus clientes en la web.</li>
            <li>No nos envíes contraseñas ni datos de pago: nunca los pedimos.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}

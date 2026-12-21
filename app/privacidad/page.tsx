import Link from 'next/link';
import type { Metadata } from 'next';
import { OPERADOR } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Qué datos trata Webpresario, para qué, con quién se comparten y cómo ejercer tus derechos.',
  alternates: { canonical: '/privacidad' },
};

export default function Privacidad() {
  return (
    <article className="detalle">
      <div className="contenedor">
        <h1>Política de privacidad</h1>
        <div className="prosa">
          <p className="meta">Última actualización: 21 de diciembre de 2026.</p>
          <p>
            Esta política explica cómo trata los datos personales webpresario.co («Webpresario»), sitio operado por {OPERADOR}.
          </p>
          <h2>Qué datos tratamos</h2>
          <ul>
            <li><strong>Datos técnicos de navegación.</strong> Nuestro proveedor de alojamiento registra datos técnicos de cada visita (como la dirección IP, el navegador y la página solicitada) para servir el sitio y protegerlo de abusos.</li>
            <li><strong>Mensajes que nos envías.</strong> Si nos escribes, usamos tu nombre, tu forma de contacto y tu mensaje solo para responderte.</li>
          </ul>
          <p>Webpresario no tiene cuentas de usuario ni formularios de pago, y no vendemos datos personales.</p>
          <h2>Cookies, medición y publicidad</h2>
          <p>
            Usamos Google Analytics para contar visitas y saber qué páginas se leen y de dónde llegan. Usa cookies y
            recibe datos como la página, el tipo de dispositivo y la ubicación aproximada. No le enviamos lo que nos
            escribes. Puedes bloquear las cookies en tu navegador y el sitio funciona igual.
          </p>
          <p>
            Por ahora, Webpresario no muestra publicidad de terceros. Si en el futuro activamos una herramienta de
            publicidad, como Google AdSense, actualizaremos esta página antes de
            hacerlo. En ese caso, terceros como Google podrían usar cookies para mostrar anuncios según tus visitas a
            este y otros sitios. Puedes consultar{' '}
            <a href="https://policies.google.com/technologies/partner-sites">cómo usa Google la información de los sitios que usan sus servicios</a>{' '}
            y desactivar la publicidad personalizada en la <a href="https://adssettings.google.com">configuración de anuncios de Google</a>.
          </p>
          <h2>Enlaces a otros sitios</h2>
          <p>
            Algunas páginas enlazan a ForgeFlow y a otras webs. Cuando sales de Webpresario se aplica la política de
            privacidad de ese sitio. Los enlaces a ForgeFlow llevan parámetros en la dirección (utm) que solo indican que
            la visita vino de Webpresario; no incluyen datos personales.
          </p>
          <h2>Tus derechos</h2>
          <p>
            Puedes pedirnos acceder, corregir o borrar los datos que tengamos sobre ti escribiéndonos desde la página de{' '}
            <Link href="/contacto">contacto</Link>. Responderemos en un plazo razonable.
          </p>
          <h2>Menores</h2>
          <p>Webpresario está dirigido a adultos que tienen o gestionan un negocio y no recoge a sabiendas datos de menores.</p>
          <h2>Cambios</h2>
          <p>Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha.</p>
        </div>
      </div>
    </article>
  );
}

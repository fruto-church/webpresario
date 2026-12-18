import Link from 'next/link';
import { SECTORS } from '@/lib/sectors';
import { forgeflowLink } from '@/lib/site';

export default function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <div>
          <p className="rotulo" style={{ fontSize: 24, margin: '0 0 10px' }}>Webpresario</p>
          <p className="legal">
            Prompts y guías en español para que los dueños de negocios creen su web con IA. Webpresario es un proyecto
            hermano de <a href={forgeflowLink('pie', 'footer')}>ForgeFlow</a>, que responde llamadas y mensajes de
            negocios locales.
          </p>
        </div>
        <div>
          <p style={{ fontWeight: 750, margin: '0 0 8px' }}>Prompts por negocio</p>
          <ul>
            {SECTORS.map((s) => (
              <li key={s.slug}>
                <Link href={`/prompts/${s.slug}`}>{s.short}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p style={{ fontWeight: 750, margin: '0 0 8px' }}>Webpresario</p>
          <ul>
            <li><Link href="/guias">Guías</Link></li>
            <li><Link href="/explorador">Explorador de ideas</Link></li>
            <li><Link href="/sobre">Quiénes somos</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
            <li><Link href="/privacidad">Privacidad</Link></li>
            <li><Link href="/terminos">Términos de uso</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

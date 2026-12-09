import Link from 'next/link';
import type { Metadata } from 'next';
import { SECTORS } from '@/lib/sectors';
import { PROMPTS, promptsBySector } from '@/lib/prompts';
import Toldo from '@/components/Toldo';
import TarjetaPrompt from '@/components/TarjetaPrompt';

export const metadata: Metadata = {
  title: 'Prompts para crear la página web de tu negocio con IA',
  description: `${PROMPTS.length} prompts en español para crear con IA la web de un restaurante, un contratista, un realtor o una barbería. Cópialos, completa tus datos y publica.`,
  alternates: { canonical: '/prompts' },
};

export default function Prompts() {
  return (
    <>
      <section className="portada" style={{ paddingBottom: 24 }}>
        <div className="contenedor" style={{ display: 'block' }}>
          <h1>Prompts para crear la web de tu negocio</h1>
          <p className="lead">
            Elige tu tipo de negocio. Cada prompt trae un ejemplo con un negocio ficticio, el texto listo para copiar y
            consejos para adaptarlo.
          </p>
        </div>
      </section>
      {SECTORS.map((s) => (
        <section key={s.slug} className="bloque" style={{ paddingTop: 24 }} aria-labelledby={`s-${s.slug}`}>
          <div className="contenedor">
            <Toldo colores={s.awning} bajo />
            <div className="cabeza-bloque" style={{ marginTop: 18 }}>
              <h2 id={`s-${s.slug}`}>{s.name}</h2>
              <Link href={`/prompts/${s.slug}`}>Ver la página de {s.short.toLowerCase()}</Link>
            </div>
            <div className="prompts">
              {promptsBySector(s.slug).map((p) => (
                <TarjetaPrompt key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

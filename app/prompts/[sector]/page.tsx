import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SECTORS, getSector } from '@/lib/sectors';
import { promptsBySector } from '@/lib/prompts';
import { getGuias } from '@/lib/guias';
import Toldo from '@/components/Toldo';
import TarjetaPrompt from '@/components/TarjetaPrompt';
import BannerForgeFlow from '@/components/BannerForgeFlow';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl } from '@/lib/site';

type Params = { params: Promise<{ sector: string }> };

export function generateStaticParams() {
  return SECTORS.map((s) => ({ sector: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { sector } = await params;
  const s = getSector(sector);
  if (!s) return {};
  return {
    title: `Prompts para crear la web de ${s.short.toLowerCase()} con IA`,
    description: `Prompts en español, con ejemplos, para crear con IA la página web de ${s.name.toLowerCase()}: portada, servicios, contacto por WhatsApp y reseñas.`,
    alternates: { canonical: `/prompts/${s.slug}` },
  };
}

export default async function SectorPage({ params }: Params) {
  const { sector } = await params;
  const s = getSector(sector);
  if (!s) notFound();
  const lista = promptsBySector(s.slug);
  const guias = getGuias().filter((g) => !g.sector || g.sector === s.slug).slice(0, 3);
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Prompts', item: absoluteUrl('/prompts') },
            { '@type': 'ListItem', position: 3, name: s.short, item: absoluteUrl(`/prompts/${s.slug}`) },
          ],
        }}
      />
      <Toldo colores={s.awning} />
      <div className="contenedor">
        <nav className="migas" aria-label="Ruta">
          <ol>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/prompts">Prompts</Link></li>
            <li aria-current="page">{s.short}</li>
          </ol>
        </nav>
      </div>
      <section className="portada" style={{ paddingTop: 28, paddingBottom: 32 }}>
        <div className="contenedor" style={{ display: 'block' }}>
          <h1>Prompts para la web de {s.name.toLowerCase()}</h1>
          <p className="lead">{s.intro}</p>
          <p className="meta">Los ejemplos usan un negocio ficticio: {s.ejemplo.replace(' (negocio ficticio)', '')}.</p>
        </div>
      </section>
      <section className="bloque" style={{ paddingTop: 0 }}>
        <div className="contenedor">
          <div className="prompts">
            {lista.map((p) => (
              <TarjetaPrompt key={p.slug} p={p} />
            ))}
          </div>
          <BannerForgeFlow sector={s.slug} campaign={`sector-${s.slug}`} />
          {guias.length > 0 && (
            <>
              <h2>Guías para tu web</h2>
              <div className="guias">
                {guias.map((g) => (
                  <Link key={g.slug} href={`/guias/${g.slug}`} className="guia">
                    <span className="rotulo">{g.h1}</span>
                    <p>{g.description}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

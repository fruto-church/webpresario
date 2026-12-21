import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getGuia, getGuias, fechaLarga } from '@/lib/guias';
import BannerForgeFlow from '@/components/BannerForgeFlow';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl } from '@/lib/site';

const AUTOR = { '@type': 'Person', name: 'A. Vera', url: absoluteUrl('/sobre') };

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getGuias().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuia(slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guias/${g.slug}` },
    openGraph: { type: 'article', title: g.title, description: g.description, url: `/guias/${g.slug}`, publishedTime: g.date, modifiedTime: g.updated },
  };
}

export default async function GuiaPage({ params }: Params) {
  const { slug } = await params;
  const g = getGuia(slug);
  if (!g) notFound();
  const otras = getGuias().filter((x) => x.slug !== g.slug).slice(0, 4);
  const url = absoluteUrl(`/guias/${g.slug}`);
  const faq = g.faq && g.faq.length > 0 ? g.faq : null;
  const faqSchema = g.faqSchema.length > 0 ? g.faqSchema : null;
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: g.h1,
              description: g.description,
              datePublished: g.date,
              dateModified: g.updated,
              inLanguage: 'es',
              mainEntityOfPage: url,
              author: AUTOR,
              publisher: { '@type': 'Organization', name: 'Webpresario', url: absoluteUrl('/') },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
                { '@type': 'ListItem', position: 2, name: 'Guías', item: absoluteUrl('/guias') },
                { '@type': 'ListItem', position: 3, name: g.h1, item: url },
              ],
            },
            ...(faqSchema
              ? [
                  {
                    '@type': 'FAQPage',
                    mainEntity: faqSchema.map((f) => ({
                      '@type': 'Question',
                      name: f.q,
                      acceptedAnswer: { '@type': 'Answer', text: f.a },
                    })),
                  },
                ]
              : []),
          ],
        }}
      />
      <div className="contenedor">
        <nav className="migas" aria-label="Ruta">
          <ol>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/guias">Guías</Link></li>
          </ol>
        </nav>
      </div>
      <article className="detalle">
        <div className="contenedor">
          <h1 style={{ maxWidth: '15em' }}>{g.h1}</h1>
          <p className="meta">
            Por A. Vera. Publicada el {fechaLarga(g.date)}
            {g.updated !== g.date ? `, actualizada el ${fechaLarga(g.updated)}` : ''}. Lectura de unos {Math.max(1, Math.round(g.words / 220))} minutos.
          </p>
          <div className="detalle-grid" style={{ marginTop: 24 }}>
            <div style={{ minWidth: 0 }}>
              <div className="prosa" dangerouslySetInnerHTML={{ __html: g.html }} />
              {faq && (
                <section className="prosa" aria-labelledby="preguntas-frecuentes" style={{ marginTop: 32 }}>
                  <h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>
                  {faq.map((f) => (
                    <div key={f.q}>
                      <h3>{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </section>
              )}
            </div>
            <aside>
              <BannerForgeFlow sector={g.sector} campaign={`guia-${g.slug}`} />
            </aside>
          </div>
        </div>
      </article>
      <section className="bloque gris" aria-labelledby="otras">
        <div className="contenedor">
          <h2 id="otras">Sigue leyendo</h2>
          <div className="guias">
            {otras.map((x) => (
              <Link key={x.slug} href={`/guias/${x.slug}`} className="guia">
                <span className="rotulo">{x.h1}</span>
                <p>{x.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

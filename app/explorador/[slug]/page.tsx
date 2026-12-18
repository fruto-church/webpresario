import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getGuia, getGuias, fechaLarga, DIR_EXPLORADOR } from '@/lib/guias';
import BannerForgeFlow from '@/components/BannerForgeFlow';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getGuias(DIR_EXPLORADOR).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuia(slug, DIR_EXPLORADOR);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/explorador/${g.slug}` },
    openGraph: { type: 'article', title: g.title, description: g.description, url: `/explorador/${g.slug}`, publishedTime: g.date, modifiedTime: g.updated },
  };
}

export default async function IdeaPage({ params }: Params) {
  const { slug } = await params;
  const g = getGuia(slug, DIR_EXPLORADOR);
  if (!g) notFound();
  const otras = getGuias(DIR_EXPLORADOR).filter((x) => x.slug !== g.slug).slice(0, 4);
  const url = absoluteUrl(`/explorador/${g.slug}`);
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
              author: { '@type': 'Organization', name: 'Webpresario', url: absoluteUrl('/') },
              publisher: { '@type': 'Organization', name: 'Webpresario', url: absoluteUrl('/') },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
                { '@type': 'ListItem', position: 2, name: 'Explorador de ideas', item: absoluteUrl('/explorador') },
                { '@type': 'ListItem', position: 3, name: g.h1, item: url },
              ],
            },
          ],
        }}
      />
      <div className="contenedor">
        <nav className="migas" aria-label="Ruta">
          <ol>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/explorador">Explorador de ideas</Link></li>
          </ol>
        </nav>
      </div>
      <article className="detalle">
        <div className="contenedor">
          <h1 style={{ maxWidth: '15em' }}>{g.h1}</h1>
          <p className="meta">
            Publicada el {fechaLarga(g.date)}
            {g.updated !== g.date ? `, actualizada el ${fechaLarga(g.updated)}` : ''}. Lectura de unos {Math.max(1, Math.round(g.words / 220))} minutos.
            {g.idea ? ` Idea número ${g.idea} del Explorador.` : ''}
            {g.puntaje ? ` Calificación (ingreso·facilidad·novedad, de 1 a 10): ${g.puntaje}.` : ''}
          </p>
          <p className="meta">Es una idea para investigar, no asesoría legal, fiscal ni financiera. Verifica los datos y consulta a un profesional antes de invertir.</p>
          <div className="detalle-grid" style={{ marginTop: 24 }}>
            <div className="prosa" dangerouslySetInnerHTML={{ __html: g.html }} />
            <aside>
              <BannerForgeFlow sector={g.sector} campaign={`explorador-${g.slug}`} />
            </aside>
          </div>
        </div>
      </article>
      <section className="bloque gris" aria-labelledby="otras">
        <div className="contenedor">
          <h2 id="otras">Más ideas</h2>
          <div className="guias">
            {otras.map((x) => (
              <Link key={x.slug} href={`/explorador/${x.slug}`} className="guia">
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

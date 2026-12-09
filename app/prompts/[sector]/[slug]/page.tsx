import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSector } from '@/lib/sectors';
import { PROMPTS, getPrompt, promptsBySector, ejemploPath, previewPath, TIPO_LABEL } from '@/lib/prompts';
import BotonCopiar from '@/components/BotonCopiar';
import BannerForgeFlow from '@/components/BannerForgeFlow';
import TarjetaPrompt from '@/components/TarjetaPrompt';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl } from '@/lib/site';

type Params = { params: Promise<{ sector: string; slug: string }> };

export function generateStaticParams() {
  return PROMPTS.map((p) => ({ sector: p.sector, slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { sector, slug } = await params;
  const p = getPrompt(sector, slug);
  if (!p) return {};
  const url = `/prompts/${p.sector}/${p.slug}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, images: [previewPath(p)] },
  };
}

export default async function PromptPage({ params }: Params) {
  const { sector, slug } = await params;
  const p = getPrompt(sector, slug);
  const s = getSector(sector);
  if (!p || !s) notFound();
  const otros = promptsBySector(s.slug).filter((x) => x.slug !== p.slug);
  const url = absoluteUrl(`/prompts/${p.sector}/${p.slug}`);
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
                { '@type': 'ListItem', position: 2, name: 'Prompts', item: absoluteUrl('/prompts') },
                { '@type': 'ListItem', position: 3, name: s.short, item: absoluteUrl(`/prompts/${s.slug}`) },
                { '@type': 'ListItem', position: 4, name: p.title, item: url },
              ],
            },
            {
              '@type': 'CreativeWork',
              name: p.title,
              description: p.description,
              url,
              inLanguage: 'es',
              image: absoluteUrl(previewPath(p)),
              publisher: { '@type': 'Organization', name: 'Webpresario', url: absoluteUrl('/') },
            },
          ],
        }}
      />
      <div className="contenedor">
        <nav className="migas" aria-label="Ruta">
          <ol>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/prompts">Prompts</Link></li>
            <li><Link href={`/prompts/${s.slug}`}>{s.short}</Link></li>
            <li aria-current="page">{TIPO_LABEL[p.tipo]}</li>
          </ol>
        </nav>
      </div>
      <article className="detalle">
        <div className="contenedor">
          <h1 style={{ maxWidth: '14em' }}>{p.title}</h1>
          <div className="detalle-grid">
            <div className="prosa" style={{ maxWidth: 'none' }}>
              {p.intro.map((t, i) => (
                <p key={i} className={i === 0 ? 'lead' : undefined}>{t}</p>
              ))}

              <h2 id="prompt">El prompt</h2>
              <p>Cópialo entero, pégalo en tu herramienta de IA y cambia todo lo que está entre corchetes por tus datos.</p>
              <div className="caja-prompt">
                <div className="barra">
                  <span>Prompt en español</span>
                  <BotonCopiar texto={p.prompt} />
                </div>
                <pre>{p.prompt}</pre>
              </div>

              <h2 id="ejemplo">Ejemplo</h2>
              <div className="marco-ejemplo">
                <iframe src={ejemploPath(p)} title={`Ejemplo: ${p.title}`} loading="lazy" />
              </div>
              <p className="pie-marco">
                Ejemplo de referencia hecho por Webpresario con la estructura de este prompt y un negocio ficticio ({s.ejemplo.replace(' (negocio ficticio)', '')}).
                Los recuadros de color marcan dónde van tus fotos. Lo que te genere tu herramienta de IA será distinto.{' '}
                <a href={ejemploPath(p)} target="_blank" rel="noopener">Abrir el ejemplo a pantalla completa</a>.
              </p>

              <h2 id="usar">Cómo usar este prompt</h2>
              <ol>
                <li>Junta antes tus datos: nombre, teléfono con código de país, dirección, horario y, si aplica, precios. Tenerlos a mano evita que la IA rellene huecos.</li>
                <li>Abre tu herramienta de IA para crear páginas web, pega el prompt y reemplaza los corchetes. Si alguno no aplica a tu negocio, bórralo.</li>
                <li>Revisa el resultado en el teléfono: que los botones abran WhatsApp o la llamada, que el horario sea el real y que no haya datos inventados.</li>
                <li>Cambia los marcadores de foto por fotos tuyas. Pide a la IA ajustes concretos («haz el botón más grande», «quita esta sección») en lugar de empezar de cero.</li>
                <li>Publica con tu dominio. En la <Link href="/guias/dominio-hosting-publicar-web-hecha-con-ia">guía de dominio y publicación</Link> te explicamos cómo.</li>
              </ol>

              <h2 id="adaptar">Cómo adaptarlo a tu negocio</h2>
              <ul>
                {p.adaptar.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
              <p>
                ¿Es tu primera web? Empieza por la <Link href="/guias/como-crear-pagina-web-negocio-con-ia">guía paso a paso para crear la web de tu negocio con IA</Link> y
                revisa la <Link href="/guias/que-debe-tener-la-web-de-un-negocio-local">lista de lo que debe tener la web de un negocio local</Link>.
              </p>
            </div>
            <aside>
              <BannerForgeFlow sector={s.slug} campaign={`prompt-${p.slug}`} />
            </aside>
          </div>
        </div>
      </article>
      <section className="bloque gris" aria-labelledby="mas">
        <div className="contenedor">
          <div className="cabeza-bloque">
            <h2 id="mas">Más prompts para {s.short.toLowerCase()}</h2>
            <Link href={`/prompts/${s.slug}`}>Ver todos</Link>
          </div>
          <div className="prompts">
            {otros.slice(0, 3).map((x) => (
              <TarjetaPrompt key={x.slug} p={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

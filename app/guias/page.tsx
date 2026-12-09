import Link from 'next/link';
import type { Metadata } from 'next';
import { getGuias } from '@/lib/guias';
import BannerForgeFlow from '@/components/BannerForgeFlow';

export const metadata: Metadata = {
  title: 'Guías para crear la web de tu negocio con IA',
  description: 'Guías en español, paso a paso, para que el dueño de un negocio cree, publique y mejore su página web con herramientas de inteligencia artificial.',
  alternates: { canonical: '/guias' },
};

export default function Guias() {
  const guias = getGuias();
  return (
    <section className="portada">
      <div className="contenedor" style={{ display: 'block' }}>
        <h1>Guías</h1>
        <p className="lead">Todo lo que hace falta para pasar del prompt a una web publicada que trae clientes, explicado sin tecnicismos.</p>
        <div className="guias" style={{ marginTop: 36 }}>
          {guias.map((g) => (
            <Link key={g.slug} href={`/guias/${g.slug}`} className="guia">
              <span className="rotulo">{g.h1}</span>
              <p>{g.description}</p>
            </Link>
          ))}
        </div>
        <BannerForgeFlow campaign="guias" />
      </div>
    </section>
  );
}

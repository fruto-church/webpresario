import Link from 'next/link';
import type { Metadata } from 'next';
import { getGuias, DIR_EXPLORADOR, fechaLarga } from '@/lib/guias';
import BannerForgeFlow from '@/components/BannerForgeFlow';

export const metadata: Metadata = {
  title: 'Explorador de ideas de negocios sin fronteras',
  description: 'Ideas de negocio legales, investigadas en todo el mundo y explicadas a fondo: qué son, cómo ganan dinero, cuánto cuesta empezar, cómo validarlas en 7 días y qué riesgos tienen.',
  alternates: { canonical: '/explorador' },
};

export default function Explorador() {
  const ideas = getGuias(DIR_EXPLORADOR);
  return (
    <section className="portada">
      <div className="contenedor" style={{ display: 'block' }}>
        <h1>Explorador de ideas de negocios sin fronteras</h1>
        <p className="lead">
          Ideas para generar ingresos que buscamos en cualquier país, idioma y nicho, y que adaptamos a emprendedores hispanos. Cada una
          viene explicada a fondo, con la evidencia que encontramos, lo que todavía no está comprobado, un plan para validarla en 7 días y sus
          riesgos legales.
        </p>
        <p style={{ marginTop: 12, fontSize: 15 }}>
          Son ideas para investigar, no asesoría legal, fiscal ni financiera. Verifica cada dato y consulta a un profesional antes de invertir.
        </p>
        {ideas.length === 0 ? (
          <p style={{ marginTop: 36 }}>Muy pronto publicaremos las primeras ideas.</p>
        ) : (
          <div className="guias" style={{ marginTop: 36 }}>
            {ideas.map((g) => (
              <Link key={g.slug} href={`/explorador/${g.slug}`} className="guia">
                <span className="rotulo">
                  {g.idea ? `Idea ${g.idea}: ` : ''}
                  {g.h1}
                </span>
                <p>{g.description}</p>
                <p style={{ fontSize: 14, marginTop: 8 }}>
                  {fechaLarga(g.date)}
                  {g.puntaje ? ` · Ingreso·Facilidad·Novedad: ${g.puntaje}` : ''}
                </p>
              </Link>
            ))}
          </div>
        )}
        <BannerForgeFlow campaign="explorador" />
      </div>
    </section>
  );
}

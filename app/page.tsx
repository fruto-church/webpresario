import Link from 'next/link';
import type { Metadata } from 'next';
import { SECTORS } from '@/lib/sectors';
import { PROMPTS, promptsBySector } from '@/lib/prompts';
import { getGuias } from '@/lib/guias';
import Toldo from '@/components/Toldo';
import TarjetaPrompt from '@/components/TarjetaPrompt';
import BannerForgeFlow from '@/components/BannerForgeFlow';
import JsonLd from '@/components/JsonLd';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Inicio() {
  const destacados = ['web-completa-restaurante', 'web-completa-contratista', 'web-completa-realtor', 'web-completa-barberia', 'reservas-whatsapp-barberia', 'cotizacion-fotos-contratista']
    .map((s) => PROMPTS.find((p) => p.slug === s)!)
    .filter(Boolean);
  const guias = getGuias().slice(0, 5);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/`, description: SITE_DESCRIPTION, inLanguage: 'es' }} />
      <section className="portada">
        <div className="contenedor">
          <div>
            <h1>La web de tu negocio, hecha con IA y en español.</h1>
            <p className="lead">
              Copia un prompt pensado para tu tipo de negocio, pégalo en tu herramienta de IA y completa tus datos. Sin
              plantillas en inglés ni textos que no suenan a ti.
            </p>
            <div className="botones">
              <Link className="boton principal" href="/prompts">Elegir mi tipo de negocio</Link>
              <Link className="boton secundario" href="/guias/como-crear-pagina-web-negocio-con-ia">Leer la guía paso a paso</Link>
            </div>
          </div>
          <div className="demo-prompt">
            <div className="vista">
              <img src="/previews/web-completa-restaurante.webp" alt="Ejemplo de web de restaurante con la estructura de un prompt de Webpresario" width={1200} height={800} />
            </div>
            <div className="ficha" aria-label="Fragmento de un prompt">
              <p>Actúa como diseñador web especializado en restaurantes hispanos. Crea una página web de una sola página para mi restaurante…</p>
              <p className="nota">Así empieza el prompt. El ejemplo de arriba sigue su estructura, con un negocio ficticio.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bloque gris" aria-labelledby="tipos">
        <div className="contenedor">
          <div className="cabeza-bloque">
            <h2 id="tipos">¿Qué negocio tienes?</h2>
            <p>Cada tipo de negocio necesita cosas distintas en su web. Empieza por el tuyo.</p>
          </div>
          <div className="tiendas">
            {SECTORS.map((s) => (
              <Link key={s.slug} href={`/prompts/${s.slug}`} className="tienda">
                <Toldo colores={s.awning} />
                <div className="cuerpo">
                  <span className="rotulo">{s.short}</span>
                  <span style={{ fontSize: 16, color: 'var(--tinta-suave)' }}>{s.name}</span>
                  <span className="cuenta">{promptsBySector(s.slug).length} prompts</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bloque" aria-labelledby="como">
        <div className="contenedor">
          <h2 id="como">Cómo se usa</h2>
          <ol className="pasos">
            <li>
              <h3>Elige y copia el prompt</h3>
              <p>Cada prompt dice a la IA qué secciones crear, en qué orden y qué no debe inventar.</p>
            </li>
            <li>
              <h3>Pégalo en tu herramienta de IA</h3>
              <p>Funciona con los asistentes que crean páginas web a partir de texto. Reemplaza lo que está entre corchetes con tus datos.</p>
            </li>
            <li>
              <h3>Revisa y publica</h3>
              <p>Comprueba teléfono, horario y precios, pon tus fotos y publícala con tu dominio. Las guías te explican cada paso.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="bloque gris" aria-labelledby="populares">
        <div className="contenedor">
          <div className="cabeza-bloque">
            <h2 id="populares">Para empezar</h2>
            <Link href="/prompts">Ver los {PROMPTS.length} prompts</Link>
          </div>
          <div className="prompts">
            {destacados.map((p) => (
              <TarjetaPrompt key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="bloque" aria-labelledby="guias">
        <div className="contenedor">
          <div className="cabeza-bloque">
            <h2 id="guias">Guías</h2>
            <Link href="/guias">Todas las guías</Link>
          </div>
          <div className="guias">
            {guias.map((g) => (
              <Link key={g.slug} href={`/guias/${g.slug}`} className="guia">
                <span className="rotulo">{g.h1}</span>
                <p>{g.description}</p>
              </Link>
            ))}
          </div>
          <BannerForgeFlow campaign="inicio" />
        </div>
      </section>
    </>
  );
}

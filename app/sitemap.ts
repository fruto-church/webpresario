import type { MetadataRoute } from 'next';
import { PROMPTS } from '@/lib/prompts';
import { SECTORS } from '@/lib/sectors';
import { getGuias } from '@/lib/guias';
import { absoluteUrl } from '@/lib/site';

const LANZAMIENTO = '2026-12-09';

export default function sitemap(): MetadataRoute.Sitemap {
  const guias = getGuias();
  return [
    { url: absoluteUrl('/'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/prompts'), lastModified: LANZAMIENTO },
    ...SECTORS.map((s) => ({ url: absoluteUrl(`/prompts/${s.slug}`), lastModified: LANZAMIENTO })),
    ...PROMPTS.map((p) => ({ url: absoluteUrl(`/prompts/${p.sector}/${p.slug}`), lastModified: LANZAMIENTO })),
    { url: absoluteUrl('/guias'), lastModified: guias[0]?.updated || LANZAMIENTO },
    ...guias.map((g) => ({ url: absoluteUrl(`/guias/${g.slug}`), lastModified: g.updated })),
    { url: absoluteUrl('/sobre'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/contacto'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/privacidad'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/terminos'), lastModified: LANZAMIENTO },
  ];
}

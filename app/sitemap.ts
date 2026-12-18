import type { MetadataRoute } from 'next';
import { PROMPTS } from '@/lib/prompts';
import { SECTORS } from '@/lib/sectors';
import { getGuias, DIR_EXPLORADOR } from '@/lib/guias';
import { absoluteUrl } from '@/lib/site';

const LANZAMIENTO = '2026-12-08';

export default function sitemap(): MetadataRoute.Sitemap {
  const guias = getGuias();
  const ideas = getGuias(DIR_EXPLORADOR);
  return [
    { url: absoluteUrl('/'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/prompts'), lastModified: LANZAMIENTO },
    ...SECTORS.map((s) => ({ url: absoluteUrl(`/prompts/${s.slug}`), lastModified: LANZAMIENTO })),
    ...PROMPTS.map((p) => ({ url: absoluteUrl(`/prompts/${p.sector}/${p.slug}`), lastModified: LANZAMIENTO })),
    { url: absoluteUrl('/guias'), lastModified: guias[0]?.updated || LANZAMIENTO },
    ...guias.map((g) => ({ url: absoluteUrl(`/guias/${g.slug}`), lastModified: g.updated })),
    { url: absoluteUrl('/explorador'), lastModified: ideas[0]?.updated || LANZAMIENTO },
    ...ideas.map((g) => ({ url: absoluteUrl(`/explorador/${g.slug}`), lastModified: g.updated })),
    { url: absoluteUrl('/sobre'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/contacto'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/privacidad'), lastModified: LANZAMIENTO },
    { url: absoluteUrl('/terminos'), lastModified: LANZAMIENTO },
  ];
}

import { getGuias, DIR_EXPLORADOR } from '@/lib/guias';
import { PROMPTS } from '@/lib/prompts';
import { SECTORS } from '@/lib/sectors';
import { SITE_NAME, SITE_DESCRIPTION, absoluteUrl } from '@/lib/site';

// llms.txt (formato de llmstxt.org): resumen del sitio en Markdown para asistentes de IA.
// Se genera en la compilación a partir del mismo contenido que el sitemap, así que nunca queda desactualizado.
export const dynamic = 'force-static';

const linea = (titulo: string, path: string, descripcion?: string) =>
  `- [${titulo}](${absoluteUrl(path)})${descripcion ? `: ${descripcion}` : ''}`;

export function GET() {
  const partes: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    'Todo el contenido está en español y pensado para dueños de negocios hispanos, sobre todo en Florida. Autor de las guías: A. Vera.',
    '',
    '## Páginas principales',
    '',
    linea('Inicio', '/'),
    linea('Prompts por tipo de negocio', '/prompts', 'prompts en español para crear con IA la web de un restaurante, un contratista, un realtor o una barbería'),
    linea('Guías', '/guias', 'guías paso a paso para crear, publicar y mejorar la web de un negocio con IA'),
    linea('Explorador de ideas de negocio', '/explorador', 'ideas de negocio legales explicadas a fondo'),
    linea('Quiénes somos', '/sobre'),
    linea('Contacto', '/contacto'),
    linea('Texto completo para IA (llms-full.txt)', '/llms-full.txt', 'todas las guías y los prompts en Markdown'),
    '',
    '## Guías',
    '',
    ...getGuias().map((g) => linea(g.h1, `/guias/${g.slug}`, g.description)),
    '',
    '## Prompts',
    '',
  ];
  for (const s of SECTORS) {
    partes.push(`### ${s.name}`, '', linea(`Prompts para ${s.short.toLowerCase()}`, `/prompts/${s.slug}`));
    for (const p of PROMPTS.filter((x) => x.sector === s.slug)) {
      partes.push(linea(p.title, `/prompts/${s.slug}/${p.slug}`, p.description));
    }
    partes.push('');
  }
  partes.push(
    '## Optional',
    '',
    ...getGuias(DIR_EXPLORADOR).map((g) => linea(g.h1, `/explorador/${g.slug}`, g.description)),
    '',
  );
  return new Response(partes.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

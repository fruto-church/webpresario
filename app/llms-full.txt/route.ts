import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { getGuias } from '@/lib/guias';
import { PROMPTS } from '@/lib/prompts';
import { SECTORS } from '@/lib/sectors';
import { SITE_NAME, SITE_DESCRIPTION, absoluteUrl } from '@/lib/site';

// llms-full.txt: el texto completo de las guías y los prompts en Markdown, para asistentes de IA.
// Se genera en la compilación a partir de los mismos archivos que publica el sitio.
export const dynamic = 'force-static';

const DIR = path.join(process.cwd(), 'content', 'guias');

export function GET() {
  const partes: string[] = [
    `# ${SITE_NAME}: texto completo`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `Índice resumido: ${absoluteUrl('/llms.txt')}. Autor de las guías: A. Vera. Contenido en español.`,
    '',
    '## Guías',
    '',
  ];
  for (const g of getGuias()) {
    const { content } = matter(fs.readFileSync(path.join(DIR, `${g.slug}.md`), 'utf8'));
    partes.push(
      `### ${g.h1}`,
      '',
      `URL: ${absoluteUrl(`/guias/${g.slug}`)}`,
      `Publicada: ${g.date}${g.updated && g.updated !== g.date ? ` · Actualizada: ${g.updated}` : ''}`,
      '',
      // Baja un nivel los títulos del cuerpo para que cuelguen de la guía.
      content.trim().replace(/^(#{1,4}) /gm, '$1## '),
      '',
      '---',
      '',
    );
  }
  partes.push('## Prompts', '');
  for (const s of SECTORS) {
    partes.push(`### ${s.name}`, '');
    for (const p of PROMPTS.filter((x) => x.sector === s.slug)) {
      partes.push(
        `#### ${p.title}`,
        '',
        `URL: ${absoluteUrl(`/prompts/${s.slug}/${p.slug}`)}`,
        '',
        p.description,
        '',
        '```',
        p.prompt,
        '```',
        '',
      );
    }
  }
  return new Response(partes.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

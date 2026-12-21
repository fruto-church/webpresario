import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

export type Guia = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  date: string;
  updated: string;
  sector?: string;
  html: string;
  words: number;
  idea?: number;
  puntaje?: string;
  lente?: string;
  /** Preguntas frecuentes opcionales del frontmatter (`faq:` con `q` y `a`); se pintan al final de la guía. */
  faq?: { q: string; a: string }[];
  /** Preguntas frecuentes para el JSON-LD: las del frontmatter o, si no hay, las de la sección del cuerpo. */
  faqSchema: { q: string; a: string }[];
};

const DIR = path.join(process.cwd(), 'content', 'guias');
export const DIR_EXPLORADOR = path.join(process.cwd(), 'content', 'explorador');

/** Convierte Markdown en línea a texto plano (para el JSON-LD de las preguntas frecuentes). */
function textoPlano(md: string): string {
  const html = marked.parseInline(md, { async: false }) as string;
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Lee la sección «## Preguntas frecuentes» del cuerpo (cada «### pregunta» seguida de su respuesta)
 * para el JSON-LD FAQPage. La sección ya se ve en la página, así que no se vuelve a pintar.
 */
function faqDelCuerpo(md: string): { q: string; a: string }[] {
  const m = md.match(/^## Preguntas frecuentes[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!m) return [];
  return m[1]
    .split(/^### /m)
    .slice(1)
    .map((bloque) => {
      const [pregunta, ...resto] = bloque.split('\n');
      return { q: textoPlano(pregunta), a: textoPlano(resto.join('\n').trim()) };
    })
    .filter((f) => f.q && f.a);
}

function contarPalabras(md: string): number {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`|\-\[\]()]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

// Lista los artículos de una carpeta, del más reciente al más antiguo.
export function getGuias(dir: string = DIR): Guia[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => getGuia(f.replace(/\.md$/, ''), dir)!)
    .sort((a, b) =>
      a.date < b.date ? 1 : a.date > b.date ? -1 : (b.idea ?? 0) - (a.idea ?? 0) || a.title.localeCompare(b.title),
    );
}

export function getGuia(slug: string, dir: string = DIR): Guia | undefined {
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  let html = marked.parse(content, { async: false }) as string;
  const faqFront: { q: string; a: string }[] = Array.isArray(data.faq)
    ? data.faq
        .filter((x: { q?: unknown; a?: unknown }) => x && x.q && x.a)
        .map((x: { q: unknown; a: unknown }) => ({ q: String(x.q).trim(), a: String(x.a).trim() }))
    : [];
  html = html.replace(/<table>/g, '<div class="tabla"><table>').replace(/<\/table>/g, '</table></div>');
  return {
    slug,
    title: data.title,
    h1: data.h1 || data.title,
    description: data.description,
    date: String(data.date),
    updated: String(data.updated || data.date),
    sector: data.sector,
    idea: data.idea ? Number(data.idea) : undefined,
    puntaje: data.puntaje ? String(data.puntaje) : undefined,
    lente: data.lente ? String(data.lente) : undefined,
    faq: faqFront.length > 0 ? faqFront : undefined,
    faqSchema: faqFront.length > 0 ? faqFront : faqDelCuerpo(content),
    html,
    words: contarPalabras(content),
  };
}

export function fechaLarga(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${d} de ${meses[m - 1]} de ${y}`;
}

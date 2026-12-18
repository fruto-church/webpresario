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
};

const DIR = path.join(process.cwd(), 'content', 'guias');
export const DIR_EXPLORADOR = path.join(process.cwd(), 'content', 'explorador');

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
    html,
    words: contarPalabras(content),
  };
}

export function fechaLarga(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${d} de ${meses[m - 1]} de ${y}`;
}

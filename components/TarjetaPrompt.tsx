import Link from 'next/link';
import { PromptItem, TIPO_LABEL, previewWebpPath } from '@/lib/prompts';

export default function TarjetaPrompt({ p }: { p: PromptItem }) {
  return (
    <Link href={`/prompts/${p.sector}/${p.slug}`} className="tarjeta">
      <img src={previewWebpPath(p)} alt={`Vista del ejemplo: ${p.title}`} width={1200} height={800} loading="lazy" />
      <div className="cuerpo">
        <span className="tipo">{TIPO_LABEL[p.tipo]}</span>
        <h3>{p.title}</h3>
      </div>
    </Link>
  );
}

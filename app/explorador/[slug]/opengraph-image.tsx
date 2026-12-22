import { ogImage, OG_SIZE } from '@/lib/og';
import { getGuia, DIR_EXPLORADOR } from '@/lib/guias';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/site';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = SITE_NAME;

// Se genera la primera vez que alguien la pide y queda guardada un día, en vez de crear cientos de
// imágenes en cada publicación (eso llenaba el almacenamiento de Vercel).
export const revalidate = 86400;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImage(getGuia(slug, DIR_EXPLORADOR)?.title ?? SITE_TAGLINE, 'webpresario.co/explorador');
}

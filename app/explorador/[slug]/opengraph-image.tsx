import { ogImage, OG_SIZE } from '@/lib/og';
import { getGuia, getGuias, DIR_EXPLORADOR } from '@/lib/guias';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/site';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = SITE_NAME;

export function generateStaticParams() {
  return getGuias(DIR_EXPLORADOR).map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImage(getGuia(slug, DIR_EXPLORADOR)?.title ?? SITE_TAGLINE, 'webpresario.co/explorador');
}

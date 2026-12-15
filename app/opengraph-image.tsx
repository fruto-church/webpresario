import { ogImage, OG_SIZE } from '@/lib/og';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/site';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = SITE_NAME;

export default function Image() {
  return ogImage(SITE_TAGLINE);
}

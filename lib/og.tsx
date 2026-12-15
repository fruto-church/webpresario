import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/lib/site';

export const OG_SIZE = { width: 1200, height: 630 };

// Imagen para compartir (1200 × 630): nombre del sitio y título de la página.
export function ogImage(title: string, label = 'webpresario.co') {
  const size = title.length > 90 ? 50 : title.length > 60 ? 58 : 68;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#13233f', color: '#ffffff', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 700 }}>
          <div style={{ display: 'flex', width: 28, height: 28, background: '#ffc93c', marginRight: 18 }} />
          {SITE_NAME}
        </div>
        <div style={{ display: 'flex', fontSize: size, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
        <div style={{ display: 'flex', fontSize: 28, color: '#ffc93c' }}>{label}</div>
      </div>
    ),
    OG_SIZE,
  );
}

import type { Metadata, Viewport } from 'next';
import './globals.css';
import Cabecera from '@/components/Cabecera';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import Pie from '@/components/Pie';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: prompts en español para crear la web de tu negocio con IA`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: { siteName: SITE_NAME, locale: 'es_US', type: 'website' },
  icons: { icon: '/favicon.svg' },
  other: { 'p:domain_verify': '41c8ed159f14268bfe09dba9e6a44a54' }, // Pinterest: reclamo del sitio
};

export const viewport: Viewport = { themeColor: '#13233f' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Cabecera />
        <main id="contenido">{children}</main>
        <Pie />
        <GoogleAnalytics />
      </body>
    </html>
  );
}

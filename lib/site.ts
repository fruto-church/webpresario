export const SITE_URL = 'https://webpresario.co';
export const SITE_NAME = 'Webpresario';
export const SITE_TAGLINE = 'Prompts en español para crear la web de tu negocio con IA';
export const SITE_DESCRIPTION =
  'Prompts probados y guías en español para que el dueño de un restaurante, una barbería, una empresa de servicios o una inmobiliaria cree su página web con IA.';

export const FORGEFLOW_URL = 'https://www.forgeflowagency.com/';

/** Enlace a ForgeFlow con parámetros UTM para medir qué banner trae visitas. */
export function forgeflowLink(campaign: string, content = 'banner'): string {
  const params = new URLSearchParams({
    utm_source: 'webpresario',
    utm_medium: content,
    utm_campaign: campaign,
  });
  return `${FORGEFLOW_URL}?${params.toString()}`;
}

export function absoluteUrl(path: string): string {
  if (path === '/' || path === '') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Responsable legal del sitio. CONFIRMAR antes de publicar. */
export const OPERADOR = 'Emuna Shalom LLC';
/** Correo de contacto público. Si queda vacío, la página de contacto remite a ForgeFlow. */
export const CONTACT_EMAIL = '';

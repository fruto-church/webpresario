import { getSector } from '@/lib/sectors';
import { forgeflowLink } from '@/lib/site';

const GENERAL = {
  title: 'Tu web atrae clientes. ¿Quién les contesta cuando estás ocupado?',
  body: 'ForgeFlow responde las llamadas perdidas y los mensajes de WhatsApp de tu negocio para que ningún cliente se quede esperando.',
  cta: 'Ver cómo funciona en ForgeFlow',
};

export default function BannerForgeFlow({ sector, campaign }: { sector?: string; campaign: string }) {
  const b = (sector && getSector(sector)?.banner) || GENERAL;
  return (
    <div className="banner-ff" role="complementary" aria-label="ForgeFlow">
      <p className="rotulo">{b.title}</p>
      <p>{b.body}</p>
      <a className="boton principal" href={forgeflowLink(campaign)}>
        {b.cta}
      </a>
      <p className="firma">ForgeFlow es el servicio hermano de Webpresario.</p>
    </div>
  );
}

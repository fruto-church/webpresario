import Script from "next/script";

// Google Analytics 4: cuenta visitas en las páginas públicas. Solo mide en el dominio de producción,
// sin señales de Google ni publicidad personalizada, y sin cookies de Analytics para Europa.
const CODIGO = `(function(){var w=window,d=document,l=location,ID='G-CPR5CXD6RD';
if(!/(^|\\.)webpresario\\.co$/.test(l.hostname))return;
w.dataLayer=w.dataLayer||[];w.gtag=w.gtag||function(){w.dataLayer.push(arguments)};
w.gtag('consent','default',{analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});
w.gtag('js',new Date());
w.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
function cargar(){var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;d.head.appendChild(s)}
if(d.readyState==='complete')cargar();else w.addEventListener('load',cargar);
})();`;

export default function GoogleAnalytics() {
  return <Script id="ga4" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: CODIGO }} />;
}

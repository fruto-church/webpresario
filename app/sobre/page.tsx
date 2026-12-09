import Link from 'next/link';
import type { Metadata } from 'next';
import BannerForgeFlow from '@/components/BannerForgeFlow';

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description: 'Webpresario reúne prompts y guías en español para que los dueños de negocios hispanos creen su web con inteligencia artificial.',
  alternates: { canonical: '/sobre' },
};

export default function Sobre() {
  return (
    <article className="detalle">
      <div className="contenedor">
        <h1>Quiénes somos</h1>
        <div className="prosa">
          <p className="lead">
            Webpresario existe para que el dueño de un negocio hispano pueda crear su página web con inteligencia
            artificial, en español y sin depender de nadie.
          </p>
          <p>
            Las herramientas existen, pero casi todo lo que explica cómo usarlas está en inglés y pensado para
            programadores o agencias. Quien tiene un restaurante en Doral, una empresa de aire acondicionado en Hialeah o
            una barbería en Kendall no necesita aprender a programar. Necesita saber qué pedirle a la IA, en qué orden y
            qué revisar antes de publicar.
          </p>
          <h2>Qué encontrarás aquí</h2>
          <ul>
            <li><Link href="/prompts">Prompts por tipo de negocio</Link>, escritos en español, con un ejemplo de referencia y consejos para adaptarlos.</li>
            <li><Link href="/guias">Guías</Link> que explican el proceso completo: desde escribir el prompt hasta publicar con tu dominio.</li>
          </ul>
          <h2>Cómo trabajamos</h2>
          <ul>
            <li>Nuestros prompts le prohíben a la IA inventar datos: reseñas, precios, licencias o años de experiencia. Una web con datos falsos hace más daño que no tener web.</li>
            <li>Los ejemplos usan negocios ficticios y lo dicen en cada página.</li>
            <li>No damos cifras que no podamos comprobar. Cuando algo depende de tu estado, tu ciudad o tu proveedor, te decimos dónde confirmarlo.</li>
          </ul>
          <h2>Quién está detrás</h2>
          <p>
            Webpresario es un proyecto hermano de ForgeFlow, un servicio que responde llamadas perdidas y mensajes de
            WhatsApp para negocios locales del sur de Florida. Por eso en algunas páginas verás recomendaciones de
            ForgeFlow: creemos que una buena web y una respuesta rápida van juntas.
          </p>
          <BannerForgeFlow campaign="sobre" />
        </div>
      </div>
    </article>
  );
}

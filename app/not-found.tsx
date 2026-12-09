import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Página no encontrada', robots: { index: false } };

export default function NoEncontrada() {
  return (
    <section className="portada">
      <div className="contenedor" style={{ display: 'block' }}>
        <h1>Esta página no existe</h1>
        <p className="lead">Puede que el enlace esté mal escrito o que la página se haya movido. Desde aquí puedes seguir:</p>
        <div className="botones">
          <Link className="boton principal" href="/prompts">Ver los prompts</Link>
          <Link className="boton secundario" href="/guias">Ver las guías</Link>
        </div>
      </div>
    </section>
  );
}

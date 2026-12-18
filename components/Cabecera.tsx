import Link from 'next/link';

export default function Cabecera() {
  return (
    <header className="cabecera">
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <div className="contenedor">
        <Link href="/" className="marca" aria-label="Webpresario, inicio">
          Web<span>presario</span>
        </Link>
        <nav className="nav" aria-label="Principal">
          <Link href="/prompts">Prompts</Link>
          <Link href="/guias">Guías</Link>
          <Link href="/explorador">Explorador de ideas de negocios sin fronteras</Link>
          <Link href="/sobre">Quiénes somos</Link>
        </nav>
      </div>
    </header>
  );
}

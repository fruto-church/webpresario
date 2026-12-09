export default function Toldo({ colores, bajo = false }: { colores: [string, string]; bajo?: boolean }) {
  return (
    <div
      className={bajo ? 'toldo bajo' : 'toldo'}
      aria-hidden="true"
      style={{ ['--c1' as string]: colores[0], ['--c2' as string]: colores[1] }}
    />
  );
}

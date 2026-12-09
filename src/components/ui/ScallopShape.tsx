/**
 * Forma orgánica festoneada (sello / nube) generada como path SVG.
 * `bumps` = número de ondas del borde.
 */
function scallopPath(bumps: number, r = 44, depth = 6, c = 50) {
  const step = (Math.PI * 2) / bumps;
  const pt = (a: number, rad: number) =>
    `${(c + Math.cos(a) * rad).toFixed(2)} ${(c + Math.sin(a) * rad).toFixed(2)}`;
  let d = `M ${pt(0, r)}`;
  for (let i = 0; i < bumps; i++) {
    const a0 = i * step;
    d += ` Q ${pt(a0 + step / 2, r + depth * 2)} ${pt(a0 + step, r)}`;
  }
  return `${d} Z`;
}

const PATHS = new Map<number, string>();
const getPath = (bumps: number) => {
  if (!PATHS.has(bumps)) PATHS.set(bumps, scallopPath(bumps));
  return PATHS.get(bumps)!;
};

export function ScallopShape({ bumps = 12, className }: { bumps?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden preserveAspectRatio="none">
      <path d={getPath(bumps)} fill="currentColor" />
    </svg>
  );
}

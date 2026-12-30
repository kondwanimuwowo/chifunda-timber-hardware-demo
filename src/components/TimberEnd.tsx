// The end of a piece of timber, drawn to scale from its size in millimetres, with growth rings.
export function TimberEnd({ width, depth, scale = 1, tone = "#d9954f", grain = "#b9732f", className }: {
  width: number; depth: number; scale?: number; tone?: string; grain?: string; className?: string
}) {
  const w = width * scale
  const h = depth * scale
  const cx = w * 0.62
  const cy = h * 0.58
  const rings = [0.9, 0.65, 0.42, 0.22].map(f => ({ rx: Math.max(w, h) * f * 0.55, ry: Math.min(w, h) * f * 0.75 + h * 0.15 * f }))
  const id = `clip-${width}-${depth}-${Math.round(scale * 100)}`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className={className} aria-hidden="true">
      <defs>
        <clipPath id={id}><rect width={w} height={h} rx={Math.min(3, h / 6)} /></clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width={w} height={h} fill={tone} />
        {rings.map((r, i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={r.rx} ry={r.ry} fill="none" stroke={grain} strokeWidth={Math.max(0.8, scale * 1.1)} opacity={0.55} />
        ))}
        <circle cx={cx} cy={cy} r={Math.max(1, scale * 1.6)} fill={grain} opacity={0.7} />
      </g>
    </svg>
  )
}

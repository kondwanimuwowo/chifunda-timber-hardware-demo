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

// A stack of timber seen from the end, for the hero.
export function TimberStack() {
  const tones = [
    { tone: "#d9954f", grain: "#a96427" },
    { tone: "#e6ad6b", grain: "#b9732f" },
    { tone: "#cd8742", grain: "#9b5a22" },
  ]
  const rows: [number, number][][] = [
    [[150, 50], [150, 50], [100, 50]],
    [[100, 50], [75, 50], [150, 50], [50, 50]],
    [[150, 25], [100, 25], [150, 25]],
    [[150, 50], [100, 50], [100, 50]],
    [[75, 50], [150, 50], [75, 50], [100, 50]],
  ]
  const s = 1.15
  const gap = 5
  let y = 0
  const pieces: { x: number; y: number; w: number; d: number; t: number }[] = []
  rows.forEach((row, r) => {
    let x = r % 2 ? 22 : 0
    for (const [w, d] of row) {
      pieces.push({ x, y, w, d, t: (pieces.length * 7 + r) % tones.length })
      x += w * s + gap
    }
    y += Math.max(...row.map(([, d]) => d)) * s + gap
  })
  const width = Math.max(...pieces.map(p => p.x + p.w * s))
  return (
    <svg viewBox={`-4 -4 ${width + 8} ${y + 8}`} className="w-full h-auto" role="img" aria-label="A stack of sawn timber seen from the end">
      {pieces.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <TimberEnd width={p.w} depth={p.d} scale={s} {...tones[p.t]} />
        </g>
      ))}
    </svg>
  )
}

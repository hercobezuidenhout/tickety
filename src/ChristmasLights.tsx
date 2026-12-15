const WIDTH = 1000
const HEIGHT = 150
const strands = [
  { y0: 28, yc: 88, count: 11 },
  { y0: 56, yc: 114, count: 11 },
]

const colors = ['#e63946', '#f4a340', '#35b6b4', '#43a047', '#c2257f']

const wireY = (s: (typeof strands)[number], t: number) =>
  (1 - t) * (1 - t) * s.y0 + 2 * (1 - t) * t * s.yc + t * t * s.y0

const wirePath = (s: (typeof strands)[number]) =>
  `M0 ${s.y0} Q${WIDTH / 2} ${s.yc} ${WIDTH} ${s.y0}`

type Bulb = { left: number; top: number; color: string; delay: number }

const bulbs: Bulb[] = strands.flatMap((s, strand) =>
  Array.from({ length: s.count }, (_, i) => {
    const t = (i + 0.5 + strand * 0.5) / s.count
    if (t > 0.99) return []
    return [
      {
        left: (t * 100),
        top: (wireY(s, t) / HEIGHT) * 100,
        color: colors[(i + strand * 2) % colors.length],
        delay: ((i + strand) % 2) * 0.6,
      },
    ]
  }).flat(),
)

const BulbShape = ({ color }: { color: string }) => (
  <svg viewBox="0 0 36 50" className="h-full w-full overflow-visible">
    <rect x="11.5" y="0" width="13" height="9" rx="2" fill="#1c2a45" />
    <path d="M11.5 4.5h13" stroke="#41547a" strokeWidth="1.2" />
    <path
      d="M18 9C11.5 17 5 24.5 5 34a13 13 0 0 0 26 0C31 24.5 24.5 17 18 9Z"
      fill={color}
      stroke="#1c2a45"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M18 11c0 5-3 9-5 12M18 11c0 5 3 9 5 12" stroke="#1c2a45" strokeWidth="1.1" fill="none" opacity="0.7" />
    <path d="M11 26c.8-3.5 2.6-6.5 5-9" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
)

export default function ChristmasLights() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[120px] overflow-hidden">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {strands.map((s, i) => (
          <path key={i} d={wirePath(s)} fill="none" stroke="#1c2a45" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="christmas-light absolute h-[42px] w-[30px] -translate-x-1/2 -translate-y-[3px]"
          style={{ left: `${b.left}%`, top: `${b.top}%`, animationDelay: `${b.delay}s`, ['--glow' as string]: b.color }}
        >
          <BulbShape color={b.color} />
        </span>
      ))}
    </div>
  )
}

// Árbol del hero: silueta fantasma (líneas en color de marca) + luces de colores que titilan.
const COLORS = ['var(--xm-red)', 'var(--xm-yellow)', 'var(--xm-blue)', 'var(--xm-green)', 'var(--xm-orange)']

// Guirnaldas: curva cuadrática [x0, y0, cx, cy, x1, y1] y cantidad de luces.
const GARLANDS = [
  [108, 114, 130, 132, 158, 122, 2],
  [92, 192, 126, 226, 182, 212, 3],
  [78, 284, 128, 322, 202, 306, 4],
  [62, 380, 126, 420, 219, 402, 5],
  [48, 468, 124, 508, 236, 488, 6],
]

const quad = (a, c, b, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * c + t * t * b

const BULBS = GARLANDS.flatMap(([x0, y0, cx, cy, x1, y1, n]) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n
    return [quad(x0, cx, x1, t), quad(y0, cy, y1, t) + 6]
  })
)

export default function Tree({ className = '' }) {
  return (
    <svg className={`xm-tree ${className}`} viewBox="0 0 260 552" fill="none" aria-hidden="true">
      <g className="xm-tree-lines">
        <path d="M118 512v34h24v-34" />
        <path
          className="xm-tree-body"
          d="M130 48Q142 106 174 140L152 136Q166 196 196 230L164 226Q180 288 218 325L176 321Q194 384 238 420L186 416Q208 470 256 505Q193 522 130 510Q67 522 4 505Q52 470 74 416L22 420Q66 384 84 321L42 325Q80 288 96 226L64 230Q94 196 108 136L86 140Q118 106 130 48Z"
        />
        {GARLANDS.map(([x0, y0, cx, cy, x1, y1], i) => (
          <path key={i} d={`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`} strokeWidth="2.5" />
        ))}
      </g>
      {BULBS.map(([x, y], k) => (
        <circle
          key={k} className="xm-tree-bulb" cx={x.toFixed(1)} cy={y.toFixed(1)} r="5.5"
          style={{
            color: COLORS[k % COLORS.length],
            animationDelay: `-${((k * 1.3) % 3.2).toFixed(1)}s`,
            animationDuration: `${2.4 + (k % 4) * 0.5}s`,
          }}
        />
      ))}
      <path
        className="xm-tree-star"
        d="M130 4l5.6 16.2 17.2.4-13.7 10.4 5 16.4L130 37.6 115.9 47.4l5-16.4-13.7-10.4 17.2-.4z"
      />
    </svg>
  )
}

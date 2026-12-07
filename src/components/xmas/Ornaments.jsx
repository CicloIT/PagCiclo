import { XMAS } from './flag'

// Adornos de líneas, monocromos: toman color y opacidad del contenedor (.xm-deco).
const SHAPES = {
  gift: (
    <>
      <rect x="6" y="20" width="36" height="24" />
      <rect x="3" y="12" width="42" height="8" />
      <path d="M24 12v32M24 12 15 3l-5 7zM24 12l9-9 5 7z" />
    </>
  ),
  bow: (
    <>
      <rect x="20" y="18" width="8" height="10" />
      <path d="M20 20 5 11v24l15-9M28 20l15-9v24l-15-9M21 28l-7 16M27 28l7 16" />
    </>
  ),
  bell: (
    <>
      <path d="M21 8V4h6v4" />
      <path d="M24 8c-9 0-12 7-12 15v9l-5 6h34l-5-6v-9c0-8-3-15-12-15z" />
      <circle cx="24" cy="42" r="3" />
    </>
  ),
  ball: (
    <>
      <path d="M24 8V3" />
      <rect x="20" y="8" width="8" height="5" />
      <circle cx="24" cy="29" r="15" />
      <path d="M10 24q14 8 28 0M10.5 34q13.5 7 27 0" />
    </>
  ),
  star: (
    <path d="M24 5l5 13.1 14 .7-10.9 8.8 3.7 13.6L24 33.5l-11.8 7.7 3.7-13.6L5 18.8l14-.7z" />
  ),
}

export function Deco({ kind = 'gift', className = '', sw = 2.5 }) {
  if (!XMAS) return null
  return (
    <svg
      className={`xm-orn ${className}`} viewBox="0 0 48 48"
      fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" aria-hidden="true"
    >
      {SHAPES[kind]}
    </svg>
  )
}

// Adornos colgando de hilos, para el hero de cada página (arriba a la derecha).
const HANG = [['bell', 44, 46], ['ball', 118, 40], ['star', 22, 34], ['bow', 84, 44], ['ball', 40, 30]]

export function Hang() {
  if (!XMAS) return null
  return (
    <div className="xm-deco xm-hang" aria-hidden="true">
      {HANG.map(([kind, len, size], i) => (
        <span key={i} className="xm-hang-item" style={{ '--xm-len': `${len}px`, width: size, animationDelay: `-${i * 1.1}s` }}>
          <Deco kind={kind} />
        </span>
      ))}
    </div>
  )
}

// Grupito de adornos para la esquina superior derecha de una sección.
export function Row({ items = ['gift', 'bow'] }) {
  if (!XMAS) return null
  return (
    <div className="xm-deco xm-row" aria-hidden="true">
      {items.map((kind, i) => <Deco key={i} kind={kind} />)}
    </div>
  )
}

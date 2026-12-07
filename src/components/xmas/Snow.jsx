const COUNT = 36

// Pseudo-aleatorio determinista: mismos copos en cada render, sin Math.random.
const rand = (i, salt) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}

const FLAKES = Array.from({ length: COUNT }, (_, i) => {
  const size = 2 + rand(i, 1) * 3
  const duration = 10 + rand(i, 2) * 12
  return {
    left: `${(rand(i, 3) * 100).toFixed(2)}%`,
    width: `${size.toFixed(1)}px`,
    height: `${size.toFixed(1)}px`,
    opacity: (0.18 + rand(i, 4) * 0.37).toFixed(2),
    animationDuration: `${duration.toFixed(1)}s`,
    animationDelay: `-${(rand(i, 5) * duration).toFixed(1)}s`,
    '--xm-drift': `${Math.round((rand(i, 6) - 0.5) * 120)}px`,
  }
})

export default function Snow() {
  return (
    <div className="xm-snow" aria-hidden="true">
      {FLAKES.map((style, i) => <span key={i} className="xm-flake" style={style} />)}
    </div>
  )
}

// 80 bombitas × 48px = 3840px: cubre hasta pantallas 4K; el sobrante se recorta.
const BULBS = Array.from({ length: 80 }, (_, i) => i)

export default function Lights() {
  return (
    <div className="xm-lights" aria-hidden="true">
      <div className="xm-lights-row">
        {BULBS.map(i => <span key={i} className="xm-bulb" />)}
      </div>
    </div>
  )
}

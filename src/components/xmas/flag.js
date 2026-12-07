// Interruptor único de la decoración navideña.
// Temporada de fiestas: del 1 de diciembre al 6 de enero (Reyes), todos los años.
// Para previsualizar fuera de fecha: ?navidad=1 (o ?navidad=0 para apagarla).
// El override dura lo que dura la pestaña.
const KEY = 'cicloit:navidad'

function override() {
  if (typeof window === 'undefined') return null
  try {
    const q = new URLSearchParams(window.location.search).get('navidad')
    if (q === '1' || q === '0') sessionStorage.setItem(KEY, q)
    const saved = sessionStorage.getItem(KEY)
    if (saved === '1') return true
    if (saved === '0') return false
  } catch { /* storage bloqueado: se usa la fecha */ }
  return null
}

export function isXmas(date = new Date()) {
  const forced = override()
  if (forced !== null) return forced
  const month = date.getMonth()
  return month === 11 || (month === 0 && date.getDate() <= 6)
}

export const XMAS = isXmas()

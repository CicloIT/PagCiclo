// Regalo de líneas, monocromo: toma color y opacidad del contenedor (.xm-deco).
export default function Gift({ className = '', sw = 2.5 }) {
  return (
    <svg
      className={`xm-gift ${className}`} viewBox="0 0 48 46"
      fill="none" stroke="currentColor" strokeWidth={sw} aria-hidden="true"
    >
      <rect x="6" y="20" width="36" height="24" />
      <rect x="3" y="12" width="42" height="8" />
      <path d="M24 12v32" />
      <path d="M24 12 15 3l-5 7zM24 12l9-9 5 7z" />
    </svg>
  )
}

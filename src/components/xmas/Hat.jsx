export default function Hat({ size = 22 }) {
  return (
    <svg className="xm-hat" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 17 12 4l8 5-3 1.5L19.5 17z" fill="var(--primary)" />
      <rect x="2" y="16" width="19" height="4.5" fill="var(--xm-fur)" stroke="var(--border-strong)" strokeWidth=".75" />
      <rect x="18.5" y="7.5" width="4.5" height="4.5" fill="var(--xm-fur)" stroke="var(--border-strong)" strokeWidth=".75" />
    </svg>
  )
}

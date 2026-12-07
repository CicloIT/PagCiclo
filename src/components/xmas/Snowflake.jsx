export default function Snowflake({ size = 14, sw = 2, className = '', ...rest }) {
  return (
    <svg
      className={`xm-ico ${className}`}
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="square"
      aria-hidden="true" {...rest}
    >
      <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7" />
      <path d="M9.5 4 12 6.5 14.5 4M9.5 20l2.5-2.5 2.5 2.5M3.2 10.4l3.4-.9-.9-3.4M20.8 13.6l-3.4.9.9 3.4M3.2 13.6l3.4.9-.9 3.4M20.8 10.4l-3.4-.9.9-3.4" />
    </svg>
  )
}

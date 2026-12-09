import { useId } from 'react'

/**
 * The Sahari mark: a ring with an amber moon at its edge. The ring is cut by
 * a mask around the moon, so the gap works on any background.
 */
export function LogoMark({ size = 26, className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="12.5 14.25 37.25 37.25"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-moon`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.5" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <mask id={`${id}-gap`}>
          <rect x="0" y="0" width="64" height="64" fill="#fff" />
          <circle cx="44.5" cy="19.5" r="7.5" fill="#000" />
        </mask>
      </defs>
      <circle cx="29" cy="35" r="14" fill="none" stroke="currentColor" strokeWidth="4.5" mask={`url(#${id}-gap)`} />
      <circle cx="44.5" cy="19.5" r="5" fill={`url(#${id}-moon)`} />
    </svg>
  )
}

/** Mark and wordmark, as used in the header and footer. */
export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-white ${className}`}>
      <LogoMark />
      <span className="font-semibold tracking-tight text-[17px]">Sahari</span>
    </span>
  )
}

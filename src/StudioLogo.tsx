type LogoProps = {
  className?: string
}

export function StudioLogo({ className }: LogoProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="VoltFrame logo">
      <rect x="8" y="8" width="104" height="104" rx="30" fill="url(#bg)" />
      <path d="M37 36L55 60L40 60L54 84" stroke="#2EF5C4" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M75 36L57 60L72 60L58 84" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="bg" x1="8" y1="8" x2="112" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#141a2e" />
          <stop offset="1" stopColor="#1e2748" />
        </linearGradient>
      </defs>
    </svg>
  )
}

import { cn } from "@/lib/utils"

export const BrandLogo = ({
  size = 24,
  className,
}: {
  size?: number
  className?: string
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={cn("shrink-0", className)}
  >
    <rect width="64" height="64" rx="16" className="fill-foreground" />
    <g
      className="stroke-background"
      strokeWidth="6.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18.5" y1="18.5" x2="18.5" y2="45.5" />
      <path d="M39.5 18.5 L20.5 32 L35.5 45.5" />
    </g>
    <circle cx="46.5" cy="45" r="4.1" className="fill-accent-cobalt" />
  </svg>
)

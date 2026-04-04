import Image from "next/image"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
}

export function Logo({ className = "", size = "md", showTagline = false }: LogoProps) {
  const sizes = {
    sm: { width: 72, height: 48 },
    md: { width: 96, height: 64 },
    lg: { width: 120, height: 80 },
  }

  const { width, height } = sizes[size]

  return (
    <div className={`inline-flex flex-col ${className}`}>
      <Image
        src="/images/Pizzeria-da-Luca-Logo-Design.png"
        alt="Pizzeria Da Luca Logo"
        width={width}
        height={height}
        className="object-contain"
      />

      {showTagline && (
        <span className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
          Linz, Österreich
        </span>
      )}
    </div>
  )
}

// Simple text-only version for smaller spaces
export function LogoText({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif text-2xl font-bold italic text-foreground ${className}`}>
      Da Luca
    </span>
  )
}

import { Heart, Sparkles } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary py-10 relative overflow-hidden">
      {/* Decorative wave at top */}
      <div className="absolute top-0 left-0 right-0 rotate-180">
        <svg viewBox="0 0 1440 60" className="w-full h-auto" preserveAspectRatio="none">
          <path
            fill="oklch(0.98 0.01 85)"
            d="M0,32L48,37.3C96,43,192,53,288,48C384,43,480,21,576,16C672,11,768,21,864,32C960,43,1056,53,1152,48C1248,43,1344,21,1392,10.7L1440,0L1440,60L1392,60C1344,60,1248,60,1152,60C1056,60,960,60,864,60C768,60,672,60,576,60C480,60,384,60,288,60C192,60,96,60,48,60L0,60Z"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10 mt-4">
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-accent" />
          <span className="text-xl font-bold text-primary-foreground" style={{ fontFamily: "var(--font-display)" }}>
            Thanks for visiting!
          </span>
          <Sparkles className="h-5 w-5 text-accent" />
        </div>

        <p className="text-primary-foreground/80 flex items-center justify-center gap-2 text-sm">
          Made with <Heart className="h-4 w-4 fill-accent text-accent animate-pulse" /> by{" "}
          <span className="font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
            EiPyaeHmueKhin
          </span>
        </p>

        <p className="text-primary-foreground/60 text-xs mt-4">
          Keep creating and never stop imagining!
        </p>
      </div>
    </footer>
  )
}

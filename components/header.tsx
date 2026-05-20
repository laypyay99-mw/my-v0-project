"use client"

import { Sparkles, Palette, Star, Trophy, User } from "lucide-react"

export function Header() {
  return (
    <header className="relative overflow-hidden bg-primary py-12 md:py-20">
      {/* Floating decorative elements */}
      <div className="absolute top-4 left-8 animate-bounce" style={{ animationDelay: "0s" }}>
        <Star className="h-6 w-6 text-accent fill-accent" />
      </div>
      <div className="absolute top-12 right-12 animate-bounce" style={{ animationDelay: "0.3s" }}>
        <Sparkles className="h-8 w-8 text-secondary" />
      </div>
      <div className="absolute bottom-8 left-1/4 animate-bounce" style={{ animationDelay: "0.6s" }}>
        <Palette className="h-7 w-7 text-accent fill-accent/50" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-bounce" style={{ animationDelay: "0.9s" }}>
        <Star className="h-5 w-5 text-secondary fill-secondary" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 mb-6">
          <Sparkles className="h-5 w-5 text-accent" />
          <span className="text-sm font-medium text-primary-foreground">Welcome to my creative world!</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4" style={{ fontFamily: "var(--font-display)" }}>
          <span className="text-balance">
            <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-lg">
              EiPyae
            </span>
            &apos;s Art Gallery
          </span>
        </h1>

        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
          Hi! I&apos;m{" "}
          <span className="font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
            EiPyaeHmueKhin
          </span>{" "}
          and I love to paint, draw, and create amazing things!
          Take a look at my favorite artwork and school projects.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <a
            href="#about-me"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition-transform hover:scale-105 active:scale-95"
          >
            <User className="h-5 w-5" />
            About Me
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition-transform hover:scale-105 active:scale-95"
          >
            <Palette className="h-5 w-5" />
            See My Art
          </a>
           <a
            href="#awards"
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-semibold text-secondary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            <Trophy className="h-5 w-5" />
            My Achievements
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition-transform hover:scale-105 active:scale-95"
          >
            <Star className="h-5 w-5" />
            My Projects
          </a>
        </div>
      </div>

      {/* Wavy bottom border */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto" preserveAspectRatio="none">
          <path
            fill="oklch(0.98 0.01 85)"
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>
    </header>
  )
}

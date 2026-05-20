import ContactSection from "@/components/contact-section";
import BirthdayWishWall from "@/components/birthday-wish";
import { Header } from "@/components/header"
import { ImageGallery } from "@/components/image-gallery"
import { ProjectsSection } from "@/components/projects-section"
import { AwardsSection } from "@/components/awards-section"
import { Sketchpad } from "@/components/sketchpad"
import { Footer } from "@/components/footer"
import { AboutMeSection } from "@/components/about-me-section"
export default function HomePage() {
  return (
    <main className="min-h-screen fun-background relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-primary/20 animate-float" />
        <div className="absolute top-40 right-20 w-12 h-12 rounded-full bg-secondary/30 animate-float-reverse" />
        <div className="absolute top-60 left-1/4 w-8 h-8 rounded-full bg-accent/25 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 right-1/4 w-14 h-14 rounded-full bg-primary/15 animate-float-reverse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-60 left-20 w-10 h-10 rounded-full bg-secondary/20 animate-float" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/3 right-10 w-6 h-6 rounded-full bg-accent/30 animate-sparkle" />
        <div className="absolute bottom-1/3 left-1/3 w-4 h-4 rounded-full bg-primary/25 animate-sparkle" style={{ animationDelay: '1s' }} />
        <svg className="absolute top-32 right-1/3 w-8 h-8 text-accent/40 animate-sparkle" style={{ animationDelay: '0.3s' }} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
        <svg className="absolute bottom-48 left-1/2 w-6 h-6 text-primary/30 animate-sparkle" style={{ animationDelay: '1.5s' }} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </div>
      
      <div className="relative z-10">
        <Header />
        <ImageGallery />
        <AboutMeSection />
        <AwardsSection />
        <ProjectsSection />
        <Sketchpad />
        <ContactSection />
        <BirthdayWishWall />
        <Footer />
      </div>
    </main>
  )
}

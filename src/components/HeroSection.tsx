import heroImage from "@/assets/hero-aerospace.jpg";
import { Button } from "@/components/ui/button";
const REGISTRATION_URL = "https://www.eventbrite.com/e/georgetown-technology-national-security-conference-tickets-1984102229178?utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-term=listing&utm-source=cp&aff=ebdsshcopyurl";
const HeroSection = () => {
  return <section className="bg-primary">
      {/* Header / Branding */}
      <div className="content-container pt-8 pb-6">
        <div className="gap-3 flex items-start justify-center">
          <span className="text-primary-foreground font-serif text-xl tracking-wide text-center"> Georgetown</span>
          <span className="text-primary-foreground/60">|</span>
          <a href="https://cset.georgetown.edu/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/90 text-sm leading-tight hover:text-primary-foreground transition-colors">
            <div>Center for Security and</div>
            <div>Emerging Technology</div>
          </a>
        </div>
      </div>

      {/* Event Title */}
      <div className="content-container text-center py-12 md:py-16">
        <h1 className="text-primary-foreground font-serif text-3xl md:text-5xl lg:text-6xl leading-tight text-balance">
          2026 Georgetown National Security &<br />
          Technology Summit
        </h1>
        <p className="text-primary-foreground/80 mt-6 text-lg md:text-xl font-serif italic">Join us for a day of impactful conversation and connection</p>
      </div>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto px-6">
        <img alt="Aerospace manufacturing facility with American flag" className="w-full h-auto object-cover" src="/lovable-uploads/929ca311-86fe-4652-8747-7341e90e9165.jpg" />
      </div>

      {/* CTA Button */}
      <div className="content-container text-center py-10">
        <Button variant="hero" size="xl" asChild>
          <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
            Register
          </a>
        </Button>
      </div>
    </section>;
};
export default HeroSection;
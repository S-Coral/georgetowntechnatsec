import heroImage from "@/assets/hero-aerospace.jpg";
import { Button } from "@/components/ui/button";

const REGISTRATION_URL = "https://lu.ma/georgetown-natsec-2026";

const HeroSection = () => {
  return (
    <section className="bg-primary">
      {/* Header / Branding */}
      <div className="content-container pt-8 pb-6">
        <div className="flex items-center gap-3">
          <span className="text-primary-foreground font-serif text-xl tracking-wide">
            Georgetown
          </span>
          <span className="text-primary-foreground/60">|</span>
          <div className="text-primary-foreground/90 text-sm leading-tight">
            <div>Center for Security and</div>
            <div className="italic">Emerging Technology</div>
          </div>
        </div>
      </div>

      {/* Event Title */}
      <div className="content-container text-center py-12 md:py-16">
        <h1 className="text-primary-foreground font-serif text-3xl md:text-5xl lg:text-6xl leading-tight text-balance">
          2026 Georgetown National Security &<br />
          Technology Summit
        </h1>
        <p className="text-primary-foreground/80 mt-6 text-lg md:text-xl font-serif italic">
          Join us for a day of groundbreaking discussion and inspiration
        </p>
      </div>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto px-6">
        <img
          src={heroImage}
          alt="Aerospace manufacturing facility with American flag"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* CTA Button */}
      <div className="content-container text-center py-10">
        <Button variant="hero" size="xl" asChild>
          <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
            Register
          </a>
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;

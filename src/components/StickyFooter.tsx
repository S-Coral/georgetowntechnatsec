import { Button } from "@/components/ui/button";

const REGISTRATION_URL = "https://www.eventbrite.com/e/georgetown-technology-national-security-conference-tickets-1984102229178?utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-term=listing&utm-source=cp&aff=ebdsshcopyurl";

const StickyFooter = () => {
  return (
    <>
      {/* CTA Bar */}
      <div className="bg-primary py-6">
        <div className="content-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground font-serif text-lg italic">
            Will you join us?
          </p>
          <Button variant="footer" size="lg" asChild>
            <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
              Register
            </a>
          </Button>
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="bg-primary border-t border-primary-foreground/10 py-8">
        <div className="content-container">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-primary-foreground font-serif text-xl tracking-wide">
              Georgetown
            </span>
            <span className="text-primary-foreground/60">|</span>
            <a href="https://cset.georgetown.edu/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/90 text-sm leading-tight hover:text-primary-foreground transition-colors">
              <div>Center for Security and</div>
              <div>Emerging Technology</div>
            </a>
          </div>
          <p className="text-primary-foreground/70 text-sm">
            3700 O St NW, Washington, DC 20057
          </p>
        </div>
      </footer>
    </>);

};

export default StickyFooter;
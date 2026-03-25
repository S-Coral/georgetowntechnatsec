const EventDetailsBar = () => {
  return <section className="bg-primary-light py-10">
      <div className="content-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
          {/* When */}
          <div>
            <h2 className="section-header text-primary-foreground/70 mb-3">WHEN</h2>
            <p className="text-primary-foreground text-lg whitespace-nowrap">Career Fair: Thursday April 16, 2026 2:00pm – 4:00pm</p>
            <p className="text-primary-foreground/90 text-lg">
              Conference: Friday April 17, 2026<br />
              8:00am – 4:00pm
            </p>
          </div>

          {/* Where */}
          <div className="md:text-right">
            <h2 className="section-header text-primary-foreground/70 mb-3">WHERE</h2>
            <p className="text-primary-foreground text-lg text-right">Georgetown University</p>
            <p className="text-primary-foreground/90 text-right">
              <a href="https://www.eventbrite.com/e/georgetown-technology-national-security-conference-tickets-1984102229178?utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-term=listing&utm-source=cp&aff=ebdsshcopyurl" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-foreground transition-colors">Register for Location</a>
              . Washington, DC
            </p>
          </div>
        </div>
      </div>
    </section>;
};

export default EventDetailsBar;

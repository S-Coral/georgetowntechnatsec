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
            <p className="text-primary-foreground text-lg text-right whitespace-pre-line">
              {"\n"}Wisconsin Ave, "Uptown" Building
            </p>
            <p className="text-primary-foreground/90 text-right">
              2115 Wisconsin Ave NW, Washington, DC 20007
            </p>
          </div>
        </div>
      </div>
    </section>;
};

export default EventDetailsBar;

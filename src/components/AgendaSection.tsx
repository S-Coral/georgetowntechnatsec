const AgendaSection = () => {
  const dayOneEvents = [{
    time: "1400 - 1600",
    title: "National Security Career Fair"
  }, {
    time: "1700 - 1900",
    title: "National Security Happy Hour, Sponsored by Shield Capital"
  }];
  const dayTwoEvents = [{
    time: "0800 - 0900",
    title: "Registration & Breakfast"
  }, {
    time: "0900 - 1200",
    title: "Keynotes, Panels, & Networking (Keynote Speakers and Panelists Coming Soon)"
  }, {
    time: "1200 - 1300",
    title: "Lunch"
  }, {
    time: "1300 - 1500",
    title: "Keynotes, Panels, & Networking (Keynote Speakers and Panelists Coming Soon)"
  }, {
    time: "1500 - 1600",
    title: "Post-Conference Reception"
  }];
  return <section className="bg-muted py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">AGENDA</h2>

        {/* Day 1 */}
        <div className="mb-12">
          <h3 className="font-sans font-semibold text-foreground underline mb-3">April 16th, 2026</h3>
          <p className="text-muted-foreground italic mb-6">Career Fair: Register for Location</p>
          <div className="space-y-4">
            {dayOneEvents.map((event, index) => <p key={index} className="text-foreground">
                {event.time}: {event.title}
              </p>)}
            <a href="https://luma.com/z37mxg60" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-primary font-semibold underline hover:text-primary/80 transition-colors">
              Register for Career Fair
            </a>
          </div>
        </div>

        {/* Day 2 */}
        <div>
          <h3 className="font-sans font-semibold text-foreground underline mb-3">
            April 17th, 2026
          </h3>
          <p className="text-muted-foreground italic mb-6">
            Conference: Register for Location
          </p>
          <div className="space-y-4">
            {dayTwoEvents.map((event, index) => <p key={index} className="text-foreground">
                {event.time}: {event.title}
              </p>)}
          </div>
        </div>
      </div>
    </section>;
};
export default AgendaSection;
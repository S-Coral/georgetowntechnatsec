const AgendaSection = () => {
  const dayOneEvents = [
    { time: "1600 - 1800", title: "National Security Career Fair" },
  ];

  const dayTwoEvents = [
    { time: "0800 - 0900", title: "Registration & Breakfast" },
    { time: "0900 - 1200", title: "Keynotes, Panels, & Networking (Keynote Speakers and Panelists Coming Soon)" },
    { time: "1200 - 1300", title: "Lunch" },
    { time: "1300 - 1600", title: "Keynotes, Panels, & Networking (Keynote Speakers and Panelists Coming Soon)" },
    { time: "1600 - 1700", title: "Happy Hour" },
  ];

  return (
    <section className="bg-muted py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">AGENDA</h2>

        {/* Day 1 */}
        <div className="mb-12">
          <h3 className="font-sans font-semibold text-foreground underline mb-3">
            March 14th, 2026
          </h3>
          <p className="text-muted-foreground italic mb-6">
            Location: ICC Galleria, Georgetown University, Washington, DC
          </p>
          <div className="space-y-4">
            {dayOneEvents.map((event, index) => (
              <p key={index} className="text-foreground">
                {event.time}: {event.title}
              </p>
            ))}
          </div>
        </div>

        {/* Day 2 */}
        <div>
          <h3 className="font-sans font-semibold text-foreground underline mb-3">
            March 15th, 2026
          </h3>
          <p className="text-muted-foreground italic mb-6">
            Location: Georgetown University Hotel and Conference Center, Washington, DC
          </p>
          <div className="space-y-4">
            {dayTwoEvents.map((event, index) => (
              <p key={index} className="text-foreground">
                {event.time}: {event.title}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgendaSection;

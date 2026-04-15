import venueImage from "@/assets/venue-building.jpg";

const VenueSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">VENUE</h2>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Venue Image */}
          <div className="flex-shrink-0">
            <img

              alt="Georgetown University Wisconsin Avenue Building"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover" src="/images/2115-wisconsin-ave.jpeg" />

          </div>

          {/* Venue Details */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
              Georgetown University: Wisconsin Avenue Administration Building
            </h3>
            <p className="text-muted-foreground mb-3">Address: 2115 Wisconsin Ave NW, Washington, DC 20007</p>
            <p className="text-muted-foreground mb-3">
              <a
                href="https://transportation.georgetown.edu/guts/wisconsin-avenue/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline underline"
              >
                Free shuttle from hilltop campus to the venue.
              </a>
            </p>
            <a
              href="https://maps.google.com/?q=2115+Wisconsin+Ave+NW+Washington+DC+20007"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline underline">
              View Map
            </a>
          </div>
        </div>
      </div>
    </section>);

};

export default VenueSection;
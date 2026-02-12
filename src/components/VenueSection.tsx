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

              alt="Georgetown University Hotel and Conference Center"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover" src="/lovable-uploads/01f42be1-77a2-40be-98cb-e1ec55e4a3c4.jpg" />

          </div>

          {/* Venue Details */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
              Georgetown University: Location To Be Announced         
            </h3>
            <p className="text-muted-foreground mb-1">Located in Washington, DC:</p>
            <p className="text-muted-foreground mb-3">Address: [Redacted]

            </p>
            <a

              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline underline" href="">

              View Map
            </a>
          </div>
        </div>
      </div>
    </section>);

};

export default VenueSection;
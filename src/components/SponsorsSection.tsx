const sponsors: { src: string; alt: string }[] = [
  // Add sponsor logos here, e.g.:
  // { src: "/lovable-uploads/sponsor1.png", alt: "Sponsor Name" },
];

const SponsorsSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">SPONSORS</h2>

        {sponsors.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {sponsors.map((sponsor, index) => (
              <img
                key={index}
                src={sponsor.src}
                alt={sponsor.alt}
                className="h-16 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-lg">Coming soon.</p>
        )}
      </div>
    </section>
  );
};

export default SponsorsSection;

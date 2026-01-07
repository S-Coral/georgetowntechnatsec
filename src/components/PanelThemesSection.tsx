const PanelThemesSection = () => {
  const panels = [
    {
      title: "Prime vs. Founder",
      description: "Industry primes and startup founders provide insights on navigating the Defense-Tech ecosystem."
    },
    {
      title: "AI for Decision Dominance",
      description: "Experts from tech companies and government explore the implications of AI on the modern battlefield."
    },
    {
      title: "View from the Top: Government Edition",
      description: "Former senior government officials discuss strategic implications of national security, defense, and technological applications."
    },
    {
      title: "Reindustrialization",
      description: "Startup founders examine the challenges and triumphs in leading the revitalization of the defense-industrial base."
    },
    {
      title: "Cyber",
      description: "Experts and officials examine the realities of AI in cyber offense and defense."
    },
    {
      title: "Venture Capital and Investing in the Future",
      description: "Leading venture capitalists discuss recent trends, innovations, and the way forward for founders building for national security."
    },
    {
      title: "Startup Integration in Military Exercises",
      description: "Experts explain the touchpoints and value-add of integrating into military exercises and training events."
    },
    {
      title: "Pitch Competition",
      description: "Witness a live pitch from startups to venture capitalists from In-Q-Tel, Lux Capital, Shield Capital, and Andreessen Horowitz."
    },
  ];

  return (
    <section className="bg-background py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">PANEL THEMES</h2>

        <div className="border-t border-border">
          {panels.map((panel, index) => (
            <div key={index} className="panel-row">
              <h3 className="font-sans font-semibold text-foreground">
                {panel.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {panel.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PanelThemesSection;

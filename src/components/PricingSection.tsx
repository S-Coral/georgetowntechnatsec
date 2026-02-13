const PricingSection = () => {
  return (
    <section className="bg-muted py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">PRICING</h2>

        <div className="space-y-4 mb-12">
          <p className="text-foreground">Early Bird Pricing: TBA (Offer Ends on [Redacted])

          </p>
          <p className="text-foreground">General Admission: TBA

          </p>
          <p className="text-foreground">Students: TBA (Provided when registering with university email account)

          </p>
          <p className="text-foreground">Active Duty Military and Government: TBA (Provided when registering with a .gov or .mil email account)

          </p>
        </div>

        <div className="space-y-6">
          <p className="text-foreground font-semibold">
            Sign up for our career fair!
          </p>

          <div>
            <p className="text-foreground mb-1">Career fair registration for students and companies:</p>
            <a
              href="https://luma.com/z37mxg60"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline">
              https://luma.com/z37mxg60
            </a>
          </div>
        </div>
      </div>
    </section>);

};

export default PricingSection;
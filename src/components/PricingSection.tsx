const PricingSection = () => {
  return (
    <section className="bg-muted py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">PRICING</h2>

        <div className="space-y-4 mb-12">
          <p className="text-foreground">Early Bird Pricing: $45 (Offer Ends on 3/15/2026)

          </p>
          <p className="text-foreground">General Admission: $95

          </p>
          <p className="text-foreground">Students: $30 (Provided when registering with university email account)

          </p>
          <p className="text-foreground">Active Duty Military and Government: $50 (Provided when registering with a .gov or .mil email account)

          </p>
        </div>

        <div className="space-y-6">
          <p className="text-foreground font-semibold">
            Sign up for our career fair!
          </p>

          <div>
            <p className="text-foreground mb-1">Career fair company registration:</p>
            <a
              href="https://lu.ma/georgetown-careerfair-company"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline">

              https://lu.ma/georgetown-careerfair-company
            </a>
          </div>

          <div>
            <p className="text-foreground mb-1">Career fair student registration:</p>
            <a
              href="https://lu.ma/georgetown-careerfair-student"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline">

              https://lu.ma/georgetown-careerfair-student
            </a>
          </div>
        </div>
      </div>
    </section>);

};

export default PricingSection;
const PricingSection = () => {
  return (
    <section className="bg-muted py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">PRICING</h2>

        <div className="space-y-4 mb-12">
          <p className="text-foreground">
            Early Bird Pricing: $75 with Promo Code: EARLYBIRD (Offer Ends on 2/15/2026)
          </p>
          <p className="text-foreground">
            General Admission: $100
          </p>
          <p className="text-foreground">
            Students: $25 with Promo Code (Provided when registering with university email account)
          </p>
          <p className="text-foreground">
            Active Duty Military and Government: $50 with Promo Code (Provided when registering)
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
              className="text-primary hover:underline"
            >
              https://lu.ma/georgetown-careerfair-company
            </a>
          </div>

          <div>
            <p className="text-foreground mb-1">Career fair student registration:</p>
            <a 
              href="https://lu.ma/georgetown-careerfair-student" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              https://lu.ma/georgetown-careerfair-student
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

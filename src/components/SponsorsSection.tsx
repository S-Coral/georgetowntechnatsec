type LogoEntry = { src: string; alt: string };

const hosts: LogoEntry[] = [
  { src: "/lovable-uploads/McDonough_Military_Association.jpg", alt: "McDonough Military Association" },
  { src: "/lovable-uploads/MBA_E_VC_Club.png", alt: "Georgetown Entrepreneurship MBA Venture Capital Club" },
  { src: "/lovable-uploads/CSET_Logo_Vertical_PMS293_1.png", alt: "Center for Security and Emerging Technology" },
];

const partners: LogoEntry[] = [
  { src: "/lovable-uploads/logo-shield-social.jpeg", alt: "Shield Capital" },
  { src: "/lovable-uploads/The_Concord_Group.jpeg", alt: "The Concord Group" },
];

const sponsors: LogoEntry[] = [
  { src: "/lovable-uploads/SVDG_mark_Style_Guide_1.jpg", alt: "Silicon Valley Defense Group" },
  { src: "/lovable-uploads/CMPFullLogo_Cropped_1.png", alt: "Common Mission Project" },
  { src: "/lovable-uploads/WH_Action_Metallic_Logo_noTagline_1.png", alt: "With Honor" },
];

const LogoGrid = ({ items }: { items: LogoEntry[] }) =>
  items.length > 0 ? (
    <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
      {items.map((item, i) => (
        <img
          key={i}
          src={item.src}
          alt={item.alt}
          className="h-16 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
        />
      ))}
    </div>
  ) : (
    <p className="text-muted-foreground text-lg">Coming soon.</p>
  );

const SponsorsSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="content-container space-y-16">
        <div>
          <h2 className="section-header text-foreground">HOSTS</h2>
          <LogoGrid items={hosts} />
        </div>
        <div>
          <h2 className="section-header text-foreground">SPONSORS</h2>
          <LogoGrid items={sponsors} />
        </div>
        <div>
          <h2 className="section-header text-foreground">PARTNERS</h2>
          <LogoGrid items={partners} />
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;

import shieldCapitalLogo from "@/assets/shield-capital-cropped.png";

type LogoEntry = { src: string; alt: string; href: string; invertOnLight?: boolean; maxWidth?: string };

const hosts: LogoEntry[] = [
  { src: "/lovable-uploads/McDonough_Military_Association.jpg", alt: "McDonough Military Association", href: "https://www.linkedin.com/company/mcdonough-military-association-georgetown/about/" },
  { src: "/lovable-uploads/MBA_E_VC_Club_v2.png", alt: "Georgetown Entrepreneurship MBA Venture Capital Club", href: "https://msbgeorgetown.campusgroups.com/evc/home/" },
  { src: "/lovable-uploads/NDPI_Logo.jpeg", alt: "National Defense Policy Initiative", href: "https://www.instagram.com/ndpigu/" },
  { src: "/lovable-uploads/CSET_Logo_Vertical_PMS293_1.png", alt: "Center for Security and Emerging Technology", href: "https://cset.georgetown.edu/" },
];

const partners: LogoEntry[] = [
  { src: "/lovable-uploads/The_Concord_Group.jpeg", alt: "The Concord Group", href: "https://www.linkedin.com/company/concordnatsec/" },
  { src: "/lovable-uploads/nsls_logo_circle_1.png", alt: "National Security Law Society", href: "#" },
];

const sponsors: LogoEntry[] = [
  { src: "/lovable-uploads/SVDG_mark_Style_Guide_1.jpg", alt: "Silicon Valley Defense Group", href: "https://www.siliconvalleydefense.org/" },
  { src: "/lovable-uploads/CMPFullLogo_Cropped_1.png", alt: "Common Mission Project", href: "https://www.commonmission.us/" },
  { src: "/lovable-uploads/WH_Action_Metallic_Logo_noTagline_1.png", alt: "With Honor", href: "https://withhonor.org/" },
  { src: "/lovable-uploads/Red_Cell_LogoLock_Black_300ppi.png", alt: "Red Cell", href: "https://www.redcellpartners.com/", maxWidth: "180px" },
  { src: shieldCapitalLogo, alt: "Shield Capital", href: "https://www.shieldcap.com/", invertOnLight: true },
];

const LogoGrid = ({ items }: { items: LogoEntry[] }) =>
  items.length > 0 ? (
    <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
      {items.map((item, i) => (
        <a key={i} href={item.href} target="_blank" rel="noopener noreferrer">
          <img
            src={item.src}
            alt={item.alt}
            style={item.maxWidth ? { maxWidth: item.maxWidth } : undefined}
            className={`${item.invertOnLight ? 'h-40 md:h-48' : 'h-16 md:h-20'} w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300${item.invertOnLight ? ' invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen' : ''}`}
          />
        </a>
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

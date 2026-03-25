const panelThemes = [
  "How DC Shapes Defense Innovation",
  "Cyber, and AI at Scale",
  "Evolution of Warfare in the 21st Century",
  "Congress, Innovation, and America's National Security Future",
  "Building in the National Interest",
  "Building the Next Generation of National Security Talent",
];

const PanelThemesSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="content-container">
        <h2 className="section-header text-foreground">PANEL THEMES</h2>
        <ul className="mt-6 space-y-4">
          {panelThemes.map((theme, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span className="text-foreground text-lg font-sans">{theme}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PanelThemesSection;
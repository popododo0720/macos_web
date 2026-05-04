const rows = [
  "$ npx adrian-portfolio --summary",
  "profile.name: Adrian Hajdin",
  "profile.role: Frontend Developer | React Native Developer",
  "projects.featured: SnapCast, Converso, PrepWise",
  "stack.core: React, Next.js, TypeScript, Tailwind, GSAP",
  "apps.visible: Finder, Safari, Contact, Resume, Terminal",
  "contact.email: hello@example.com",
  "status: available for refined product builds",
];

const TerminalWindow = () => {
  return (
    <section className="portfolio-terminal" data-testid="window-terminal" aria-label="Terminal portfolio output">
      <div className="portfolio-terminal__toolbar">
        <span>adrian@portfolio</span>
        <span>zsh</span>
      </div>
      <div className="portfolio-terminal__screen">
        {rows.map((row, index) => (
          <p key={row} className="portfolio-terminal__line" style={{ animationDelay: `${index * 120}ms` }}>
            {row}
          </p>
        ))}
        <p className="portfolio-terminal__prompt" aria-hidden="true">
          _
        </p>
      </div>
    </section>
  );
};

export default TerminalWindow;

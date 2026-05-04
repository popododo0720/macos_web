const skills = [
  "Frontend Developer",
  "React Native Developer",
  "Interactive UI",
  "Design Systems",
  "Motion Polish",
  "Product Strategy",
];

const AboutWindow = () => {
  return (
    <article className="portfolio-window portfolio-about" data-testid="window-about">
      <div className="portfolio-about__hero">
        <img
          className="portfolio-about__photo"
          src="/images/adrian.jpg"
          alt="Portrait of Adrian"
          draggable="false"
        />
        <div className="portfolio-about__intro">
          <span className="portfolio-window__eyebrow">Finder / Adrian</span>
          <h3>Transforming Ideas Into Intuitive User Experiences</h3>
          <p className="portfolio-about__title">Hi, I&apos;m Adrian, a developer based in Croatia.</p>
        </div>
      </div>

      <p className="portfolio-window__body">
        I build polished applications that balance visual craft, product clarity, and reliable engineering. This desktop portfolio gathers the projects,
        resume, contact paths, and technical context into a focused macOS-inspired workspace.
      </p>

      <ul className="portfolio-tags" aria-label="Skills">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
};

export default AboutWindow;

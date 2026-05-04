const projects = [
  {
    title: "SnapCast",
    description: "A real-time screen recording and sharing app shaped for fast product walkthroughs, creator clips, and team reviews.",
    image: "/images/project-1.png",
    tech: ["React", "Media UX", "Product UI"],
  },
  {
    title: "Converso",
    description: "An AI-powered learning companion with voice-first practice flows, clear session feedback, and approachable coaching moments.",
    image: "/images/project-2.png",
    tech: ["AI", "Voice UI", "Learning"],
  },
  {
    title: "PrepWise",
    description: "An interview preparation product that turns practice sessions into structured guidance, confidence signals, and next-step plans.",
    image: "/images/project-3.png",
    tech: ["Next.js", "A11y", "Careers"],
  },
];

const ProjectsWindow = () => {
  return (
    <section className="portfolio-window portfolio-projects" data-testid="window-projects">
      <div className="portfolio-window__header">
        <span className="portfolio-window__eyebrow">Safari / Projects</span>
        <h3>Featured projects from the public reference kit.</h3>
      </div>

      <div className="portfolio-projects__grid">
        {projects.map((project) => (
          <article key={project.title} className="portfolio-project-card" data-testid="project-card">
            <img src={project.image} alt={`${project.title} project preview`} draggable="false" />
            <div className="portfolio-project-card__content">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <ul className="portfolio-tags" aria-label={`${project.title} technologies`}>
                {project.tech.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsWindow;

const ResumeWindow = () => {
  return (
    <section className="portfolio-window portfolio-resume" data-testid="window-resume">
      <div className="portfolio-resume__header">
        <img className="portfolio-resume__icon" src="/images/pdf.png" alt="" draggable="false" />
        <div className="portfolio-window__header">
          <span className="portfolio-window__eyebrow">Resume</span>
          <h3>Resume.pdf is ready to open.</h3>
        </div>
      </div>

      <object className="portfolio-resume__viewer" data="/files/resume.pdf" type="application/pdf" aria-label="Resume PDF preview">
        <a href="/files/resume.pdf" target="_blank" rel="noreferrer">
          Open Resume.pdf
        </a>
      </object>

      <a className="portfolio-resume__action" href="/files/resume.pdf" target="_blank" rel="noreferrer" data-testid="resume-link">
        Open Resume.pdf
      </a>
    </section>
  );
};

export default ResumeWindow;

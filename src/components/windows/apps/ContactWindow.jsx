const socialLinks = [
  { label: "GitHub", href: "https://github.com", icon: "/icons/github.svg" },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: "/icons/linkedin.svg" },
  { label: "Twitter", href: "https://twitter.com", icon: "/icons/twitter.svg" },
];

const ContactWindow = () => {
  return (
    <section className="portfolio-window portfolio-contact" data-testid="window-contact">
      <div className="portfolio-contact__hero">
        <div className="portfolio-window__header">
          <span className="portfolio-window__eyebrow">Contact</span>
          <h3>Let&apos;s build something that feels effortless.</h3>
        </div>
        <img className="portfolio-contact__image" src="/images/contact.png" alt="Contact app illustration" draggable="false" />
      </div>

      <form className="portfolio-contact__form" aria-label="Contact form preview">
        <label>
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" autoComplete="name" />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" autoComplete="email" />
        </label>
        <label>
          <span>Message</span>
          <textarea name="message" rows="4" placeholder="Tell me what you want to build with Adrian." />
        </label>
        <button type="button">Draft message</button>
      </form>

      <div className="portfolio-contact__footer">
        <a className="contact-link" href="mailto:hello@example.com" data-testid="contact-link">
          hello@example.com
        </a>
        <ul className="portfolio-socials" aria-label="Social links">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} aria-label={link.label} target="_blank" rel="noreferrer">
                <img src={link.icon} alt="" draggable="false" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ContactWindow;

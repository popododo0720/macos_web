const MENU_ITEMS = ["Projects", "Testimonials", "Contact", "Resume"];

const formatMenuTime = () =>
  new Intl.DateTimeFormat("en", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

const MenuBar = () => {
  return (
    <header className="menu-bar" data-testid="menu-bar">
      <div className="menu-bar__cluster">
        <span className="menu-bar__mark" aria-label="Desktop brand mark">
          <img src="/figma/Apple%20Logo.svg" alt="" draggable="false" />
        </span>
        <strong className="menu-bar__app-name">Adrian&apos;s Portfolio</strong>
        <nav className="menu-bar__nav" aria-label="Desktop menu">
          {MENU_ITEMS.map((item) => (
            <button key={item} type="button" className="menu-bar__item">
              {item}
            </button>
          ))}
        </nav>
      </div>

      <div className="menu-bar__cluster menu-bar__status">
        <img className="menu-bar__status-icon" src="/icons/wifi.svg" alt="WiFi" />
        <span className="menu-bar__battery" aria-label="Battery charged">
          <span />
        </span>
        <time dateTime={new Date().toISOString()}>{formatMenuTime()}</time>
      </div>
    </header>
  );
};

export default MenuBar;

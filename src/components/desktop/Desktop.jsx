const Desktop = ({ children }) => {
  return (
    <main className="desktop-shell" data-testid="desktop">
      <div className="desktop-shell__wallpaper" aria-hidden="true" />
      {children}
    </main>
  );
};

export default Desktop;

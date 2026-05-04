import { useEffect, useRef } from "react";
import DockItem from "./DockItem.jsx";

const DOCK_APPS = [
  { id: "about", label: "Finder", icon: "/images/finder.png", launchId: "about" },
  { id: "projects", label: "Safari", icon: "/images/safari.png", launchId: "projects" },
  { id: "photos", label: "Photos", icon: "/images/photos.png" },
  { id: "contact", label: "Contact", icon: "/images/contact.png", launchId: "contact" },
  { id: "resume", label: "Resume", icon: "/images/pdf.png", launchId: "resume" },
  { id: "terminal", label: "Terminal", icon: "/images/terminal.png", launchId: "terminal" },
  { id: "trash", label: "Trash", icon: "/images/trash.png" },
];

const Dock = ({ onLaunch }) => {
  const dockRef = useRef(null);

  useEffect(() => {
    const dockItems = dockRef.current?.querySelectorAll(".dock-item") ?? [];

    dockItems.forEach((item) => {
      item.tabIndex = 0;
    });
  }, []);

  const handleKeyboardLaunch = (event) => {
    const dockItem = event.target.closest(".dock-item");

    if (!dockItem || !event.currentTarget.contains(dockItem)) {
      return;
    }

    if (event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      dockItem.click();
    }
  };

  return (
    <section ref={dockRef} className="desktop-dock" data-testid="dock" aria-label="App dock" onKeyDown={handleKeyboardLaunch}>
      <div className="dock-container">
        {DOCK_APPS.map((app) => (
          <DockItem key={app.id} {...app} onLaunch={onLaunch} />
        ))}
      </div>
    </section>
  );
};

export default Dock;

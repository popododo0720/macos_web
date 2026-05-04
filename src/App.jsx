import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useShallow } from "zustand/react/shallow";
import Desktop from "./components/desktop/Desktop.jsx";
import Dock from "./components/dock/Dock.jsx";
import MenuBar from "./components/menu-bar/MenuBar.jsx";
import WelcomeScreen from "./components/welcome/WelcomeScreen.jsx";
import AboutWindow from "./components/windows/apps/AboutWindow.jsx";
import ContactWindow from "./components/windows/apps/ContactWindow.jsx";
import ProjectsWindow from "./components/windows/apps/ProjectsWindow.jsx";
import ResumeWindow from "./components/windows/apps/ResumeWindow.jsx";
import TerminalWindow from "./components/windows/apps/TerminalWindow.jsx";
import WindowWrapper from "./components/windows/WindowWrapper.jsx";
import { useWindowStore } from "./store/windowStore";

gsap.registerPlugin(useGSAP);

const windows = [
  {
    id: "about",
    title: "About Me",
    Component: AboutWindow,
  },
  {
    id: "projects",
    title: "Projects",
    Component: ProjectsWindow,
  },
  {
    id: "contact",
    title: "Contact",
    Component: ContactWindow,
  },
  {
    id: "resume",
    title: "Resume",
    Component: ResumeWindow,
  },
  {
    id: "terminal",
    title: "Terminal",
    Component: TerminalWindow,
  },
];

const desktopIcons = [
  {
    id: "project-1",
    lines: ["Project 1", "SnapCast"],
    windowId: "projects",
    position: "project-one",
  },
  {
    id: "project-2",
    lines: ["Project 2", "Converso"],
    windowId: "projects",
    position: "project-two",
  },
  {
    id: "project-3",
    lines: ["Project 3", "PrepWise"],
    windowId: "projects",
    position: "project-three",
  },
];

const assetFallbacks = {
  profile: "/images/adrian-2.jpg",
  project: "/images/plain.png",
  contact: "/images/plain.png",
  resume: "/images/pdf.png",
  icon: "/images/plain.png",
};

const resolveFallbackAsset = (image) => {
  if (image.classList.contains("portfolio-about__photo")) {
    return assetFallbacks.profile;
  }

  if (image.closest(".portfolio-project-card")) {
    return assetFallbacks.project;
  }

  if (image.classList.contains("portfolio-contact__image")) {
    return assetFallbacks.contact;
  }

  if (image.classList.contains("portfolio-resume__icon")) {
    return assetFallbacks.resume;
  }

  return assetFallbacks.icon;
};

const App = () => {
  const desktopScopeRef = useRef(null);
  const { windowState, activeWindow, openWindow } = useWindowStore(
    useShallow((state) => ({
      windowState: state.windows,
      activeWindow: state.activeWindow,
      openWindow: state.openWindow,
    })),
  );

  const handleAssetError = (event) => {
    const image = event.target;

    if (image instanceof HTMLImageElement && image.dataset.fallbackApplied !== "true") {
      image.dataset.fallbackApplied = "true";
      image.src = resolveFallbackAsset(image);
    }
  };

  const handleResumeOpen = () => {
    window.open("/files/resume.pdf", "_blank", "noopener,noreferrer");
  };

  useGSAP(
    () => {
      const menuBar = "[data-testid='menu-bar']";
      const desktopStage = ".desktop-stage";
      const dock = "[data-testid='dock']";

      gsap
        .timeline({ defaults: { duration: 0.58, ease: "power3.out" }, delay: 2.25 })
        .fromTo(menuBar, { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0 })
        .fromTo(desktopStage, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, "-=0.18")
        .fromTo(dock, { autoAlpha: 0, y: 18, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1 }, "-=0.16");
    },
    { scope: desktopScopeRef },
  );

  return (
    <Desktop>
      <div ref={desktopScopeRef} className="contents" onErrorCapture={handleAssetError}>
        <MenuBar />
        <section className="desktop-stage" aria-label="Desktop workspace">
          <div className="desktop-icons" aria-label="Desktop shortcuts">
            {desktopIcons.map((icon) => (
              <button
                key={icon.id}
                type="button"
                className="desktop-icon group"
                data-testid={`desktop-icon-${icon.id}`}
                data-position={icon.position}
                aria-label={`Open ${icon.lines.join(" ")}`}
                onClick={() => openWindow(icon.windowId)}
              >
                <img src="/images/folder.png" alt="" draggable="false" />
                <span className="desktop-icon__label">
                  {icon.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </button>
            ))}
            <button
              type="button"
              className="desktop-icon desktop-icon--resume group"
              data-testid="desktop-icon-resume"
              data-position="resume"
              aria-label="Open Resume.pdf"
              onClick={handleResumeOpen}
            >
              <img src="/images/pdf.png" alt="" draggable="false" />
              <span className="desktop-icon__label">
                <span>Resume.pdf</span>
              </span>
            </button>
          </div>
          <div className="desktop-note">
            <h1 className="desktop-note__title">
              <span className="desktop-note__platform">Apple MacOS</span>
              <span className="desktop-note__script">Portfolio</span>
            </h1>
          </div>
        </section>
        {windows.map((windowItem) => {
          const WindowContent = windowItem.Component;

          return windowState[windowItem.id].isOpen && !windowState[windowItem.id].isMinimized ? (
            <WindowWrapper key={windowItem.id} windowId={windowItem.id} title={windowItem.title} isActive={activeWindow === windowItem.id}>
              <WindowContent />
            </WindowWrapper>
          ) : null;
        })}
        <Dock onLaunch={openWindow} />
      </div>
      <WelcomeScreen />
    </Desktop>
  );
};

export default App;

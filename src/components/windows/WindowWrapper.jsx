import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { useShallow } from "zustand/react/shallow";
import { useWindowStore } from "../../store/windowStore";

gsap.registerPlugin(useGSAP, Draggable);

const WindowWrapper = ({ windowId, title, children, isActive }) => {
  const frameRef = useRef(null);
  const titlebarRef = useRef(null);
  const titleId = `${windowId}-window-title`;
  const [isClosing, setIsClosing] = useState(false);
  const { windowState, closeWindow, minimizeWindow, focusWindow, moveWindow } = useWindowStore(
    useShallow((state) => ({
      windowState: state.windows[windowId],
      closeWindow: state.closeWindow,
      minimizeWindow: state.minimizeWindow,
      focusWindow: state.focusWindow,
      moveWindow: state.moveWindow,
    })),
  );

  useGSAP(
    () => {
      const frame = frameRef.current;
      const titlebar = titlebarRef.current;
      const desktop = document.querySelector("[data-testid='desktop']");

      if (!frame || !titlebar || !desktop) {
        return undefined;
      }

      gsap.fromTo(
        frame,
        { autoAlpha: 0, scale: 0.8, y: 18 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)", clearProps: "opacity,visibility,transform" },
      );

      Draggable.get(frame)?.kill();

      const [draggable] = Draggable.create(frame, {
        type: "x,y",
        trigger: titlebar,
        bounds: desktop,
        allowEventDefault: true,
        onPress: () => focusWindow(windowId),
        onDragEnd: function handleDragEnd() {
          const frameRect = frame.getBoundingClientRect();
          const desktopRect = desktop.getBoundingClientRect();
          const nextPosition = {
            x: Math.round(frameRect.left - desktopRect.left),
            y: Math.round(frameRect.top - desktopRect.top),
          };

          gsap.set(frame, { left: nextPosition.x, top: nextPosition.y, x: 0, y: 0 });
          moveWindow(windowId, nextPosition);
        },
      });

      return () => draggable.kill();
    },
    { scope: frameRef, dependencies: [windowId, focusWindow, moveWindow], revertOnUpdate: true },
  );

  const handleClose = (event) => {
    event.stopPropagation();

    if (isClosing) {
      return;
    }

    setIsClosing(true);
    gsap.to(frameRef.current, {
      autoAlpha: 0,
      scale: 0.86,
      y: 14,
      duration: 0.24,
      ease: "power2.in",
      onComplete: () => closeWindow(windowId),
    });
  };

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const focusTimer = window.setTimeout(() => {
      frameRef.current?.focus({ preventScroll: true });
    }, 0);

    return () => window.clearTimeout(focusTimer);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeWindow(windowId);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeWindow, isActive, windowId]);

  if (!windowState.isOpen || windowState.isMinimized) {
    return null;
  }

  return (
    <section
      ref={frameRef}
      className="window-wrapper"
      data-testid={`window-${windowId}-frame`}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      onFocus={() => focusWindow(windowId)}
      onMouseDown={() => focusWindow(windowId)}
      style={{
        left: `${windowState.position.x}px`,
        top: `${windowState.position.y}px`,
        zIndex: windowState.zIndex,
      }}
    >
      <header ref={titlebarRef} className="window-wrapper__titlebar" data-testid={`window-${windowId}-titlebar`}>
        <div className="window-wrapper__controls" role="toolbar" aria-label={`${title} window controls`}>
          <button
            type="button"
            className="window-wrapper__control window-wrapper__control--close"
            data-testid={`window-${windowId}-close`}
            aria-label={`Close ${title}`}
            onClick={handleClose}
            disabled={isClosing}
          />
          <button
            type="button"
            className="window-wrapper__control window-wrapper__control--minimize"
            data-testid={`window-${windowId}-minimize`}
            aria-label={`Minimize ${title}`}
            onClick={(event) => {
              event.stopPropagation();
              minimizeWindow(windowId);
            }}
          />
          <button
            type="button"
            className="window-wrapper__control window-wrapper__control--maximize"
            aria-label={`Maximize ${title} unavailable`}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
        <h2 id={titleId}>{title}</h2>
        <div className="window-wrapper__spacer" />
      </header>
      <div className="window-wrapper__content">{children}</div>
    </section>
  );
};

export default WindowWrapper;

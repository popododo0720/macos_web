import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const WelcomeScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const screenRef = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(screenRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
        .fromTo(".welcome-screen__mark", { scale: 0.72, y: 12 }, { scale: 1, y: 0, duration: 0.62, ease: "back.out(1.8)" }, "-=0.18")
        .fromTo(".welcome-screen__copy", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.22")
        .to(screenRef.current, { autoAlpha: 0, duration: 0.42, delay: 1.15, ease: "power2.inOut", onComplete: () => setIsVisible(false) });
    },
    { scope: screenRef },
  );

  if (!isVisible) {
    return null;
  }

  return (
    <section
      ref={screenRef}
      className="fixed inset-0 z-[60] flex select-none items-center justify-center bg-shell-ink/70 text-white backdrop-blur-3xl"
      data-testid="welcome-screen"
      aria-label="Welcome animation"
    >
      <div className="welcome-screen__copy flex flex-col items-center gap-4 rounded-shell border border-shell-glass-border bg-shell-glass px-10 py-9 text-center shadow-shell-glass">
        <span className="welcome-screen__mark flex size-16 items-center justify-center rounded-2xl bg-shell-glass-strong text-4xl font-black text-shell-ink shadow-lg">
          ⌘
        </span>
        <div className="space-y-2">
          <p className="font-roboto text-xs font-bold uppercase tracking-[0.36em] text-shell-accent">Portfolio OS</p>
          <h2 className="text-3xl font-black tracking-tight text-white">Initializing desktop</h2>
        </div>
      </div>
    </section>
  );
};

export default WelcomeScreen;

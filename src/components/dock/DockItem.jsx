import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const DockItem = ({ id, label, icon, launchId, onLaunch }) => {
  const [hasIconError, setHasIconError] = useState(false);
  const itemRef = useRef(null);

  useGSAP(
    () => {
      gsap.set(itemRef.current, { transformOrigin: "50% 100%" });
    },
    { scope: itemRef },
  );

  const raiseItem = () => {
    gsap.to(itemRef.current, { scale: 1.2, y: -8, duration: 0.44, ease: "elastic.out(1, 0.55)", overwrite: "auto" });
  };

  const settleItem = () => {
    gsap.to(itemRef.current, { scale: 1, y: 0, duration: 0.28, ease: "power3.out", overwrite: "auto" });
  };

  const handleLaunch = () => {
    if (launchId) {
      onLaunch(launchId);
    }
  };

  return (
    <button
      ref={itemRef}
      type="button"
      className="dock-item group"
      data-testid={`dock-${id}`}
      aria-label={launchId ? `Open ${label}` : `${label} dock item`}
      onClick={handleLaunch}
      onFocus={raiseItem}
      onBlur={settleItem}
      onMouseEnter={raiseItem}
      onMouseLeave={settleItem}
    >
      <span className="dock-item__tooltip">{label}</span>
      <span className="dock-item__icon">
        {hasIconError ? (
          <span className="dock-item__fallback" aria-hidden="true">
            {label.slice(0, 1)}
          </span>
        ) : (
          <img
            src={icon}
            alt=""
            draggable="false"
            onError={() => setHasIconError(true)}
          />
        )}
      </span>
      <span className="dock-item__indicator" aria-hidden="true" />
    </button>
  );
};

export default DockItem;

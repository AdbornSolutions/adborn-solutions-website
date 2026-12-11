import { useEffect, useState } from "react";
import logo from "../../assets/images/adbornbgremovelogo.png";
import "./Intro.css";

const INTRO_SESSION_KEY = "adborn-intro-seen";
const INTRO_DURATION = 4800;

function Intro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;

    return (
      window.sessionStorage.getItem(INTRO_SESSION_KEY) !== "complete" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  useEffect(() => {
    if (!visible) {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "complete");
      return undefined;
    }

    window.sessionStorage.setItem(INTRO_SESSION_KEY, "complete");
    document.body.classList.add("adborn-intro-active");
    const timeoutId = window.setTimeout(
      () => setVisible(false),
      INTRO_DURATION,
    );

    return () => {
      window.clearTimeout(timeoutId);
      document.body.classList.remove("adborn-intro-active");
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="adborn-intro" role="status" aria-label="AdBorn Solutions">
      <div className="adborn-intro__ambience" aria-hidden="true" />
      <div className="adborn-intro__content">
        <div className="adborn-intro__emblem">
          <span className="adborn-intro__ring" aria-hidden="true" />
          <img
            className="adborn-intro__logo"
            src={logo}
            alt="AdBorn Solutions"
          />
        </div>
        <h1 className="adborn-intro__name">AdBorn Solutions</h1>
        <p className="adborn-intro__tagline">We Build. We Brand. We Grow.</p>
        <div className="adborn-intro__progress" aria-hidden="true">
          <span />
        </div>
      </div>
      <div className="adborn-intro__wave" aria-hidden="true" />
    </div>
  );
}

export default Intro;

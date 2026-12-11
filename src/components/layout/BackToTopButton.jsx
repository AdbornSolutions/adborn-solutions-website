import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setIsVisible(window.scrollY > 400);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={scrollToTop}
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#bd75ff] via-[#872eff] to-[#4a12b8] text-white shadow-[0_0_26px_rgba(139,55,255,0.42),0_10px_28px_rgba(0,0,0,0.3)] transition duration-300 ease-out hover:scale-105 hover:shadow-[0_0_36px_rgba(160,84,255,0.62),0_10px_28px_rgba(0,0,0,0.3)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-200 focus-visible:ring-offset-4 focus-visible:ring-offset-black motion-reduce:transition-none sm:bottom-[30px] sm:right-[30px] ${
        isVisible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-2 scale-90 opacity-0"
      }`}
    >
      <ArrowUp size={23} strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
}

export default BackToTopButton;

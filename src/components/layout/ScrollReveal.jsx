import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

const REVEAL_SELECTOR = [
  "main.site-main h1",
  "main.site-main h2",
  "main.site-main h3",
  "main.site-main p",
  "main.site-main img",
  "main.site-main article",
  "main.site-main [class~='card']",
  "main.site-main [class*='-card']",
  "main.site-main a[class*='btn']",
  "main.site-main button[class*='btn']",
  "main.site-main a[class*='button']",
  "main.site-main button[class*='button']",
  "main.site-main [class*='cta'] a",
  "main.site-main [class*='cta'] button",
].join(", ");

function isCard(element) {
  return (
    element.tagName.toLowerCase() === "article" ||
    Array.from(element.classList).some(
      (className) =>
        className === "card" ||
        className.endsWith("-card") ||
        className.includes("-card-"),
    )
  );
}

function hasCardAncestor(element, root) {
  let ancestor = element.parentElement;

  while (ancestor && ancestor !== root) {
    if (isCard(ancestor)) return true;
    ancestor = ancestor.parentElement;
  }

  return false;
}

function hasExistingMotion(element, root) {
  if (element.closest("section[class*='hero'], [data-scroll-reveal-ignore]")) {
    return true;
  }

  let current = element;
  while (current && current !== root) {
    if (
      (current.style.opacity && current.style.opacity !== "1") ||
      (current.style.transform && current.style.transform !== "none")
    ) {
      return true;
    }

    current = current.parentElement;
  }

  return false;
}

function ScrollReveal() {
  const location = useLocation();

  useLayoutEffect(() => {
    const root = document.querySelector("main.site-main");
    if (!root || !("IntersectionObserver" in window)) return undefined;

    const candidates = Array.from(root.querySelectorAll(REVEAL_SELECTOR)).filter(
      (element) => {
        if (hasExistingMotion(element, root)) return false;
        if (hasCardAncestor(element, root)) return false;
        return true;
      },
    );

    if (!candidates.length) return undefined;

    const siblingGroups = new Map();
    candidates.forEach((element) => {
      const parent = element.parentElement;
      const group = siblingGroups.get(parent) || [];
      group.push(element);
      siblingGroups.set(parent, group);
    });

    candidates.forEach((element) => {
      const siblings = siblingGroups.get(element.parentElement);
      const index = siblings.indexOf(element);
      element.style.setProperty(
        "--scroll-reveal-delay",
        `${Math.min(index * 75, 375)}ms`,
      );
      element.dataset.scrollReveal = "true";
    });

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.scrollRevealVisible = "true";
          currentObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px",
      },
    );

    document.documentElement.dataset.scrollRevealEnabled = "true";
    candidates.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      candidates.forEach((element) => {
        delete element.dataset.scrollReveal;
        delete element.dataset.scrollRevealVisible;
        element.style.removeProperty("--scroll-reveal-delay");
      });
      delete document.documentElement.dataset.scrollRevealEnabled;
    };
  }, [location.key]);

  return null;
}

export default ScrollReveal;

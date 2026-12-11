import { useEffect, useRef } from "react";
import "./CursorTrail.css";

const MAX_PARTICLES = 28;
const PARTICLE_LIFETIME = 640;
const MIN_PARTICLE_DISTANCE = 9;
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="button"], input[type="submit"], summary';

function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const pointerSupport = window.matchMedia("(any-pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!pointerSupport.matches || reducedMotion.matches) return undefined;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    let frameId = 0;
    let pointerVisible = false;
    let hoveringInteractive = false;
    let targetX = 0;
    let targetY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let lastParticleX = 0;
    let lastParticleY = 0;
    let particles = [];

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const requestFrame = () => {
      if (!frameId) frameId = window.requestAnimationFrame(drawFrame);
    };

    function drawFrame(timestamp) {
      frameId = 0;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let cursorMoving = false;
      if (pointerVisible) {
        cursorX += (targetX - cursorX) * 0.28;
        cursorY += (targetY - cursorY) * 0.28;
        cursorMoving =
          Math.abs(targetX - cursorX) > 0.2 ||
          Math.abs(targetY - cursorY) > 0.2;

        const outerRadius = hoveringInteractive ? 18 : 12;
        const dotRadius = hoveringInteractive ? 5 : 3.5;
        context.beginPath();
        context.arc(cursorX, cursorY, outerRadius, 0, Math.PI * 2);
        context.strokeStyle = hoveringInteractive
          ? "rgba(192, 132, 252, 0.85)"
          : "rgba(168, 85, 247, 0.68)";
        context.lineWidth = 1;
        context.shadowColor = "rgba(147, 51, 234, 0.95)";
        context.shadowBlur = hoveringInteractive ? 20 : 16;
        context.stroke();

        context.beginPath();
        context.arc(cursorX, cursorY, dotRadius, 0, Math.PI * 2);
        context.fillStyle = "#a855f7";
        context.shadowBlur = 18;
        context.fill();
        context.shadowBlur = 0;
      }

      const activeParticles = [];
      for (const particle of particles) {
        const age = (timestamp - particle.createdAt) / PARTICLE_LIFETIME;
        if (age >= 1) continue;

        const radius = particle.radius * (1 - age);
        context.beginPath();
        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        context.globalAlpha = 1 - age;
        context.fillStyle = "#9333ea";
        context.shadowColor = "rgba(168, 85, 247, 0.95)";
        context.shadowBlur = radius * 5;
        context.fill();
        context.globalAlpha = 1;
        context.shadowBlur = 0;
        activeParticles.push(particle);
      }
      particles = activeParticles;

      if (cursorMoving || particles.length > 0) requestFrame();
    }

    const findInteractive = (target) =>
      target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;

      if (!pointerVisible) {
        cursorX = event.clientX;
        cursorY = event.clientY;
        lastParticleX = event.clientX;
        lastParticleY = event.clientY;
      }

      targetX = event.clientX;
      targetY = event.clientY;
      pointerVisible = true;
      hoveringInteractive = findInteractive(event.target);

      const deltaX = event.clientX - lastParticleX;
      const deltaY = event.clientY - lastParticleY;
      if (Math.hypot(deltaX, deltaY) >= MIN_PARTICLE_DISTANCE) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        particles.push({
          x: event.clientX,
          y: event.clientY,
          createdAt: performance.now(),
          radius: 1.8 + Math.random() * 1.2,
        });
        lastParticleX = event.clientX;
        lastParticleY = event.clientY;
      }

      requestFrame();
    };

    const handlePointerOut = (event) => {
      if (event.relatedTarget) {
        hoveringInteractive = findInteractive(event.relatedTarget);
        return;
      }

      pointerVisible = false;
      hoveringInteractive = false;
      requestFrame();
    };

    const handleWindowBlur = () => {
      pointerVisible = false;
      hoveringInteractive = false;
      requestFrame();
    };

    resizeCanvas();
    document.body.classList.add("adborn-custom-cursor");
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", handleWindowBlur);
      document.body.classList.remove("adborn-custom-cursor");
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="adborn-cursor-trail"
      aria-hidden="true"
    />
  );
}

export default CursorTrail;

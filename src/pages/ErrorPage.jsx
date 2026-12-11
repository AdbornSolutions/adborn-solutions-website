import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home, RotateCcw } from "lucide-react";

function getCourtGeometry(width, height) {
  const numberX = width * 0.075;
  const numberWidth = Math.min(width * 0.52, 555);
  const numberFontSize = Math.min(width * 0.235, 250);
  const numberBaseline = height * 0.65;
  const radius = Math.max(
    14,
    Math.min(numberFontSize * 0.34, height * 0.18),
  );
  const rimY = height * 0.52;
  const rimCenter = width * 0.765;
  const rimWidth = Math.max(width * 0.17, radius * 2 + 12);
  const rimLeft = rimCenter - rimWidth / 2;
  const rimRight = rimCenter + rimWidth / 2;
  const desktopBallOffset = width > 620 ? Math.min(width * 0.012, 12) : 0;

  return {
    radius,
    numberX,
    numberWidth,
    numberFontSize,
    numberBaseline,
    rimY,
    rimLeft,
    rimRight,
    rimCenter,
    boardX: width * 0.875,
    boardTop: height * 0.27,
    boardBottom: height * 0.62,
    floorY: height * 0.9,
    homeX: numberX + numberWidth / 2 + desktopBallOffset,
    homeY: numberBaseline - numberFontSize * 0.36,
  };
}

const INITIAL_DIMENSIONS = { width: 1000, height: 460 };
const INITIAL_GEOMETRY = getCourtGeometry(
  INITIAL_DIMENSIONS.width,
  INITIAL_DIMENSIONS.height,
);

function syncBallPosition(element, game) {
  if (element) {
    element.setAttribute("transform", `translate(${game.x} ${game.y})`);
  }
}

function ServerErrorPage() {
  return (
    <section className="error-page">
      <div className="error-content">
        <div className="error-icon">
          <AlertTriangle size={42} strokeWidth={1.5} />
        </div>

        <h1>500</h1>
        <h2>Something Went Wrong!</h2>
        <p>
          We&apos;re experiencing a technical issue while loading this page.
          Please try again after some time.
        </p>

        <div className="error-buttons">
          <Link to="/" className="error-home-button">
            <Home size={18} />
            Back to Home
          </Link>

          <button
            type="button"
            className="error-back-button"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <div className="error-brand">AdBorn Solutions</div>
      </div>

      <style>{`
        .error-page {
          min-height: 75vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 20px;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          text-align: center;
        }

        .error-content {
          width: 100%;
          max-width: 650px;
          margin: auto;
        }

        .error-icon {
          width: 85px;
          height: 85px;
          margin: 0 auto 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #8b5cf6;
          border-radius: 50%;
          color: #a879ff;
          background: rgba(139, 92, 246, 0.10);
        }

        .error-content h1 {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(75px, 12vw, 125px);
          line-height: 1;
          color: #a879ff;
          font-weight: 700;
        }

        .error-content h2 {
          margin: 18px 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(27px, 4vw, 38px);
          font-weight: 400;
          color: #fff;
        }

        .error-content p {
          max-width: 540px;
          margin: 0 auto;
          color: #aaa;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.7;
        }

        .error-buttons {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 35px;
        }

        .error-home-button,
        .error-back-button {
          min-height: 48px;
          padding: 0 24px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 30px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          text-decoration: none;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .error-home-button {
          color: #fff;
          background: linear-gradient(100deg, #6722d4, #3478ff);
          border: none;
        }

        .error-home-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(116, 66, 255, 0.3);
        }

        .error-back-button {
          color: #fff;
          background: transparent;
          border: 1px solid #777;
        }

        .error-back-button:hover {
          border-color: #a879ff;
          color: #a879ff;
        }

        .error-brand {
          margin-top: 65px;
          color: #666;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          letter-spacing: 1px;
        }

        @media (max-width: 550px) {
          .error-page {
            min-height: 70vh;
            padding: 60px 20px;
          }

          .error-content p {
            font-size: 14px;
          }

          .error-buttons {
            flex-direction: column;
          }

          .error-home-button,
          .error-back-button {
            width: 100%;
            max-width: 240px;
          }
        }
      `}</style>
    </section>
  );
}

function BasketballNotFoundPage() {
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const ballRef = useRef(null);
  const animationFrameRef = useRef(null);
  const dimensionsRef = useRef(INITIAL_DIMENSIONS);
  const gameRef = useRef({
    mode: "idle",
    x: INITIAL_GEOMETRY.homeX,
    y: INITIAL_GEOMETRY.homeY,
    homeX: INITIAL_GEOMETRY.homeX,
    homeY: INITIAL_GEOMETRY.homeY,
    startX: INITIAL_GEOMETRY.homeX,
    startY: INITIAL_GEOMETRY.homeY,
    vx: 0,
    vy: 0,
    previousY: INITIAL_GEOMETRY.homeY,
    pointerId: null,
    pointerOffsetX: 0,
    pointerOffsetY: 0,
    lastFrame: 0,
    flightElapsed: 0,
    bounceCount: 0,
    scored: false,
    returnStartedAt: 0,
    returnFromX: 0,
    returnFromY: 0,
  });

  const [dimensions, setDimensions] = useState(INITIAL_DIMENSIONS);
  const [score, setScore] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [aimPoints, setAimPoints] = useState([]);
  const [scoreEffect, setScoreEffect] = useState(0);
  const [netEffect, setNetEffect] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      const height = Math.round(entry.contentRect.height);
      if (!width || !height) return;

      const nextDimensions = { width, height };
      const geometry = getCourtGeometry(width, height);
      const game = gameRef.current;

      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      Object.assign(game, {
        mode: "idle",
        x: geometry.homeX,
        y: geometry.homeY,
        homeX: geometry.homeX,
        homeY: geometry.homeY,
        startX: geometry.homeX,
        startY: geometry.homeY,
        vx: 0,
        vy: 0,
        pointerId: null,
        lastFrame: 0,
        flightElapsed: 0,
        bounceCount: 0,
        scored: false,
      });

      dimensionsRef.current = nextDimensions;
      setDimensions(nextDimensions);
      setIsDragging(false);
      setAimPoints([]);
      syncBallPosition(ballRef.current, game);
    });

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    },
    [],
  );

  function getPointerPoint(event) {
    const svg = svgRef.current;
    if (!svg) return null;

    const bounds = svg.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;

    return {
      x: ((event.clientX - bounds.left) / bounds.width) * dimensionsRef.current.width,
      y: ((event.clientY - bounds.top) / bounds.height) * dimensionsRef.current.height,
    };
  }

  function makeAimPoints(startX, startY, releaseX, releaseY) {
    const { width, height } = dimensionsRef.current;
    const pullX = startX - releaseX;
    const pullY = startY - releaseY;
    const pullLength = Math.hypot(pullX, pullY);
    if (pullLength < 8) return [];

    const factor = width < 560 ? 3.4 : 4.5;
    const vx = pullX * factor;
    const vy = pullY * factor;
    const gravity = height * 1.5;
    const points = [];

    for (let step = 1; step <= 20; step += 1) {
      const time = step * 0.045;
      const x = startX + vx * time;
      const y = startY + vy * time + 0.5 * gravity * time * time;
      if (y > height * 0.9 || x > width) break;
      points.push({ x, y });
    }

    return points;
  }

  function handlePointerDown(event) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    const game = gameRef.current;
    if (game.mode !== "idle") return;

    const point = getPointerPoint(event);
    if (!point) return;

    event.preventDefault();
    game.mode = "dragging";
    game.startX = game.homeX;
    game.startY = game.homeY;
    game.pointerId = event.pointerId;
    game.pointerOffsetX = game.x - point.x;
    game.pointerOffsetY = game.y - point.y;

    if (svgRef.current?.setPointerCapture) {
      svgRef.current.setPointerCapture(event.pointerId);
    }

    setIsDragging(true);
    setAimPoints([]);
  }

  function handlePointerMove(event) {
    const game = gameRef.current;
    if (game.mode !== "dragging" || event.pointerId !== game.pointerId) return;

    const point = getPointerPoint(event);
    if (!point) return;

    event.preventDefault();
    const geometry = getCourtGeometry(
      dimensionsRef.current.width,
      dimensionsRef.current.height,
    );
    game.x = Math.min(
      dimensionsRef.current.width - geometry.radius,
      Math.max(geometry.radius, point.x + game.pointerOffsetX),
    );
    game.y = Math.min(
      dimensionsRef.current.height - geometry.radius,
      Math.max(geometry.radius, point.y + game.pointerOffsetY),
    );

    syncBallPosition(ballRef.current, game);
    setAimPoints(makeAimPoints(game.startX, game.startY, game.x, game.y));
  }

  function beginReturn(game, timestamp) {
    game.mode = "returning";
    game.returnStartedAt = timestamp;
    game.returnFromX = game.x;
    game.returnFromY = game.y;
  }

  function animateShot(timestamp) {
    const game = gameRef.current;
    const { width, height } = dimensionsRef.current;
    const geometry = getCourtGeometry(width, height);

    if (game.mode === "flying") {
      const delta = game.lastFrame
        ? Math.min((timestamp - game.lastFrame) / 1000, 0.032)
        : 0;
      game.lastFrame = timestamp;
      game.flightElapsed += delta;

      const oldX = game.x;
      const oldY = game.y;
      game.previousY = oldY;
      game.vy += height * 1.5 * delta;
      game.x += game.vx * delta;
      game.y += game.vy * delta;

      if (!game.scored && oldY < geometry.rimY && game.y >= geometry.rimY) {
        const crossingRatio =
          (geometry.rimY - oldY) / Math.max(1, game.y - oldY);
        const crossingX = oldX + (game.x - oldX) * crossingRatio;
        const insideHoop =
          crossingX > geometry.rimLeft + geometry.radius * 0.9 &&
          crossingX < geometry.rimRight - geometry.radius * 0.9;

        if (game.vy > 0 && insideHoop) {
          game.scored = true;
          setScore((currentScore) => currentScore + 1);
          setScoreEffect((effect) => effect + 1);
          setNetEffect((effect) => effect + 1);
        }
      }

      if (
        game.vx > 0 &&
        oldX + geometry.radius < geometry.boardX &&
        game.x + geometry.radius >= geometry.boardX &&
        game.y > geometry.boardTop - geometry.radius &&
        game.y < geometry.boardBottom + geometry.radius
      ) {
        game.x = geometry.boardX - geometry.radius;
        game.vx = -Math.abs(game.vx) * 0.48;
        game.vy *= 0.82;
      }

      if (!game.scored && game.vy > 0 && oldY < geometry.rimY) {
        [geometry.rimLeft, geometry.rimRight].forEach((rimX) => {
          const dx = game.x - rimX;
          const dy = game.y - geometry.rimY;
          const distance = Math.hypot(dx, dy);
          const minDistance = geometry.radius + 3;

          if (distance >= minDistance || distance === 0) return;

          const normalX = dx / distance;
          const normalY = dy / distance;
          const velocityAlongNormal =
            game.vx * normalX + game.vy * normalY;

          if (velocityAlongNormal >= 0) return;

          game.vx -= 1.45 * velocityAlongNormal * normalX;
          game.vy -= 1.45 * velocityAlongNormal * normalY;
          game.x = rimX + normalX * minDistance;
          game.y = geometry.rimY + normalY * minDistance;
        });
      }

      if (game.x < geometry.radius) {
        game.x = geometry.radius;
        game.vx = Math.abs(game.vx) * 0.58;
      } else if (game.x > width - geometry.radius) {
        game.x = width - geometry.radius;
        game.vx = -Math.abs(game.vx) * 0.58;
      }

      if (game.y < -geometry.radius && game.vy < 0) {
        game.y = -geometry.radius;
        game.vy = Math.abs(game.vy) * 0.55;
      }

      const floor = geometry.floorY - geometry.radius;
      if (game.y >= floor) {
        game.y = floor;

        if (Math.abs(game.vy) > 145 && game.bounceCount < 1) {
          game.vy = -Math.abs(game.vy) * 0.32;
          game.vx *= 0.58;
          game.bounceCount += 1;
        } else {
          beginReturn(game, timestamp);
        }
      } else if (game.flightElapsed > 4) {
        beginReturn(game, timestamp);
      }
    }

    if (game.mode === "returning") {
      const progress = Math.min((timestamp - game.returnStartedAt) / 480, 1);
      const eased = 1 - (1 - progress) ** 3;
      game.x = game.returnFromX + (game.homeX - game.returnFromX) * eased;
      game.y =
        game.returnFromY +
        (game.homeY - game.returnFromY) * eased -
        Math.sin(progress * Math.PI) * Math.min(22, geometry.radius);

      if (progress >= 1) {
        game.mode = "idle";
        game.x = game.homeX;
        game.y = game.homeY;
        game.vx = 0;
        game.vy = 0;
        game.pointerId = null;
        syncBallPosition(ballRef.current, game);
        animationFrameRef.current = null;
        return;
      }
    }

    syncBallPosition(ballRef.current, game);
    animationFrameRef.current = requestAnimationFrame(animateShot);
  }

  function launchShot() {
    const game = gameRef.current;
    if (game.mode !== "dragging") return;

    const pullX = game.startX - game.x;
    const pullY = game.startY - game.y;
    const pullLength = Math.hypot(pullX, pullY);
    game.pointerId = null;
    setIsDragging(false);
    setAimPoints([]);

    if (pullLength < 12) {
      game.mode = "idle";
      game.x = game.homeX;
      game.y = game.homeY;
      syncBallPosition(ballRef.current, game);
      return;
    }

    const factor = dimensionsRef.current.width < 560 ? 3.4 : 4.5;
    game.x = game.homeX;
    game.y = game.homeY;
    game.vx = pullX * factor;
    game.vy = pullY * factor;
    game.previousY = game.y;
    game.lastFrame = 0;
    game.flightElapsed = 0;
    game.bounceCount = 0;
    game.scored = false;
    game.mode = "flying";
    syncBallPosition(ballRef.current, game);
    animationFrameRef.current = requestAnimationFrame(animateShot);
  }

  function handlePointerUp(event) {
    const game = gameRef.current;
    if (game.mode !== "dragging" || event.pointerId !== game.pointerId) return;
    launchShot();
  }

  function handlePointerCancel() {
    const game = gameRef.current;
    if (game.mode !== "dragging") return;

    game.mode = "idle";
    game.x = game.homeX;
    game.y = game.homeY;
    game.pointerId = null;
    syncBallPosition(ballRef.current, game);
    setIsDragging(false);
    setAimPoints([]);
  }

  function resetGame() {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    const game = gameRef.current;
    if (
      game.pointerId !== null &&
      svgRef.current?.hasPointerCapture?.(game.pointerId)
    ) {
      svgRef.current.releasePointerCapture(game.pointerId);
    }

    game.mode = "idle";
    game.x = game.homeX;
    game.y = game.homeY;
    game.vx = 0;
    game.vy = 0;
    game.pointerId = null;
    game.scored = false;
    game.flightElapsed = 0;
    game.bounceCount = 0;

    syncBallPosition(ballRef.current, game);
    setScore(0);
    setScoreEffect(0);
    setNetEffect(0);
    setAimPoints([]);
    setIsDragging(false);
  }

  function handleBallKeyDown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();

    const game = gameRef.current;
    if (game.mode !== "idle") return;

    const geometry = getCourtGeometry(
      dimensionsRef.current.width,
      dimensionsRef.current.height,
    );
    const flightTime = 0.62;
    game.x = game.homeX;
    game.y = game.homeY;
    game.vx = (geometry.rimCenter - game.homeX) / flightTime;
    game.vy =
      (geometry.rimY -
        game.homeY -
        0.5 * dimensionsRef.current.height * 1.5 * flightTime ** 2) /
      flightTime;
    game.previousY = game.y;
    game.lastFrame = 0;
    game.flightElapsed = 0;
    game.bounceCount = 0;
    game.scored = false;
    game.mode = "flying";
    animationFrameRef.current = requestAnimationFrame(animateShot);
  }

  const geometry = getCourtGeometry(dimensions.width, dimensions.height);
  const aimPolyline = aimPoints.map(({ x, y }) => `${x},${y}`).join(" ");

  return (
    <section className="basketball-404">
      <div className="basketball-game">
        <header className="basketball-header">
          <div className="basketball-heading">
            <h1>PAGE NOT FOUND.</h1>
          </div>

          <div className="basketball-score" aria-live="polite" aria-atomic="true">
            <span className="basketball-score-label">SCORE</span>
            <span className="basketball-score-value" key={score}>
              {score}
            </span>
          </div>
        </header>

        <div className="basketball-stage" ref={stageRef}>
          <svg
            ref={svgRef}
            className="basketball-court"
            viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <defs>
              <radialGradient id="basketball-glow">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="basketball-fill" cx="30%" cy="24%">
                <stop offset="0%" stopColor="#ffd078" />
                <stop offset="48%" stopColor="#ff9d35" />
                <stop offset="100%" stopColor="#d8561e" />
              </radialGradient>
              <clipPath id="basketball-shape">
                <circle r={geometry.radius} />
              </clipPath>
            </defs>

            <ellipse
              cx={geometry.rimCenter}
              cy={geometry.rimY + geometry.radius * 2}
              rx={dimensions.width * 0.24}
              ry={dimensions.height * 0.37}
              fill="url(#basketball-glow)"
            />

            <line
              x1="0"
              y1={geometry.floorY}
              x2={dimensions.width}
              y2={geometry.floorY}
              className="basketball-court-line"
            />

            <text
              x={geometry.numberX}
              y={geometry.numberBaseline}
              textLength={geometry.numberWidth / 3}
              lengthAdjust="spacingAndGlyphs"
              fontSize={geometry.numberFontSize}
              className="basketball-404-number"
            >
              4
            </text>
            <text
              x={geometry.numberX + (geometry.numberWidth * 2) / 3}
              y={geometry.numberBaseline}
              textLength={geometry.numberWidth / 3}
              lengthAdjust="spacingAndGlyphs"
              fontSize={geometry.numberFontSize}
              className="basketball-404-number"
            >
              4
            </text>
            <text
              x={dimensions.width * 0.09}
              y={dimensions.height * 0.74}
              fontSize={Math.max(11, Math.min(dimensions.width * 0.016, 15))}
              className="basketball-instruction"
            >
              {isDragging ? "Aim your shot" : "Drag back & release to shoot"}
            </text>

            {aimPolyline && (
              <>
                <polyline
                  points={aimPolyline}
                  className="basketball-aim-line"
                />
                {aimPoints.length > 0 && (
                  <circle
                    cx={aimPoints[aimPoints.length - 1].x}
                    cy={aimPoints[aimPoints.length - 1].y}
                    r={4}
                    className="basketball-aim-point"
                  />
                )}
              </>
            )}

            <g className="basketball-hoop">
              <line
                x1={geometry.boardX}
                y1={geometry.boardTop}
                x2={geometry.boardX}
                y2={geometry.boardBottom}
                className="basketball-backboard"
              />
              <line
                x1={geometry.boardX - dimensions.width * 0.025}
                y1={geometry.rimY - geometry.radius * 0.55}
                x2={geometry.boardX}
                y2={geometry.rimY - geometry.radius * 0.55}
                className="basketball-board-mark"
              />
              <path
                d={`M ${geometry.rimLeft} ${geometry.rimY} Q ${geometry.rimCenter} ${geometry.rimY + 4} ${geometry.rimRight} ${geometry.rimY}`}
                className="basketball-rim"
              />
              <g
                key={netEffect}
                className={`basketball-net ${netEffect ? "basketball-net-hit" : ""}`}
              >
                <path
                  d={`M ${geometry.rimLeft + 3} ${geometry.rimY + 4} L ${geometry.rimLeft + dimensions.width * 0.035} ${geometry.rimY + dimensions.height * 0.16} Q ${geometry.rimCenter} ${geometry.rimY + dimensions.height * 0.2} ${geometry.rimRight - dimensions.width * 0.035} ${geometry.rimY + dimensions.height * 0.16} L ${geometry.rimRight - 3} ${geometry.rimY + 4}`}
                />
                <path
                  d={`M ${geometry.rimLeft + dimensions.width * 0.035} ${geometry.rimY + dimensions.height * 0.035} L ${geometry.rimRight - dimensions.width * 0.035} ${geometry.rimY + dimensions.height * 0.16} M ${geometry.rimRight - dimensions.width * 0.035} ${geometry.rimY + dimensions.height * 0.035} L ${geometry.rimLeft + dimensions.width * 0.035} ${geometry.rimY + dimensions.height * 0.16} M ${geometry.rimLeft + dimensions.width * 0.014} ${geometry.rimY + dimensions.height * 0.035} L ${geometry.rimLeft + dimensions.width * 0.065} ${geometry.rimY + dimensions.height * 0.18} M ${geometry.rimRight - dimensions.width * 0.014} ${geometry.rimY + dimensions.height * 0.035} L ${geometry.rimRight - dimensions.width * 0.065} ${geometry.rimY + dimensions.height * 0.18}`}
                />
              </g>
              <line
                x1={geometry.boardX}
                y1={geometry.boardBottom}
                x2={geometry.boardX}
                y2={geometry.floorY}
                className="basketball-hoop-post"
              />
              <line
                x1={geometry.boardX - dimensions.width * 0.07}
                y1={geometry.floorY}
                x2={geometry.boardX + dimensions.width * 0.04}
                y2={geometry.floorY}
                className="basketball-hoop-base"
              />
            </g>

            <g
              ref={ballRef}
              className={`basketball-ball ${isDragging ? "is-dragging" : ""}`}
              role="button"
              tabIndex={0}
              aria-label="Basketball. Drag backwards and release to shoot, or press Enter to shoot."
              onPointerDown={handlePointerDown}
              onKeyDown={handleBallKeyDown}
              transform={`translate(${gameRef.current.x} ${gameRef.current.y})`}
            >
              <circle r={geometry.radius} fill="url(#basketball-fill)" />
              <g clipPath="url(#basketball-shape)" className="basketball-seams">
                <path
                  d={`M ${-geometry.radius} 0 C ${-geometry.radius * 0.2} ${-geometry.radius * 0.8} ${geometry.radius * 0.2} ${geometry.radius * 0.8} ${geometry.radius} 0`}
                />
                <path
                  d={`M 0 ${-geometry.radius} C ${-geometry.radius * 0.8} ${-geometry.radius * 0.2} ${geometry.radius * 0.8} ${geometry.radius * 0.2} 0 ${geometry.radius}`}
                />
                <path
                  d={`M ${-geometry.radius * 0.9} ${-geometry.radius * 0.45} Q 0 ${-geometry.radius * 0.05} ${geometry.radius * 0.9} ${-geometry.radius * 0.45}`}
                />
                <path
                  d={`M ${-geometry.radius * 0.9} ${geometry.radius * 0.45} Q 0 ${geometry.radius * 0.05} ${geometry.radius * 0.9} ${geometry.radius * 0.45}`}
                />
              </g>
              <circle
                r={geometry.radius}
                fill="none"
                className="basketball-outline"
              />
            </g>
          </svg>

          {scoreEffect > 0 && (
            <span
              key={scoreEffect}
              className="basketball-score-pop"
              style={{
                left: `${(geometry.rimCenter / dimensions.width) * 100}%`,
                top: `${(geometry.rimY / dimensions.height) * 100}%`,
              }}
              aria-hidden="true"
            >
              +1
            </span>
          )}
        </div>

        <div className="basketball-actions">
          <Link to="/" className="basketball-home-button">
            <Home size={17} aria-hidden="true" />
            Back to Home
          </Link>
          <button
            type="button"
            className="basketball-restart-button"
            onClick={resetGame}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Restart Game
          </button>
        </div>
      </div>

      <style>{`
        .basketball-404 {
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(28px, 5vh, 56px) 24px;
          overflow: hidden;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          font-family: Arial, Helvetica, sans-serif;
        }

        .basketball-game {
          width: 100%;
          max-width: 1180px;
          margin: auto;
          transform: translateY(32px);
        }

        .basketball-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          margin: 0 auto 18px;
          animation: basketball-enter 700ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .basketball-heading h1 {
          margin: 0;
          color: #fff;
          font-size: clamp(23px, 4vw, 42px);
          font-weight: 800;
          letter-spacing: 0.025em;
          line-height: 1.1;
          text-transform: uppercase;
        }

        .basketball-score {
          min-width: 105px;
          padding: 10px 18px 12px;
          border: 1px solid rgba(167, 130, 255, 0.25);
          border-radius: 14px;
          background: linear-gradient(145deg, rgba(33, 21, 54, 0.88), rgba(11, 8, 17, 0.92));
          box-shadow: 0 8px 32px rgba(108, 57, 214, 0.13);
          text-align: center;
        }

        .basketball-score-label {
          display: block;
          color: #a98aff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
        }

        .basketball-score-value {
          display: block;
          margin-top: 2px;
          color: #fff;
          font-size: clamp(27px, 4vw, 40px);
          font-weight: 800;
          line-height: 1;
          animation: basketball-score-count 300ms ease-out both;
        }

        .basketball-stage {
          position: relative;
          width: 100%;
          height: clamp(320px, 40vw, 460px);
          overflow: hidden;
          border: 1px solid rgba(146, 98, 255, 0.1);
          border-radius: 20px;
          background:
            radial-gradient(ellipse at 79% 49%, rgba(114, 59, 208, 0.15), transparent 31%),
            linear-gradient(115deg, rgba(11, 9, 17, 0.86), rgba(5, 5, 9, 0.96) 58%, rgba(11, 7, 18, 0.9));
          box-shadow: inset 0 0 70px rgba(91, 46, 171, 0.07);
          animation: basketball-enter 800ms 100ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .basketball-court {
          display: block;
          width: 100%;
          height: 100%;
          overflow: hidden;
          touch-action: none;
          user-select: none;
        }

        .basketball-court-line {
          stroke: rgba(163, 126, 255, 0.22);
          stroke-width: 1.5;
        }

        .basketball-404-number {
          fill: #f7f3ff;
          font-family: Arial, Helvetica, sans-serif;
          font-weight: 900;
          letter-spacing: -0.07em;
          paint-order: stroke;
          stroke: rgba(142, 91, 255, 0.32);
          stroke-width: 1px;
          filter: drop-shadow(0 0 24px rgba(143, 92, 255, 0.14));
        }

        .basketball-instruction {
          fill: #a59bad;
          font-family: Arial, Helvetica, sans-serif;
          letter-spacing: 0.03em;
        }

        .basketball-aim-line {
          fill: none;
          stroke: rgba(190, 155, 255, 0.72);
          stroke-dasharray: 4 8;
          stroke-linecap: round;
          stroke-width: 2;
          pointer-events: none;
        }

        .basketball-aim-point {
          fill: #d3baff;
          filter: drop-shadow(0 0 8px rgba(180, 134, 255, 0.9));
          pointer-events: none;
        }

        .basketball-backboard {
          stroke: #c8b7ef;
          stroke-linecap: round;
          stroke-width: 6;
          filter: drop-shadow(0 0 12px rgba(139, 92, 246, 0.28));
        }

        .basketball-board-mark {
          stroke: rgba(178, 153, 222, 0.65);
          stroke-width: 2;
        }

        .basketball-rim {
          fill: none;
          stroke: #ff8b38;
          stroke-linecap: round;
          stroke-width: 8;
          filter: drop-shadow(0 0 10px rgba(255, 120, 45, 0.24));
        }

        .basketball-net {
          fill: none;
          stroke: rgba(226, 216, 248, 0.75);
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-width: 2;
          transform-box: fill-box;
          transform-origin: top center;
        }

        .basketball-net-hit {
          animation: basketball-net-swish 520ms ease-out;
        }

        .basketball-hoop-post,
        .basketball-hoop-base {
          stroke: rgba(152, 126, 205, 0.68);
          stroke-linecap: round;
          stroke-width: 6;
        }

        .basketball-ball {
          cursor: grab;
          outline: none;
          filter: drop-shadow(0 7px 11px rgba(0, 0, 0, 0.45)) drop-shadow(0 0 10px rgba(255, 129, 50, 0.2));
          touch-action: none;
        }

        .basketball-ball.is-dragging {
          cursor: grabbing;
        }

        .basketball-ball:focus-visible {
          filter: drop-shadow(0 0 9px rgba(174, 133, 255, 0.95));
        }

        .basketball-seams {
          fill: none;
          stroke: #783414;
          stroke-linecap: round;
          stroke-width: 2;
        }

        .basketball-outline {
          stroke: rgba(116, 48, 16, 0.7);
          stroke-width: 1.4;
        }

        .basketball-score-pop {
          position: absolute;
          z-index: 1;
          color: #d5b9ff;
          font-size: clamp(24px, 4vw, 38px);
          font-weight: 900;
          line-height: 1;
          pointer-events: none;
          text-shadow: 0 0 20px rgba(153, 92, 255, 0.8);
          animation: basketball-score-pop 850ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .basketball-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-top: 22px;
          animation: basketball-enter 800ms 180ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .basketball-home-button,
        .basketball-restart-button {
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 22px;
          border: 1px solid transparent;
          border-radius: 999px;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
          transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease, background 180ms ease;
        }

        .basketball-home-button {
          background: linear-gradient(110deg, #762ee8, #9b54ff 58%, #6f35d8);
          box-shadow: 0 8px 24px rgba(116, 54, 225, 0.26);
        }

        .basketball-restart-button {
          border-color: rgba(169, 138, 255, 0.38);
          background: rgba(20, 15, 30, 0.8);
        }

        .basketball-home-button:hover,
        .basketball-restart-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(137, 79, 255, 0.3);
        }

        .basketball-restart-button:hover {
          border-color: #ae8bff;
          background: rgba(45, 29, 68, 0.9);
        }

        .basketball-home-button:focus-visible,
        .basketball-restart-button:focus-visible,
        .basketball-ball:focus-visible {
          outline: 2px solid #d5b9ff;
          outline-offset: 4px;
        }

        @keyframes basketball-enter {
          from {
            opacity: 0;
            translate: 0 16px;
          }
          to {
            opacity: 1;
            translate: 0 0;
          }
        }

        @keyframes basketball-score-count {
          from {
            opacity: 0;
            transform: translateY(5px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes basketball-score-pop {
          0% {
            opacity: 0;
            transform: translate(-50%, 8px) scale(0.7);
          }
          28% {
            opacity: 1;
            transform: translate(-50%, -10px) scale(1.08);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -38px) scale(1);
          }
        }

        @keyframes basketball-net-swish {
          0%, 100% {
            transform: skewX(0) scaleX(1);
          }
          35% {
            transform: skewX(-7deg) scaleX(0.9);
          }
          70% {
            transform: skewX(5deg) scaleX(1.04);
          }
        }

        @media (max-width: 620px) {
          .basketball-404 {
            padding: 34px 16px;
          }

          .basketball-game {
            transform: none;
          }

          .basketball-header {
            align-items: center;
            gap: 10px;
            margin-bottom: 14px;
          }

          .basketball-eyebrow {
            font-size: clamp(20px, 6vw, 29px);
          }

          .basketball-heading h1 {
            max-width: 230px;
            font-size: clamp(20px, 6vw, 29px);
            letter-spacing: 0.11em;
          }

          .basketball-score {
            min-width: 76px;
            padding: 8px 11px 9px;
            border-radius: 12px;
          }

          .basketball-score-label {
            font-size: 9px;
          }

          .basketball-score-value {
            font-size: 29px;
          }

          .basketball-stage {
            height: clamp(340px, 104vw, 410px);
            border-radius: 16px;
          }

          .basketball-backboard {
            stroke-width: 5;
          }

          .basketball-rim {
            stroke-width: 6;
          }

          .basketball-hoop-post,
          .basketball-hoop-base {
            stroke-width: 5;
          }

          .basketball-actions {
            gap: 10px;
            margin-top: 17px;
          }

          .basketball-home-button,
          .basketball-restart-button {
            min-height: 45px;
            gap: 7px;
            padding: 0 14px;
            font-size: 12px;
          }
        }

        @media (max-width: 370px) {
          .basketball-actions {
            flex-direction: column;
          }

          .basketball-home-button,
          .basketball-restart-button {
            width: min(100%, 240px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .basketball-header,
          .basketball-stage,
          .basketball-actions,
          .basketball-score-value,
          .basketball-score-pop,
          .basketball-net-hit {
            animation: none !important;
          }

          .basketball-home-button,
          .basketball-restart-button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

function ErrorPage({ status = 404 }) {
  if (status === 500) {
    return <ServerErrorPage />;
  }

  return <BasketballNotFoundPage />;
}

export default ErrorPage;

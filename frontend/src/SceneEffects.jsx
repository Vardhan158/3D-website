import { useEffect, useState } from "react";
import { sceneMotion } from "./sceneMotion";

export function cameraStyle(checkpoint) {
  if (!checkpoint) return {};
  const { id, durationSeconds = 5 } = checkpoint;
  const motion = sceneMotion[id] || { panX: 0, panY: 0, zoom: .06 };
  const { panX = 0, panY = 0, zoom = .06 } = motion;
  // At 6% zoom, offsetting the origin by 25 points pans the camera 1.5%.
  return {
    "--camera-origin": `${50 + panX / zoom}% ${50 + panY / zoom}%`,
    "--camera-scale": 1 + zoom,
    "--camera-time": `${durationSeconds}s`,
  };
}

function bounds({ x = 0, y = 0, w = 100, h = 100 } = {}) {
  return { left: x + "%", top: y + "%", width: w + "%", height: h + "%" };
}

function Hotspot({ spot }) {
  if (!spot) return null;
  return (
    <div className={`spot spot--${spot.type}`} style={{ ...bounds(spot), clipPath: spot.clipPath }}>
      {spot.type === "steam" && (
        <svg width="100%" height="100%" viewBox="0 0 76 113">
          <path d="M22 134 C50 111 5 90 27 66 S42 36 30 17" />
          <path d="M49 134 C28 109 71 96 50 71 S39 42 55 20" />
        </svg>
      )}
      {spot.type === "lineRun" && (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={spot.path} pathLength="100" />
        </svg>
      )}
      {spot.type === "sway" && (
        <svg viewBox="0 0 200 100" preserveAspectRatio="none">
          <path fill="#566421" d="M205 90Q84 -35 0 24Q32 18 58 30L49 21L69 33L99 46L85 30L109 48L156 71L143 52L167 76Z" />
          <path fill="#344514" d="M205 90Q91 3 0 24L44 32L64 29L53 34L87 44L112 44L94 48L133 65L156 64L142 69Z" />
          <path fill="none" stroke="#b3ab53" d="M205 90Q91 3 0 24" />
        </svg>
      )}
    </div>
  );
}

export function SceneEffects({ checkpoint }) {
  const motion = sceneMotion[checkpoint] || { spots: [], sunlight: { x: 50, y: 50, w: 20, h: 20 }, dust: 6 };
  const { spots = [], sunlight = { x: 50, y: 50, w: 20, h: 20 }, dust = 6 } = motion;
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return (
    <div className="scene-effects" aria-hidden="true" data-hidden={hidden}>
      {spots.map((spot, i) => <Hotspot key={i} spot={spot} />)}
      <div className="sunlight" style={bounds(sunlight)}>
        {Array.from({ length: Math.min(20, dust) }, (_, i) => (
          <i key={i} style={{
            left: (4 + i * 37 % 90) + "%",
            top: (30 + i * 23 % 70) + "%",
            animationDelay: -i * 1.37 + "s",
            animationDuration: (4 + i % 4) + "s",
          }} />
        ))}
      </div>
    </div>
  );
}

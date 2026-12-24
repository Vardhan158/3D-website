import { useEffect, useState } from "react";
import { sceneMotion } from "../content/sceneMotion";

export function cameraStyle(checkpoint) {
  if (!checkpoint) return {};
  const { id, durationSeconds = 5 } = checkpoint;
  const motion = sceneMotion[id] || { panX: 0, panY: 0, zoom: 0.06 };
  const { panX = 0, panY = 0, zoom = 0.06 } = motion;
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

const lightClasses =
  "overflow-hidden mix-blend-screen before:absolute before:inset-0";

const hotspotClasses = {
  steam:
    "overflow-hidden [mask-image:linear-gradient(transparent,black_45%,black_90%,transparent)]",
  glow:
    "mix-blend-screen bg-[radial-gradient(ellipse_closest-side,#ffbf69,transparent)] animate-[lobby-light_3.8s_ease-in-out_infinite_alternate]",
  shimmer: lightClasses +
    " [clip-path:polygon(0_6%,100%_0,100%_100%,0_98%)] before:bg-[linear-gradient(113deg,transparent_30%,#fff9de_49%,transparent_56%,#fff_59%,transparent_61%)] before:opacity-21 before:animate-[glass-pass_2.5s_ease-in-out_infinite]",
  sway:
    "origin-[right_90%] blur-[2px] opacity-84 animate-[palm_4s_ease-in-out_infinite_alternate]",
  screenPulse:
    "mix-blend-screen bg-[radial-gradient(ellipse,white,#e2f6ff)] animate-[screen-pulse_2.5s_ease-in-out_infinite]",
};

const steamClasses =
  "fill-none stroke-[#fffaf0] stroke-[6] blur-[3px] animate-[steam-rise_3s_ease-in-out_infinite] last:[animation-delay:-1.5s]";

function Hotspot({ spot }) {
  if (!spot) return null;
  return (
    <div
      className={`spot spot--${spot.type} absolute ${hotspotClasses[spot.type] ?? ""}`}
      style={{ ...bounds(spot), clipPath: spot.clipPath }}
    >
      {spot.type === "steam" && (
        <svg className="size-full" viewBox="0 0 76 113">
          <path className={steamClasses} d="M22 134 C50 111 5 90 27 66 S42 36 30 17" />
          <path className={steamClasses} d="M49 134 C28 109 71 96 50 71 S39 42 55 20" />
        </svg>
      )}
      {spot.type === "lineRun" && (
        <svg
          className="size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            className="fill-none stroke-white stroke-[0.24] [stroke-linecap:round] [stroke-dasharray:3_105] [filter:drop-shadow(0_0_3px_white)] animate-[desk-highlight_3.8s_ease-in-out_1s_both]"
            d={spot.path}
            pathLength="100"
          />
        </svg>
      )}
      {spot.type === "sway" && (
        <svg viewBox="0 0 200 100" preserveAspectRatio="none">
          <path
            className="fill-[#566421]"
            d="M205 90Q84 -35 0 24Q32 18 58 30L49 21L69 33L99 46L85 30L109 48L156 71L143 52L167 76Z"
          />
          <path
            className="fill-[#344514]"
            d="M205 90Q91 3 0 24L44 32L64 29L53 34L87 44L112 44L94 48L133 65L156 64L142 69Z"
          />
          <path className="fill-none stroke-[#b3ab53]" d="M205 90Q91 3 0 24" />
        </svg>
      )}
    </div>
  );
}

export function SceneEffects({ checkpoint }) {
  const motion = sceneMotion[checkpoint] || {
    spots: [],
    sunlight: { x: 50, y: 50, w: 20, h: 20 },
    dust: 6,
  };
  const {
    spots = [],
    sunlight = { x: 50, y: 50, w: 20, h: 20 },
    dust = 6,
  } = motion;
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return (
    <div className="scene-effects pointer-events-none absolute inset-0 hidden motion-safe:[.journey-page:not(.is-walking)_.is-current_&]:block" aria-hidden="true" data-hidden={hidden}>
      {spots.map((spot, i) => (
        <Hotspot key={i} spot={spot} />
      ))}
      <div
        className={`sunlight absolute ${lightClasses} before:bg-[linear-gradient(120deg,transparent,#ffedba,transparent)] before:opacity-8 before:animate-[glass-pass_7s_linear_-2s_infinite]`}
        style={bounds(sunlight)}
      >
        {Array.from({ length: Math.min(20, dust) }, (_, i) => (
          <i
            key={i}
            className="absolute size-[3px] animate-[mote_linear_infinite] rounded-full bg-[#fff8da] shadow-[0_0_5px_1px_#ffe59c]"
            style={{
              left: 4 + ((i * 37) % 90) + "%",
              top: 30 + ((i * 23) % 70) + "%",
              animationDelay: -i * 1.37 + "s",
              animationDuration: 4 + (i % 4) + "s",
            }}
          />
        ))}
      </div>
    </div>
  );
}

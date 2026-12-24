import { useRef } from "react";
import { geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import atlas from "world-atlas/land-110m.json";

const land = feature(atlas, atlas.objects.land);
const grid = geoGraticule10();
const india = [78, 22];
const destinations = [
  [139, 36],
  [134, -25],
  [10, 52],
  [28, -26],
  [-47, -15],
  [-98, 39],
];

function draw(canvas, yaw, pitch) {
  const ctx = canvas.getContext("2d");
  const projection = geoOrthographic()
    .translate([300, 300])
    .scale(299)
    .rotate([yaw, pitch])
    .clipAngle(90);
  const path = geoPath(projection, ctx);
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 600, 600);
  function paint(shape, stroke, fill, width = 1) {
    ctx.beginPath();
    path(shape);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  const ocean = ctx.createLinearGradient(0, 0, 0, 600);
  ocean.addColorStop(0, "#204d7e");
  ocean.addColorStop(0.55, "#4778aa");
  ocean.addColorStop(1, "#b7c5da");
  paint({ type: "Sphere" }, "#bce6ff", ocean, 2);
  paint(grid, "#cdedff35");
  paint(land, "#c3e6ff99", "#b1d8ff40");
  ctx.shadowColor = "#ffb653";
  ctx.shadowBlur = 12;
  for (const destination of destinations) {
    paint(
      { type: "LineString", coordinates: [india, destination] },
      "#ffdea4cc",
      null,
      1.6,
    );
    path.pointRadius(4);
    paint({ type: "Point", coordinates: destination }, "#ffd790", "#fff9de");
  }
  path.pointRadius(7);
  paint({ type: "Point", coordinates: india }, "#ffd790", "#fff9de");
  ctx.shadowBlur = 0;
}

export default function InteractiveGlobe({ interactive = true }) {
  const drag = useRef(null);
  const rotation = useRef(null);

  function rotate(canvas, dx, dy) {
    const [yaw, pitch] = rotation.current ?? [-30, -12];
    rotation.current = [
      (yaw + dx) % 360,
      Math.max(-90, Math.min(90, pitch + dy)),
    ];
    draw(canvas, ...rotation.current);
    canvas.dataset.rotated = "true";
  }

  function reset(canvas) {
    rotation.current = null;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    delete canvas.dataset.rotated;
  }

  return (
    <canvas
      className={`interactive-globe absolute top-[1%] left-[45.2%] z-2 h-[54%] w-[35%] rounded-full
        ${interactive ? "pointer-events-auto touch-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-white" : "pointer-events-none"}
        mask-intersect [mask-image:linear-gradient(black_61%,transparent_82%),radial-gradient(ellipse_13%_19%_at_74%_80%,transparent_82%,black_100%)]`}
      width="1200"
      height="1200"
      tabIndex={interactive ? 0 : undefined}
      aria-hidden={!interactive}
      aria-label={interactive ? "Rotate globe with arrow keys or drag. Press Home or double-click to reset." : undefined}
      title={interactive ? "Drag to rotate · Double-click to reset" : undefined}
      onPointerDown={(event) => {
        if (!interactive || !event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { x: event.clientX, y: event.clientY };
      }}
      onLostPointerCapture={() => {
        drag.current = null;
      }}
      onPointerMove={(event) => {
        if (
          !interactive ||
          !drag.current ||
          !event.currentTarget.hasPointerCapture(event.pointerId)
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const dx = event.clientX - drag.current.x;
        const dy = event.clientY - drag.current.y;
        if (!dx && !dy) return;
        drag.current = { x: event.clientX, y: event.clientY };
        rotate(
          event.currentTarget,
          (dx * 150) / bounds.width,
          (-dy * 150) / bounds.height,
        );
      }}
      onDoubleClick={(event) => interactive && reset(event.currentTarget)}
      onKeyDown={(event) => {
        if (!interactive) return;
        const step = {
          ArrowLeft: [-10, 0],
          ArrowRight: [10, 0],
          ArrowUp: [0, 10],
          ArrowDown: [0, -10],
        }[event.key];
        if (!step && event.key !== "Home") return;
        event.stopPropagation();
        event.preventDefault();
        if (step) rotate(event.currentTarget, ...step);
        else reset(event.currentTarget);
      }}
    />
  );
}

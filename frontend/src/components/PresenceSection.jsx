import { geoMercator, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, merge } from "topojson-client";
import atlas from "world-atlas/land-110m.json";
import indiaAtlas from "../content/india-states.json";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { globalPresence } from "../content/global";

const projection = geoNaturalEarth1().scale(145).translate([410, 222]);
const land = geoPath(projection)(feature(atlas, atlas.objects.land));
// Districts dissolved by state from https://github.com/udit-001/india-maps-data
const states = feature(indiaAtlas, indiaAtlas.objects.states);
const india = merge(indiaAtlas, indiaAtlas.objects.states.geometries);
const indiaPath = geoPath(projection)(india);
// Representative points for regions, not individual office locations.
const points = {
  Canada: [-106, 56], USA: [-99, 38], Venezuela: [-66, 7],
  "United Kingdom": [-3, 55], "European Union": [10, 50], Greece: [22, 39],
  Egypt: [30, 27], Nigeria: [8, 9], Kenya: [38, 0], "South Africa": [25, -30],
  Qatar: [51, 25], UAE: [55, 24], "Saudi Arabia": [44, 23],
  Japan: [138, 36], Philippines: [122, 13], Singapore: [104, 1], Australia: [134, -25],
};
const bengaluru = [77.59, 12.97];
const [x, y] = projection(bengaluru);
const indiaProjection = geoMercator().fitExtent([[12, 12], [348, 288]], india);
const countryPath = geoPath(indiaProjection)(india);
// Separate the nearby Delhi and Noida pins.
const cities = [
  { name: "Delhi", coords: [77.21, 28.61], offset: -7, labelLeft: true },
  { name: "Noida", coords: [77.39, 28.54], offset: 7 },
  { name: "Pune", coords: [73.86, 18.52], labelLeft: true },
  { name: "Hyderabad", coords: [78.49, 17.39] },
  { name: "Bengaluru", coords: bengaluru, labelLeft: true },
  { name: "Chennai", coords: [80.27, 13.08] },
].map(city => ({ ...city, point: indiaProjection(city.coords) }));

const geography = { projection: indiaProjection, states, country: india };
const divisionPath = geoPath(indiaProjection)(states);

function IndiaMap() {
  const canvas = useRef(null);
  const labels = useRef(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let closed = false;
    let dispose;
    import("./renderIndia").then(({ renderIndia }) => {
      if (closed) return;
      dispose = renderIndia(canvas.current, labels.current, geography, cities);
      setRendered(true);
    }).catch(() => setRendered(false));
    return () => {
      closed = true;
      dispose?.();
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none motion-safe:animate-[india-open_400ms_ease-out_both]">
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
      <svg
        role="img"
        aria-label={`India map with state and union territory boundaries showing ${cities.map(city => city.name).join(", ")}`}
        viewBox="0 0 360 300"
        className="absolute inset-0 size-full"
      >
        {!rendered && <path d={countryPath} fill="#668956" stroke="#ffebad" strokeWidth="1.5" strokeLinejoin="round" />}
        {!rendered && <path d={divisionPath} fill="none" stroke="white" strokeWidth="0.8" />}
        <g ref={labels}>
          {cities.map(({ name, point, offset = 0, labelLeft }) => (
            <g key={name} transform={`translate(${point.join(" ")})`}>
              <MapPin x={offset - 8} y={-16} size={16} fill="#acdf67" stroke="#092957" className="motion-safe:animate-pulse" />
              <text
                x={offset + (labelLeft ? -10 : 10)}
                y="-5"
                textAnchor={labelLeft ? "end" : "start"}
                fontSize="13"
                fill="white"
                stroke="#092957"
                strokeWidth="3"
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {name}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

function PresenceGlobe({ regions, openIndia, closeIndia, indiaOpen }) {
  const canvas = useRef(null);
  const drag = useRef(null);
  const earth = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stopped = false;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      import("./renderEarth").then(({ renderEarth }) => {
        if (stopped) return;
        const locations = [bengaluru, ...regions.map(name => points[name]).filter(Boolean)];
        earth.current = renderEarth(canvas.current, locations, india, () => setReady(true));
      }).catch(() => setReady(false));
    });
    observer.observe(canvas.current);
    return () => {
      stopped = true;
      observer.disconnect();
      earth.current?.dispose();
    };
  }, [regions]);

  return (
    <div
      className="relative mx-auto mb-8 aspect-square w-full max-w-[480px]"
      onPointerLeave={event => {
        if (indiaOpen && event.pointerType === "mouse") closeIndia();
      }}
    >
      <div
        aria-hidden={indiaOpen}
        className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-500 ${
          indiaOpen ? "pointer-events-none opacity-15" : "opacity-100"
        }`}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label="Globe highlighting India, Bengaluru and global regions"
          className="absolute inset-0 size-full touch-auto cursor-grab rounded-full drop-shadow-[0_0_22px_#449bff55] active:cursor-grabbing"
          onPointerDown={event => {
            if (!ready || event.pointerType !== "mouse" || !event.isPrimary || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = { x: event.clientX, y: event.clientY, moved: false };
          }}
          onPointerMove={event => {
            if (!ready || event.pointerType !== "mouse") return;
            if (!drag.current) {
              if (!event.buttons && earth.current.hitsIndia(event.clientX, event.clientY)) openIndia();
              return;
            }
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
            const dx = event.clientX - drag.current.x;
            const dy = event.clientY - drag.current.y;
            if (!drag.current.moved && Math.hypot(dx, dy) < 5) return;
            drag.current = { x: event.clientX, y: event.clientY, moved: true };
            const scale = Math.PI / event.currentTarget.clientWidth;
            earth.current.rotate(dx * scale, dy * scale);
          }}
          onPointerUp={event => {
            if (event.pointerType !== "mouse" || !drag.current) return;
            const { x, y, moved } = drag.current;
            drag.current = null;
            if (!moved && Math.hypot(event.clientX - x, event.clientY - y) < 5 &&
                earth.current.hitsIndia(event.clientX, event.clientY)) {
              openIndia();
            }
          }}
          onLostPointerCapture={() => { drag.current = null; }}
        />
        {!ready && (
              <svg viewBox="0 0 820 390" aria-hidden="true" className="absolute inset-0 size-full">
                <path d={land} fill="#285486" stroke="#4676a8" strokeWidth="1" />
                <path d={indiaPath} fill="#ffad32" stroke="#ffebad" strokeWidth="2"
                  className="cursor-pointer motion-safe:animate-pulse"
                  onPointerEnter={event => {
                    if (event.pointerType === "mouse" && !event.buttons) openIndia();
                  }}
                  onClick={openIndia} />
                {regions.map((region) => {
                  if (!points[region]) return null;
                  const [cx, cy] = projection(points[region]);
                  return <MapPin key={region} x={cx - 14} y={cy - 28} size={28} fill="white" stroke="#092957" className="pointer-events-none motion-safe:animate-pulse" />;
                })}
                <circle cx={x} cy={y} r="17" fill="#acdf67" opacity="0.25" pointerEvents="none" />
                <MapPin x={x - 10} y={y - 20} size={20} fill="#acdf67" stroke="#092957" className="pointer-events-none motion-safe:animate-pulse" />
              </svg>

        )}
      </div>
      {indiaOpen && <IndiaMap />}
      {ready && !indiaOpen && <p className="absolute top-full hidden w-full text-center text-sm text-blue-100 [@media(hover:hover)_and_(pointer:fine)]:block pointer-events-none">Drag to rotate or hover over India to explore</p>}
    </div>
  );
}

export function PresenceSection() {
  const { origin, regions, address } = globalPresence;
  const [indiaOpen, setIndiaOpen] = useState(false);
  function openIndia() {
    setIndiaOpen(true);
  }
  return (
    <section id="our-presence" aria-labelledby="presence-title" className="relative bg-[#092957] px-[4vw] py-14 text-white md:py-20">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="presence-title" className="text-center text-[clamp(28px,3.6vw,48px)] leading-tight tracking-wide">
          OUR GLOBAL / LOCAL PRESENCE
        </h2>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <PresenceGlobe
              regions={regions}
              openIndia={openIndia}
              closeIndia={() => setIndiaOpen(false)}
              indiaOpen={indiaOpen}
            />
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              <button type="button" onClick={() => setIndiaOpen(!indiaOpen)} className="flex cursor-pointer items-center gap-2 underline underline-offset-4 hover:text-[#ffad32]">
                {indiaOpen ? <><ArrowLeft size={17} />Back to globe</> : <><span className="size-3 rounded-sm bg-[#ffad32]" />India</>}
              </button>
              <span className="flex items-center gap-2"><MapPin size={20} fill="#acdf67" stroke="#092957" />{origin}</span>
              <span className="flex items-center gap-2"><MapPin size={20} fill="white" stroke="#092957" />{regions.length} regions</span>
            </div>
          </div>
          <div>
            <h3 className="text-xl">Global reach</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-blue-100 sm:grid-cols-3">
              {regions.map((region) => (
                <li key={region}>{region}</li>
              ))}
            </ul>
            {indiaOpen && (
              <div className="mt-6 space-y-1.5">
                <p className="text-sm text-white">India has 28 states and 8 union territories.</p>
                <p className="text-xs leading-relaxed text-blue-100">
                  <a className="underline underline-offset-2" href="https://github.com/udit-001/india-maps-data" target="_blank" rel="noreferrer">Map boundaries</a>
                  {" · "}
                  <a className="underline underline-offset-2" href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer">Terrain data by Mapzen, USGS and NOAA</a>
                </p>
              </div>
            )}
            <div className="mt-7 border-t border-white/20 pt-6">
              <h3 className="flex items-center gap-2 text-xl">
                <MapPin aria-hidden="true" className="text-[#acdf67]" />{origin}
              </h3>
              <address className="mt-3 text-sm leading-relaxed text-blue-100 not-italic">{address}</address>
              <a href={globalPresence.mapUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-[#acdf67] underline-offset-4 hover:underline">
                View on Google Maps <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

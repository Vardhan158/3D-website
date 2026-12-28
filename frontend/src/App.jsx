import { PresenceSection } from "./components/PresenceSection";
import { SiteFooter } from "./components/SiteFooter";
import { globalPresence } from "./content/global";
import InteractiveGlobe from "./components/InteractiveGlobe";
import CompanyGroup from "./components/CompanyGroup";
import { playWalkthrough } from "./components/walkthrough";
import { SceneEffects, cameraStyle } from "./components/SceneEffects";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { checkpoints } from "./content/checkpoints";
import { checkpointDetails } from "./content/details";
import { checkpointTransitions } from "./content/transitions";
import { talentRecords } from "./content/talent";
import { TechLogo, techNames } from "./components/TechLogos";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { HireTrainDeploySection } from "./components/HireTrainDeploySection";
import { BelowHeroSection } from "./components/BelowHeroSection";
import { DeploymentStoriesSection } from "./components/DeploymentStoriesSection";
import { FeaturedDeploymentsSection } from "./components/FeaturedDeploymentsSection";
import { DeploymentPartnersSection } from "./components/DeploymentPartnersSection";
import { AUTOPLAY_SECONDS } from "./config";
import "./App.css";

const HERO_IMAGE = "/images/graduate-journey-hero-corporate.webp";


const timelineSteps = [
  // Scene crops use a shared 300 × 169 coordinate system.
  { label: "Journey Begins", image: HERO_IMAGE, crop: "148 57 68 68" },
  { label: "Interview · Hire · Train · Deploy", image: "/images/hire-train-deploy-interview-corporate.webp", crop: "112 17 150 150" },
  { label: "About KGS", image: "/images/logo-kgs-transparent.png", crop: "25 -65 250 250", imageHeight: 120 },
  { label: "Python Full Stack", image: "/images/python-logo-notext.png" },
  { label: "Java Full Stack", image: "/images/java-original.svg" },
  { label: "AI & ML", image: "/images/aiml-logo.jpg" },
  { label: "Data Engineering", image: "/images/data-engineering-logo.webp" },
  { label: "15 Days to Deploy", image: "/images/deployment-readiness-corporate.webp", crop: "224 10 74 74" },
  { label: "TechTalk & Life at KGS", image: "/images/techtalk-friday-corporate.webp", crop: "230 24 55 55" },
  { label: "Hall of Fame", image: "/images/hall-graduate.png" },
  { label: "Talent Achievements", image: "/images/deployment-confirmation-corporate.webp", crop: "118 2 82 82" },
  { label: "Global Presence", image: "/images/global-presence-corporate.webp", crop: "134 0 108 108" },
];
const shortTimelineLabels = [
  "Start",
  "HTD",
  "About",
  "Python",
  "Java",
  "AI & ML",
  "Data",
  "15 Days",
  "TechTalk",
  "Hall of Fame",
  "Talent",
  "Global",
];

function DetailItems({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={`${item.text}-${index}`}>
          {item.text}
          {item.children?.length > 0 && <DetailItems items={item.children} />}
        </li>
      ))}
    </ul>
  );
}

function HallIdCard({ portrait, width, height }) {
  const src = portrait == null
    ? "/images/hall-graduate.png"
    : `/images/hall-of-fame/${String(portrait).padStart(2, "0")}.jpg`;
  return (
    <svg x={-width / 2} y={height * 0.61} width={width} height={height * 0.39}
      viewBox="0 0 100 78" preserveAspectRatio="none">
      <path d="M23 0L50 39L77 0" fill="none" stroke="#0953aa" strokeWidth="6" />
      <path d="M46 34h8v10h-8z" fill="#b6c7d8" />
      <path d="M25 41h50v33H25z" fill="white" stroke="#15315a" strokeWidth="1.5" />
      <path d="M25 41h50v6H25z" fill="#0754a6" />
      <image href={src} x="28" y="49" width="16" height="21" preserveAspectRatio="xMidYMin slice" />
      <image href="/images/LOGO.webp" x="47" y="48" width="25" height="18" />
      <path d="M48 69h23" stroke="#66b639" strokeWidth="3" />
    </svg>
  );
}

function TrainingIdCard({ transform }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1672 941" aria-hidden="true">
      <g transform={transform}>
        <image
          href="/images/LOGO.webp"
          x="-16"
          y="-8"
          width="15"
          height="16"
          style={{ mixBlendMode: "multiply" }}
        />
        <svg
          x="0"
          y="-9"
          width="16"
          height="18"
          viewBox="802 157 314 296"
          preserveAspectRatio="xMidYMid slice"
          overflow="hidden"
        >
          <image
            href="/images/python-full-stack-corporate.webp"
            width="1672"
            height="941"
          />
        </svg>
      </g>
    </svg>
  );
}

function TypedLabel({ children, transform, fontSize }) {
  return (
    <text transform={transform} fontSize={fontSize}>
      {Array.from(children, (letter, index) => (
        <tspan key={index} style={{ "--letter-delay": `${index * 85}ms` }}>
          {letter}
        </tspan>
      ))}
    </text>
  );
}

function ServiceFlow() {
  return (
    <svg className="service-flow hidden absolute inset-0 size-full" viewBox="0 0 1672 941" aria-hidden="true">
      <ellipse
        cx="1484"
        cy="335"
        rx="35"
        ry="15"
        transform="rotate(-7 1484 335)"
      />
      <g style={{ "--signal": ".85s" }}>
        <path pathLength="1" d="M1481 357L1475 409" />
        <path
          pathLength="1"
          d="M1478 381L1401 386Q1397 386 1396 390L1394 411"
        />
        <path
          pathLength="1"
          d="M1478 381L1566 376Q1571 376 1570 381L1567 405"
        />
      </g>
      <g style={{ "--signal": "1.55s" }}>
        <ellipse cx="1472" cy="436" rx="24" ry="17" />
        <ellipse cx="1391" cy="437" rx="21" ry="16" />
        <ellipse cx="1565" cy="435" rx="27" ry="18" />
      </g>
      <g style={{ "--signal": "2s" }}>
        <path pathLength="1" d="M1440 436H1420" />
        <path pathLength="1" d="M1504 435H1527" />
      </g>
      <g style={{ "--signal": "2.65s" }}>
        <path pathLength="1" d="M1469 458L1464 513" />
        <path
          pathLength="1"
          d="M1467 484L1398 482Q1394 482 1394 486L1390 510"
        />
        <path
          pathLength="1"
          d="M1467 484L1549 486Q1553 486 1552 491L1549 517"
        />
      </g>
      <g style={{ "--signal": "3.4s" }}>
        <ellipse cx="1387" cy="533" rx="21" ry="14" />
        <ellipse cx="1461" cy="538" rx="25" ry="15" />
        <ellipse cx="1547" cy="544" rx="28" ry="16" />
      </g>
      <g className="java-labels text-[15px] [text-anchor:middle] [dominant-baseline:central] fill-[#09234a]">
        <TypedLabel transform="translate(1484 335) rotate(-8)" fontSize="21">
          Java
        </TypedLabel>
        <g style={{ "--signal": "1.55s" }}>
          <TypedLabel transform="translate(1391 437) rotate(-3)">
            REST
          </TypedLabel>
          <TypedLabel transform="translate(1472 436) rotate(-2)">
            Spring
          </TypedLabel>
          <TypedLabel transform="translate(1565 435) rotate(-1)">
            MVC
          </TypedLabel>
        </g>
        <g style={{ "--signal": "3.4s" }}>
          <TypedLabel transform="translate(1387 533) rotate(4)">JPA</TypedLabel>
          <TypedLabel transform="translate(1461 538) rotate(4)">
            JDBC
          </TypedLabel>
          <TypedLabel transform="translate(1547 544) rotate(4)">
            MySQL
          </TypedLabel>
        </g>
      </g>
    </svg>
  );
}

// Node centres on the 1672 × 941 glass display photograph.
const networkLayers = [
  [
    [1094, 260],
    [1096, 303],
    [1097, 345],
  ],
  [
    [1153, 223],
    [1157, 281],
    [1158, 339],
  ],
  [
    [1239, 189],
    [1241, 261],
    [1242, 333],
  ],
  [
    [1351, 243],
    [1352, 303],
  ],
];

function NeuralFlow() {
  return (
    <svg className="neural-flow hidden absolute inset-0 size-full" viewBox="0 0 1672 941" aria-hidden="true">
      <g className="ai-labels text-[15px] [&_text]:[filter:drop-shadow(0_1px_2px_#0a233c)] fill-white" textAnchor="middle" dominantBaseline="central">
        <text
          transform="translate(1215 150) rotate(-9) skewX(-9)"
          fontSize="20"
        >
          Neural Network
        </text>
        <g transform="translate(1199 359) rotate(-3) skewX(-3)" fontSize="14">
          <text x="-102">Input</text>
          <text>Hidden layers</text>
          <text x="153">Output</text>
        </g>
        <text
          transform="translate(1490 379) rotate(-6) skewX(-10)"
          fontSize="18"
        >
          Model Accuracy
        </text>
        <text transform="translate(1482 495) rotate(1) skewX(-3)">
          Training epochs
        </text>
        <g transform="translate(1394 590) rotate(3) skewX(-14)">
          <rect
            x="-39"
            y="-13.5"
            width="78"
            height="27"
            rx="5"
            fill="#345e88"
          />
          <text fontSize="13">Predict?</text>
        </g>
        <g transform="translate(1374 624) rotate(4) skewX(-14)">
          <rect
            x="-32"
            y="-13.5"
            width="64"
            height="27"
            rx="5"
            fill="#346749"
          />
          <text fontSize="13">Class A</text>
        </g>
      </g>
      {networkLayers.map((nodes, layer) => (
        <g key={layer} style={{ "--signal": `${0.45 + layer * 0.65}s` }}>
          {nodes.map(([x, y], index) => (
            <g key={x}>
              {networkLayers[layer + 1]?.map(
                ([endX, endY], target) =>
                  Math.abs(target - index) <= 1 && (
                    <path
                      key={endX}
                      d={`M${x} ${y}L${endX} ${endY}`}
                      pathLength="1"
                    />
                  ),
              )}
              <circle cx={x} cy={y} r={layer === 0 ? 8 : 11} />
            </g>
          ))}
        </g>
      ))}
      <path
        className="learning-curve"
        pathLength="1"
        d="M1346 507 L1382 481 1411 462 1442 444 1482 421 1525 404 1573 392 1623 383"
      />
      <circle cx="1623" cy="383" r="8" style={{ "--signal": "3.85s" }} />
      {[1382, 1393, 1404].map((x, i) => (
        <circle
          key={x}
          className="reply-dot"
          cx={x}
          cy={658 + i}
          r="4"
          style={{ "--signal": `${3.25 + i * 0.16}s` }}
        />
      ))}
    </svg>
  );
}

// The three inputs converge on the processor, then feed the report panel.
const pipelineStages = [
  [
    0.45,
    [
      "M1118 264H1127Q1140 264 1140 279V318Q1140 330 1153 330",
      "M1118 400H1127Q1140 400 1140 386V343Q1140 331 1153 331",
    ],
  ],
  [0.78, ["M1118 332L1154 331"]],
  [1.35, ["M1206 329L1218 328"]],
  [1.8, ["M1270 326L1283 325"]],
  [2.25, ["M1338 322L1352 321"]],
  [2.7, ["M1411 317L1436 315"]],
  [3, ["M1429 315V241Q1429 230 1437 226", "M1429 318V386Q1429 396 1437 400"]],
];

function PipelineFlow() {
  return (
    <svg className="pipeline-flow hidden absolute inset-0 size-full" viewBox="0 0 1672 941" aria-hidden="true">
      <g
        className="pipeline-labels text-[16px] [&_text[fill=white]]:[filter:drop-shadow(0_1px_2px_#102b50)] fill-[#112f56]"
        textAnchor="middle"
        dominantBaseline="central"
      >
        <text
          transform="translate(1276 210) rotate(-7) skewX(-7)"
          fontSize="24"
        >
          Data Pipeline
        </text>
        <text transform="translate(1089 207) rotate(-7) skewX(-7)" fill="white">
          Sources
        </text>
        <g transform="translate(1181 281) rotate(-4) skewX(-4)" fontSize="13">
          <text>Ingest</text>
          <text x="63">Transform</text>
          <text x="130">Store</text>
          <text x="200">Analyze</text>
        </g>
        <text transform="translate(1530 478) rotate(1) skewX(1)" fill="white">
          Analytics Dashboard
        </text>
      </g>
      {pipelineStages.map(([time, paths]) => (
        <g key={time} style={{ "--signal": `${time}s` }}>
          {paths.map((d) => (
            <path key={d} d={d} pathLength="1" />
          ))}
        </g>
      ))}
      {[
        [1089, 266, 0.2],
        [1090, 331, 0.45],
        [1090, 399, 0.2],
        [1181, 330, 1],
        [1244, 327, 1.5],
        [1311, 323, 1.95],
        [1381, 319, 2.4],
      ].map(([x, y, time]) => (
        <circle
          key={y}
          cx={x}
          cy={y}
          r="23"
          style={{ "--signal": `${time}s` }}
        />
      ))}
      <path
        className="learning-curve"
        pathLength="1"
        d="M1456 253 C1480 200 1486 256 1507 218 S1544 235 1565 194 Q1582 163 1600 171"
      />
      {[16, 27, 43, 58].map((height, i) => (
        <rect
          key={height}
          x={1456 + i * 19.3}
          y={338 - height}
          width="13"
          height={height}
          style={{ "--signal": `${3.55 + i * 0.18}s` }}
        />
      ))}
    </svg>
  );
}

// Follow the six arcs already drawn on the 1672 × 941 globe.
const globeRoutes = [
  [1276, 171, "M1198 232 Q1238 171"],
  [1307, 331, "M1206 247 Q1288 260"],
  [1068, 116, "M1175 222 Q1156 125"],
  [1069, 303, "M1170 243 Q1114 254"],
  [886, 301, "M1169 241 C1070 216 948 250"],
  [837, 167, "M1171 235 C1072 173 927 137"],
];

function GlobeRoutes() {
  return (
    <svg
      className="globe-routes pointer-events-none motion-reduce:hidden absolute inset-0 w-full fill-none stroke-[#fff6cc] [filter:drop-shadow(0_0_4px_#ffb84e)]"
      viewBox="0 0 1672 941"
      aria-hidden="true"
    >
      <circle
        cx="1185" cy="239" r="14"
        className="origin-center [transform-box:fill-box] stroke-[2] animate-[globe-arrival_1.56s_ease-out_4_both]"
      />
      {globeRoutes.map(([x, y, arc], i) => (
        <g key={x} style={{ "--departure": `${0.55 + i * 0.78}s` }}>
          <path
            className="stroke-[5] [stroke-linecap:round] [stroke-dasharray:0.09_2] [animation:globe-flight_1.25s_ease-in-out_var(--departure)_both]"
            d={`${arc} ${x} ${y}`}
            pathLength="1"
          />
          <circle
            className="stroke-[2] [transform-box:fill-box] [transform-origin:center] [animation:globe-arrival_1s_ease-out_calc(var(--departure)+1s)_both]"
            cx={x}
            cy={y}
            r="10"
          />
          <circle
            cx={x} cy={y} r="5"
            className="fill-white stroke-none animate-[globe-light_600ms_ease-out_calc(var(--departure)+1s)_both]"
          />
        </g>
      ))}
    </svg>
  );
}

const buttonBase =
  "journey-start-button [@media(max-width:768px)]:min-h-[48px] [@media(max-width:768px)]:mt-[10px] [@media(max-width:768px)]:text-[15px] inline-flex min-h-[44px] items-center justify-center gap-[13px] mt-[16px] rounded-[8px] text-[14px] font-bold max-w-full py-[10px] px-[18px] no-underline shadow-[0_3px_8px_rgba(8,36,92,0.12)] cursor-pointer [&>span]:text-[17px]";
const startButtonClasses = `${buttonBase} border-0 text-white bg-[#10487c] hover:bg-[#08245c]`;
// The graduate's animated snapshot fills the last frame in the upper row.
const hallPortraits = [
  [13, 1, 14, 2, 15, 3, 16, 4, 17, 5, 18, null],
  [19, 6, 20, 7, 21, 8, 22, 9, 23, 10, 24, 11],
];

const deploymentSummaries = [
  ["Introduce yourself", "with confidence"],
  ["Build work skills", "and write a resume"],
  ["Pitch your strengths", "in interviews"],
];

const detailsLinkClasses =
  "journey-details-link border-0 bg-transparent cursor-pointer [.journey-caption>&]:justify-self-start [.journey-caption>&]:py-[6px] [.journey-caption>&]:px-0 [.is-final_&]:text-[15px] [.is-final_&]:whitespace-normal [.is-final_&]:text-left [@media(max-width:768px)]:min-w-[44px] [@media(max-width:768px)]:min-h-[44px] inline-flex items-center gap-[7px] p-[9px_0_9px_7px] text-[#0056b3] text-[14px] font-bold whitespace-nowrap";
const scrimClasses =
  "journey-details-scrim fixed z-200 inset-0 flex justify-end";
const panelClasses =
  "journey-details-panel [@media(max-width:768px)]:w-screen [@media(max-width:768px)]:max-w-none [@media(max-width:768px)]:h-dvh [@media(max-width:768px)]:p-[72px_24px_32px] relative w-[420px] max-w-[100vw] h-full overflow-y-auto p-[65px_34px_36px] text-[#08245c] bg-[#fff]";
const closeButtonClasses =
  "journey-details-close [@media(max-width:768px)]:size-[48px] [@media(max-width:768px)]:top-[14px] [@media(max-width:768px)]:right-[14px] absolute top-[18px] right-[20px] grid w-[38px] h-[38px] place-items-center rounded-[50%] text-[#08245c] bg-[#fff] text-[24px] leading-[1]";

function TrainingScene({
  id,
  label,
  src,
  alt,
  motion,
  active,
  playing,
  children,
}) {
  return (
    <section className="training-scene" id={id} aria-label={label}>
      <div
        className="training-scene__stage overflow-hidden bg-[#fffdf5] md:before:content-[''] md:before:absolute md:before:inset-0 md:before:z-[1] md:before:pointer-events-none md:before:bg-[var(--scene-wash)]"
        data-camera={motion ? "" : undefined}
        style={motion && cameraStyle(motion)}
      >
        <div className="training-scene__art relative w-full aspect-video overflow-hidden md:max-h-full md:[mask-image:linear-gradient(black_83%,transparent)]">
          <img
            className="training-scene__image block w-full h-full object-cover object-[55%_20%]"
            src={src}
            alt={alt}
          />
          {motion && (
            <div className="training-effects [translate:-55%_-20%] absolute w-[max(100cqw,_calc(100cqh_*_1672_/_941))] aspect-[1672/941] left-[55%] top-[20%] pointer-events-none" data-playing={playing}>
              {children}
              {active && <SceneEffects checkpoint={motion.id} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function App() {
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [calendarRow, setCalendarRow] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [detailsClosing, setDetailsClosing] = useState(false);
  const detailsScrimRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const contactCloseTimerRef = useRef(null);

  const handleContactMouseEnter = () => {
    if (contactCloseTimerRef.current) {
      clearTimeout(contactCloseTimerRef.current);
      contactCloseTimerRef.current = null;
    }
    setContactOpen(true);
  };

  const handleContactMouseLeave = () => {
    contactCloseTimerRef.current = setTimeout(() => {
      setContactOpen(false);
    }, 250);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest(".contact-popover-container")) {
        setContactOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setContactOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
      if (contactCloseTimerRef.current) {
        clearTimeout(contactCloseTimerRef.current);
      }
    };
  }, []);

  const [isPlaying, setIsPlaying] = useState(true);
  const detailsOpenRef = useRef(false);
  const reduceMotionRef = useRef(reduceMotion);
  const detailsLinkRef = useRef(null);
  const detailsCloseRef = useRef(null);
  const restoreDetailsFocusRef = useRef(false);
  const contactButtonRef = useRef(null);
  const contactCloseRef = useRef(null);
  const restoreContactFocusRef = useRef(false);
  const navigateRef = useRef(null);
  const activeCheckpoint = checkpoints[activeSceneIndex];
  const nextCheckpoint = checkpoints[activeSceneIndex + 1];
  const activeDetails = checkpointDetails[activeCheckpoint.id];
  const activeSceneDurationSeconds =
    activeCheckpoint.durationSeconds || AUTOPLAY_SECONDS;
  const verifiedTalent = talentRecords.filter(
    (person) => person.consent && person.verified,
  );
  const cp10Talent = verifiedTalent.filter(
    (person) => person.section === "cp10" && person.status === "deployed",
  );
  const timelineProgress = activeSceneIndex / (timelineSteps.length - 1);
  useEffect(() => {
    const timeline = document.querySelector(".journey-timeline");
    const step = timeline?.querySelector(
      `[data-step-index="${activeSceneIndex}"]`,
    );
    if (!timeline || !step) return;
    const centerStep = () => {
      if (timeline.scrollWidth <= timeline.clientWidth) return;
      const target = step.getBoundingClientRect();
      const viewport = timeline.getBoundingClientRect();
      timeline.scrollTo({
        left:
          timeline.scrollLeft +
          target.left +
          target.width / 2 -
          viewport.left -
          viewport.width / 2,
        behavior: reduceMotion ? "instant" : "smooth",
      });
    };
    centerStep();
    window.addEventListener("resize", centerStep);
    return () => window.removeEventListener("resize", centerStep);
  }, [activeSceneIndex, reduceMotion]);
  useEffect(() => {
    detailsOpenRef.current = detailsOpen;
  }, [detailsOpen]);

  const autoplayRemainingRef = useRef(activeSceneDurationSeconds * 1000);
  const autoplayStartedAtRef = useRef(0);

  useEffect(() => {
    autoplayRemainingRef.current = activeSceneDurationSeconds * 1000;
    autoplayStartedAtRef.current = 0;
  }, [activeSceneIndex, activeSceneDurationSeconds]);

  const walkthrough = useRef(null);
  const autoplayActive = isPlaying && !detailsOpen && !contactOpen && !menuOpen;

  useEffect(() => {
    walkthrough.current?.setPlaying(autoplayActive);
  }, [autoplayActive]);

  useEffect(() => {
    if (!autoplayActive) return;
    const delay =
      autoplayRemainingRef.current > 0
        ? autoplayRemainingRef.current
        : activeSceneDurationSeconds * 1000;

    autoplayStartedAtRef.current = performance.now();

    let idleAt = 0;
    const onPointerMove = () => {
      idleAt = performance.now() + 3000;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const advanceWhenIdle = () => {
      const wait = idleAt - performance.now();
      if (wait > 0) {
        timer = window.setTimeout(advanceWhenIdle, wait);
        return;
      }
      const nextIndex = (activeSceneIndex + 1) % checkpoints.length;
      autoplayRemainingRef.current = 0;
      autoplayStartedAtRef.current = 0;
      navigateRef.current?.(nextIndex - activeSceneIndex, true);
    };
    let timer = window.setTimeout(advanceWhenIdle, delay);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.clearTimeout(timer);
      if (autoplayStartedAtRef.current) {
        const elapsed = performance.now() - autoplayStartedAtRef.current;
        autoplayRemainingRef.current = Math.max(0, delay - elapsed);
        autoplayStartedAtRef.current = 0;
      }
    };
  }, [activeSceneIndex, activeSceneDurationSeconds, autoplayActive]);

  useEffect(() => {
    if (!contactOpen) return;
    contactCloseRef.current?.focus();
    return undefined;
  }, [contactOpen]);

  useEffect(() => {
    if (!contactOpen && restoreContactFocusRef.current) {
      restoreContactFocusRef.current = false;
      contactButtonRef.current?.focus();
    }
  }, [contactOpen]);

  useEffect(() => {
    const onSpace = (event) => {
      if (
        event.code !== "Space" ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      )
        return;
      if (detailsOpen || contactOpen) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest(
          "button,a,input,textarea,select,[contenteditable='true']",
        )
      )
        return;
      event.preventDefault();
      setIsPlaying((playing) => !playing);
    };
    window.addEventListener("keydown", onSpace);
    return () => window.removeEventListener("keydown", onSpace);
  }, [detailsOpen, contactOpen]);

  const closeDetails = () => setDetailsClosing(true);

  useEffect(() => {
    if (!detailsClosing) return;
    // Wait for both transitions, including a reversal during opening.
    const transitions = detailsScrimRef.current
      .getAnimations({ subtree: true })
      .filter(
        ({ effect }) =>
          effect.target === detailsScrimRef.current ||
          effect.target.classList.contains("journey-details-panel"),
      );
    let cancelled = false;
    Promise.allSettled(
      transitions.map((transition) => transition.finished),
    ).then(() => {
      if (cancelled) return;
      restoreDetailsFocusRef.current = true;
      setDetailsOpen(false);
      setDetailsClosing(false);
    });
    return () => {
      cancelled = true;
    };
  }, [detailsClosing]);

  const closeContact = () => {
    restoreContactFocusRef.current = true;
    setContactOpen(false);
  };

  useEffect(() => {
    if (detailsOpen || contactOpen) {
      detailsCloseRef.current?.focus();
      return;
    }
    if (restoreDetailsFocusRef.current) {
      restoreDetailsFocusRef.current = false;
      detailsLinkRef.current?.focus();
    }
  }, [contactOpen, detailsOpen]);

  useEffect(() => {
    if (!detailsOpen && !contactOpen) return;
    const onEscape = (event) => {
      if (event.key === "Escape") {
        if (contactOpen) closeContact();
        else closeDetails();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [contactOpen, detailsOpen]);

  useEffect(() => {
    const main = document.querySelector(".journey-page");
    if (!main) return;

    const scenes = Array.from(main.querySelectorAll(":scope > section"));
    if (!scenes.length) return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const inputLockMs = 700;
    const initialHash = window.location.hash.slice(1);
    const linkedIndex = scenes.findIndex((scene) => scene.id === initialHash);
    let activeIndex = Math.max(0, linkedIndex);
    if (initialHash && linkedIndex >= 0) {
      const { pathname, search } = window.location;
      window.history.replaceState(window.history.state, "", pathname + search);
    }

    let inputLocked = false;
    let lockTimer;
    let transition;
    const doors = main.querySelector(".entrance-doors");
    const cancelTransition = () => {
      transition?.cancel();
      walkthrough.current = null;
    };

    scenes.forEach((scene, index) => {
      scene.classList.add("journey-scene");
      scene.setAttribute(
        "aria-hidden",
        index === activeIndex ? "false" : "true",
      );
      if (index === activeIndex) {
        scene.classList.add("is-visible", "is-current");
      } else {
        scene.classList.remove("is-visible", "is-current", "is-leaving");
      }
    });
    main.dataset.activeScene = String(activeIndex);
    window.scrollTo(0, 0);

    if (activeIndex !== 0) {
      setActiveSceneIndex(activeIndex);
    }

    const navigate = (direction, force = false) => {
      if (inputLocked && !force) return;
      const nextIndex = Math.max(
        0,
        Math.min(scenes.length - 1, activeIndex + direction),
      );
      if (nextIndex === activeIndex) return;

      const next = scenes[nextIndex];
      inputLocked = true;
      window.clearTimeout(lockTimer);
      lockTimer = window.setTimeout(() => {
        inputLocked = false;
      }, inputLockMs);

      const previous = scenes[activeIndex];
      const looping = activeIndex === scenes.length - 1 && nextIndex === 0;
      const forward = direction > 0 || looping;
      const shot =
        checkpointTransitions[(forward ? activeIndex : nextIndex) + 1];
      const motion = forward ? shot.forwardClass : shot.reverseClass;

      activeIndex = nextIndex;
      setActiveSceneIndex(nextIndex);
      if (nextIndex === 7) setCalendarRow(0);
      main.dataset.activeScene = String(activeIndex);

      const reverse = previous.id === "about-kgs" && next.id === "arrival";
      const walking =
        reverse || (previous.id === "arrival" && next.id === "about-kgs");
      const interrupted = walking && walkthrough.current;
      const restScale =
        walking && !interrupted
          ? new DOMMatrix(
              getComputedStyle(previous.firstElementChild).transform,
            ).a
          : 1;
      if (!interrupted) cancelTransition();
      for (const scene of scenes) {
        if (scene !== previous)
          scene.classList.remove("is-visible", "is-current");
      }

      previous.classList.remove("is-current");
      previous.setAttribute("aria-hidden", "true");
      next.classList.add("is-visible", "is-current");
      next.setAttribute("aria-hidden", "false");

      // Keep the old image opaque beneath the incoming frame to avoid a white flash.
      if (reduceMotionRef.current) {
        previous.classList.remove("is-visible");
        return;
      }

      next.dataset.motion = motion;
      if (walking) {
        if (interrupted) interrupted.turnBack();
        else transition = playWalkthrough(main, doors, { reverse, restScale });
        walkthrough.current = transition;
      } else {
        transition = next.animate(
          [
            { opacity: 0, transform: "var(--shot-start)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 720, easing: "cubic-bezier(0.22, 0.68, 0.28, 1)" },
        );
      }
      transition.onfinish = () => {
        if (next !== scenes[activeIndex]) return;
        previous.classList.remove("is-visible");
        walkthrough.current = null;
        transition = undefined;
      };
    };

    navigateRef.current = navigate;

    const onKeyDown = (event) => {
      if (detailsOpenRef.current) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input,textarea,select,[contenteditable='true']")
      )
        return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        navigate(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigate(-1);
      }
    };

    const onInternalLink = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const targetIndex = scenes.findIndex(
        (scene) => scene.id === link.hash.slice(1),
      );
      if (targetIndex < 0) return;
      event.preventDefault();
      navigate(targetIndex - activeIndex, true);
    };

    const onProgrammaticNavigate = (event) => {
      const nextIndex = Number(event.detail);
      if (!Number.isInteger(nextIndex)) return;
      navigate(nextIndex - activeIndex, true);
    };

    let touchStart = null;
    const onTouchStart = (event) => {
      if (!window.matchMedia("(max-width: 768px)").matches) return;
      if (
        event.target.closest?.(
          ".journey-controls, .journey-fixed-copy, .journey-details-scrim, .scene-notes, .deployment-gallery, .interactive-globe",
        )
      )
        return;
      const touch = event.changedTouches[0];
      touchStart = { x: touch.clientX, y: touch.clientY };
    };
    const onTouchEnd = (event) => {
      if (!touchStart || detailsOpenRef.current) {
        touchStart = null;
        return;
      }
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.x;
      const dy = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2)
        navigate(dx < 0 ? 1 : -1);
    };
    main.addEventListener("touchstart", onTouchStart, { passive: true });
    main.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    main.addEventListener("click", onInternalLink);
    main.addEventListener("journey:navigate", onProgrammaticNavigate);

    return () => {
      navigateRef.current = null;
      main.removeEventListener("touchstart", onTouchStart);
      main.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      main.removeEventListener("click", onInternalLink);
      main.removeEventListener("journey:navigate", onProgrammaticNavigate);
      window.clearTimeout(lockTimer);
      cancelTransition();
    };
  }, []);

  return (
    <>
      <div className="hero-section-wrapper relative w-full h-screen supports-[height:100dvh]:h-dvh shrink-0 overflow-hidden bg-[#f5f4ee]">
        <Navbar
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          setContactOpen={setContactOpen}
          detailsOpen={detailsOpen}
          contactOpen={contactOpen}
        />
        <main
          className="journey-page bg-[#f5f4ee] text-[#08245c] absolute inset-[var(--bar-height,0)_0_0] w-full h-[var(--hero-height,100%)] min-h-0 overflow-hidden isolate"
          data-paused={!isPlaying}
          data-reduce-motion={reduceMotion}
          style={{ "--shot-duration": `${AUTOPLAY_SECONDS}s` }}
        >
          <HeroSection
            activeSceneIndex={activeSceneIndex}
            autoplayActive={autoplayActive}
            checkpoints={checkpoints}
            heroImage={HERO_IMAGE}
          />

          <HireTrainDeploySection autoplayActive={autoplayActive} />

          <section
            className="about-kgs [--subject-x:75%] relative h-[220vh] bg-[#102958]"
            id="about-kgs"
            aria-label="Checkpoint 3: About KGS"
          >
            <div
              className="absolute inset-0 overflow-hidden isolate bg-[#f3f0e4] [container-type:size] about-kgs__stage"
              data-camera=""
              style={cameraStyle(checkpoints[2])}
            >
              {/* The whiteboard and lighting share the original 1671 x 941 frame. */}
              <div className="reception-frame absolute top-[12%] left-[var(--subject-x)] w-[max(100cqw,calc(100cqh*1671/941))] aspect-[1671/941] [translate:calc(-1*var(--subject-x))_-12%] [@media(max-aspect-ratio:1/1)]:left-[max(50%,calc(100%-42.6cqh))] [@media(max-aspect-ratio:1/1)]:top-0 [@media(max-aspect-ratio:1/1)]:max-w-[235cqw] [@media(max-aspect-ratio:1/1)]:[translate:-76%_0] [@media(max-aspect-ratio:1/1)]:[mask-image:linear-gradient(black_86%,transparent)]">
                <img
                  className="about-kgs__fallback absolute inset-0 w-full h-full z-0 object-cover object-center transition-opacity duration-350 ease-in-out"
                  src="/images/about-kgs-reception-corporate.webp"
                  alt="Inside a bright corporate reception, the graduate looks at a screen as a receptionist welcomes him."
                />
                {activeSceneIndex === 2 && (
                  <div className="absolute inset-0 z-1 pointer-events-none" data-playing={autoplayActive}>
                    <SceneEffects checkpoint={3} />
                  </div>
                )}
                <div className="about-kgs__wash absolute inset-0 w-full h-full z-[2] pointer-events-none bg-[linear-gradient(90deg,rgba(255,253,245,0.12),transparent_58%),linear-gradient(0deg,rgba(8,36,92,0.14),transparent_24%)]" />

                <div className="reception-board absolute inset-0 z-3 pointer-events-none" data-playing={autoplayActive}>
                  <div className="about-screen absolute left-[57.9%] top-[14.4%] w-[35%] -skew-y-[5deg]">
                    <CompanyGroup />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <TrainingScene
            id="python-full-stack"
            motion={checkpoints[3]}
            active={activeSceneIndex === 3}
            playing={autoplayActive}
            label="Checkpoint 4: Python Full Stack"
            src="/images/python-full-stack-corporate.webp"
            alt="The graduate, wearing a KGS ID card on a blue lanyard, works at a laptop in a bright open office."
          >
            <TrainingIdCard transform="translate(966 600) rotate(-2)" />
          </TrainingScene>

          <TrainingScene
            id="java-full-stack"
            motion={checkpoints[4]}
            active={activeSceneIndex === 4}
            playing={autoplayActive}
            label="Checkpoint 5: Java Full Stack"
            src="/images/java-full-stack-corporate.webp"
            alt="The graduate collaborates with a colleague on a microservice architecture in a bright engineering office."
          >
            <TrainingIdCard transform="translate(947 606) rotate(-3) scale(0.85)" />
            {activeSceneIndex === 4 && <ServiceFlow />}
          </TrainingScene>

          <TrainingScene
            id="ai-ml"
            motion={checkpoints[5]}
            active={activeSceneIndex === 5}
            playing={autoplayActive}
            label="Checkpoint 6: AI and ML"
            src="/images/ai-ml-lab-corporate.webp"
            alt="The graduate reviews a neural network diagram on a glass display."
          >
            <TrainingIdCard transform="translate(921.5 607.5) rotate(-5) scale(0.9)" />
            {activeSceneIndex === 5 && <NeuralFlow />}
          </TrainingScene>

          <TrainingScene
            id="data-engineering"
            motion={checkpoints[6]}
            active={activeSceneIndex === 6}
            playing={autoplayActive}
            label="Checkpoint 7: Data Engineering"
            src="/images/data-engineering-corporate.webp"
            alt="The graduate explains a data pipeline on a wall display to a mentor in a bright office."
          >
            <TrainingIdCard transform="translate(937.5 526.5) rotate(-8) scale(0.74)" />
            {activeSceneIndex === 6 && <PipelineFlow />}
          </TrainingScene>

          <section
            className="deployment-scene relative h-[220vh] bg-[#102958]"
            id="deployment"
            aria-label="Checkpoint 8: 15 Days to Deploy"
          >
            <div
              className="absolute inset-0 isolate overflow-hidden bg-[#f3f0e4] [container-type:size] deployment-scene__stage"
              data-camera=""
              style={cameraStyle(checkpoints[7])}
              data-playing={autoplayActive}
            >
              <div className="pointer-events-none absolute right-0 top-0 aspect-[1671/941] w-[clamp(100cqw,calc(100cqh*1671/941),175cqw)] [@media(max-aspect-ratio:1/1)]:[mask-image:linear-gradient(black_86%,transparent)]">
                <img
                  className="deployment-scene__fallback absolute inset-0 size-full object-cover"
                  src="/images/deployment-readiness-corporate.webp"
                  alt="The graduate, wearing his navy blazer and blue ID lanyard, confidently presents on a video call in a bright meeting room."
                />
                <div className="absolute inset-0" aria-hidden="true">
                  <TrainingIdCard transform="translate(982 649) rotate(-4) scale(1.4)" />
                  {activeSceneIndex === 7 && <SceneEffects checkpoint={8} />}
                  <div className="calendar-summaries">
                    {deploymentSummaries.map(([first, second], row) =>
                      (reduceMotion || row <= calendarRow) && (
                        <div className="calendar-summary" key={first}>
                          <span>{first}</span>
                          <span>{second}</span>
                        </div>
                      )
                    )}
                  </div>
                  <svg
                    className="calendar-marks block absolute inset-0 w-full h-full stroke-[#748529] stroke-[4] [stroke-linecap:round] [stroke-dasharray:1] [&_text]:stroke-none [&_text]:fill-white [&_text]:font-semibold [&_text]:text-[26px] [&_text]:font-[Poppins,Arial,sans-serif] [&_text]:tabular-nums"
                    viewBox="0 0 1671 941"
                  >
                    {/* Replace the printed grid while following the paper's perspective. */}
                    <defs>
                      <linearGradient id="calendar-paper">
                        <stop stopColor="#e9ddd5" />
                        <stop offset="1" stopColor="#dcd3d3" />
                      </linearGradient>
                    </defs>
                    <g stroke="#afa5a5" strokeWidth="1.5" strokeDasharray="none">
                      <polygon points="1282,211 1615,173 1615,386 1282,389" fill="url(#calendar-paper)" />
                      <polyline points="1341,205 1341,388" />
                      <polyline points="1404,197 1404,388" />
                      <polyline points="1470,190 1470,387" />
                      <polyline points="1540,182 1540,387" />
                      <polyline points="1282,270 1615,244" />
                      <polyline points="1282,330 1615,315" />
                    </g>
                    {[
                      [1312, 238], [1373, 232], [1437, 226], [1505, 219], [1578, 212],
                      [1312, 298], [1373, 294], [1437, 290], [1505, 286], [1578, 282],
                      [1312, 359], [1373, 357], [1437, 355], [1505, 353], [1578, 352],
                    ].map(([x, y], i) => (
                      <g key={i} style={{ "--mark-at": `${i * 320}ms` }}>
                        <text
                          className={i < 14 ? "opacity-0" : undefined}
                          transform="translate(1435 159) rotate(-8)"
                          textAnchor="middle"
                        >
                          {15 - i} {i === 14 ? "DAY" : "DAYS"}
                        </text>
                        <g transform={`translate(${x} ${y}) rotate(-4)`}>
                          <path
                            pathLength="1"
                            d="M-12 0L-4 8"
                            onAnimationStart={i % 5 === 0 ? () => setCalendarRow(i / 5) : undefined}
                          />
                          <path pathLength="1" d="M-4 8L13 -10" />
                        </g>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
              <div className="deployment-scene__wash absolute inset-0 w-full h-full z-[2] pointer-events-none bg-[linear-gradient(90deg,rgba(255,253,245,0.15),transparent_58%),linear-gradient(0deg,rgba(8,36,92,0.15),transparent_23%)]" />
            </div>
          </section>

          <section
            className="culture-scene"
            id="life-at-kgs"
            aria-label="Checkpoint 9: TechTalk and Life at KGS"
          >
            <div
              className="absolute inset-0 isolate overflow-hidden bg-[#f3f0e4] [container-type:size] culture-scene__stage"
              data-camera=""
              style={cameraStyle(checkpoints[8])}
            >
              <div className="absolute right-0 top-0 aspect-[1672/941] w-[clamp(100cqw,calc(100cqh*1672/941),210cqw)] [@media(max-aspect-ratio:1/1)]:[mask-image:linear-gradient(black_87%,transparent)]">
                <img
                  className="culture-scene__fallback absolute inset-0 size-full object-cover"
                  src="/images/techtalk-friday-corporate.webp"
                  alt="The graduate listens with colleagues as a fictional speaker presents at a lively KGS event."
                />
                <div className="talk-art pointer-events-none absolute inset-0 data-[playing=false]:[&_*]:[animation-play-state:paused]" data-playing={autoplayActive}>
                  {activeSceneIndex === 8 && <SceneEffects checkpoint={9} />}
                  <svg
                    className="talk-slide absolute inset-0 size-full"
                    viewBox="0 0 1672 941"
                    aria-hidden="true"
                  >
                    <g
                      className="motion-safe:[.is-current_&]:animate-talk-title"
                      transform="translate(1192 265) skewY(-5)"
                      fill="#082e62"
                    >
                      <text
                        fontSize="35"
                        fontWeight="800"
                        textLength="158"
                        lengthAdjust="spacingAndGlyphs"
                      >
                        TechTalk
                      </text>
                      <text
                        x="3"
                        y="20"
                        fontSize="15"
                        fontWeight="700"
                        letterSpacing="3"
                      >
                        FRIDAY
                      </text>
                      {[6, 14, 10, 21, 13, 17, 8].map((height, i) => (
                        <rect
                          key={i}
                          className="origin-center [transform-box:fill-box] motion-safe:[.is-current_&]:animate-talk-beat"
                          x={99 + i * 8}
                          y={15 - height / 2}
                          width="5"
                          height={height}
                          rx="2.5"
                          fill="#147767"
                          style={{ animationDuration: `${420 + i * 47}ms` }}
                        />
                      ))}
                    </g>
                  </svg>
                </div>
              </div>
              <div className="culture-scene__wash" />

              <div className="scene-notes [@media(max-width:768px)]:w-auto [@media(max-width:768px)]:top-[min(83vw,65%)] [@media(max-width:768px)]:bottom-auto [@media(max-width:768px)]:max-h-[25%] absolute z-4 inset-[auto_3%_var(--navigation-space)_auto] w-[27%] max-h-[70%] grid gap-[8px] overflow-y-auto rounded-[12px]">
                <article className="culture-event-card static w-full m-0 p-4">
                  <h3>
                    KGS TechTalk Friday
                    <br />
                    <em>Insights from Industry</em>
                  </h3>
                  <span className="culture-event-card__link">
                    A place to learn from each other <b>↗</b>
                  </span>
                </article>
              </div>
            </div>
          </section>

          <section
            className="fame-scene"
            id="hall-of-fame"
            aria-label="Checkpoint 10: Hall of Fame"
          >
            <div
              className="fame-scene__stage"
              data-camera=""
              style={cameraStyle(checkpoints[9])}
              data-playing={autoplayActive}
            >
              <img
                className="max-w-none fame-scene__fallback"
                src="/images/hall-of-fame-corporate.webp"
                alt="The graduate enters the KGS Hall of Fame. A camera flashes and his portrait joins the talent pool on the right wall."
              />
              <div className="fame-scene__wash" />

              <div className="hall-art [container-type:inline-size] [&_.sunlight]:[mask-image:radial-gradient(ellipse_closest-side,black_60%,transparent)] z-3">
                {activeSceneIndex === 9 && <SceneEffects checkpoint={10} />}
                <div className="fame-sign absolute left-[45.4%] top-[14.6%] w-[49.8%] h-[13.6%] [transform:translateY(-50%)_skewY(-4.5deg)] grid grid-cols-[30%_70%] items-center overflow-hidden [&_svg]:w-[74%] [&_svg]:justify-self-center">
                  <svg
                    viewBox="95 0 410 240"
                    aria-hidden="true"
                    overflow="hidden"
                  >
                    <image
                      href="/images/logo-kgs-transparent.png"
                      width="600"
                      height="400"
                    />
                  </svg>
                  <span className="border-l-[0.1cqw] border-[#183b6259] text-[#102f57] text-[3.25cqw] leading-[1.5] text-center whitespace-nowrap [text-shadow:0_1px_1px_#fff9]">KGS Hall of Fame</span>
                </div>
                <svg
                  className="hall-frames [&_rect]:opacity-0 [&_rect]:fill-[#ffeaa632] [&_rect]:stroke-[#ffe9af] [&_rect]:stroke-[3] [&_rect]:[filter:drop-shadow(0_0_6px_#ffbd4d)] absolute inset-0 w-full"
                  viewBox="0 0 1672 941"
                  aria-hidden="true"
                >
                  <text
                    transform="translate(888 390) skewY(24)"
                    textAnchor="middle"
                    fill="#fff0ca"
                    fontFamily="Georgia, serif"
                    fontWeight="700"
                    fontSize="24"
                    letterSpacing="1.5"
                  >
                    Deployed
                  </text>
                  <text
                    transform="translate(1508 380) skewY(-30)"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#fff0ca"
                    fontFamily="Georgia, serif"
                    fontWeight="700"
                    fontSize="18"
                    textLength="156"
                    lengthAdjust="spacingAndGlyphs"
                  >
                    Our Top Talent Pool
                  </text>
                  {[
                    // Inner frame bounds in photo pixels: x, width, upper and lower row limits.
                    [797, 35, 383, 462, 488, 568],
                    [849, 28, 400, 471, 495, 565],
                    [891, 23, 414, 478, 500, 563],
                    [926, 20, 426, 486, 505, 562],
                    [957, 17, 437, 490, 508, 560],
                    [985, 14, 447, 495, 512, 559],
                    [1424, 12, 449, 496, 513, 559],
                    [1442, 15, 440, 491, 510, 560],
                    [1464, 17, 428, 485, 505, 562],
                    [1490, 20, 415, 478, 501, 563],
                    [1522, 25, 400, 470, 494, 565],
                    [1560, 31, 378, 460, 488, 568],
                  ].map(([x, width, top, bottom, lowerTop, lowerBottom], i) => (
                    <g
                      key={x}
                      style={{ "--frame-delay": `${0.9 + i * 0.28}s` }}
                    >
                      {[
                        [top, bottom],
                        [lowerTop, lowerBottom],
                      ].map(([y, end], row) =>
                        hallPortraits[row][i] === null ? (
                          <path
                            key={y}
                            className="hall-vacancy fill-[#eedfc9]"
                            d="M1559 384L1592 368V457L1559 467Z"
                          />
                        ) : (
                          <g
                            key={y}
                            transform={`translate(${x + width / 2} ${y}) skewY(${row ? 0 : i < 6 ? 15 : -17})`}
                          >
                            <image
                              href={`/images/hall-of-fame/${String(hallPortraits[row][i]).padStart(2, "0")}.jpg`}
                              x={-width / 2}
                              width={width}
                              height={end - y}
                              preserveAspectRatio="xMidYMin slice"
                            />
                            <HallIdCard portrait={hallPortraits[row][i]} width={width} height={end - y} />
                            <rect
                              x={-width / 2}
                              width={width}
                              height={end - y}
                            />
                          </g>
                        ),
                      )}
                    </g>
                  ))}
                </svg>
                <svg
                  className="hall-story absolute inset-0 w-full z-4"
                  viewBox="0 0 1672 941"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="hall-flash">
                      <stop stopColor="white" />
                      <stop
                        offset=".35"
                        stopColor="#fff9e6"
                        stopOpacity=".85"
                      />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <path
                    className="hall-focus opacity-0 stroke-[3] [filter:drop-shadow(0_1px_3px_#102544)] fill-none stroke-white"
                    d="M1080 302V264H1118 M1164 264H1202V302 M1202 349V387H1164 M1118 387H1080V349"
                  />
                  <circle
                    className="hall-flash opacity-0"
                    cx="1141"
                    cy="325"
                    r="540"
                    fill="url(#hall-flash)"
                  />
                  <g transform="translate(1575.5 419)">
                    <g className="hall-arc">
                      <g className="hall-snapshot [transform:skewY(-22deg)_scaleX(0.46)]">
                        <rect
                          x="-34"
                          y="-42"
                          width="68"
                          height="84"
                          fill="#fff8e8"
                        />
                        <image
                          href="/images/hall-graduate.png"
                          x="-32"
                          y="-40"
                          width="64"
                          height="80"
                          preserveAspectRatio="xMidYMid slice"
                        />
                        <g transform="translate(0 -40)"><HallIdCard width={64} height={80} /></g>
                        <rect
                          className="hall-arrival"
                          x="-35" y="-43" width="70" height="86" rx="2"
                          fill="none" stroke="#ffdb70" strokeWidth="3"
                          vectorEffect="non-scaling-stroke"
                        />
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </section>

          <section
            className="achievement-scene [--subject-x:53%]"
            id="talent-achievements"
            aria-label="Checkpoint 11: Talent Achievements"
          >
            <div
              className="overflow-hidden achievement-scene__stage"
              data-camera=""
              style={cameraStyle(checkpoints[10])}
              data-playing={autoplayActive}
            >
              <div className="absolute inset-0 [container-type:size] [@media(max-width:768px)_and_(orientation:portrait)]:h-[54cqh] [@media(max-width:768px)_and_(orientation:portrait)]:[mask-image:linear-gradient(black_86%,transparent)]">
                <img
                  className="achievement-scene__portrait block w-full max-h-full object-cover"
                  src="/images/deployment-confirmation-corporate.webp"
                  alt="The graduate smiles as he reads the project confirmation on his phone."
                />
                <div className="assignment-effects absolute w-[max(100cqw,calc(100cqh*1672/941))] aspect-[1672/941] top-[12%] left-[var(--subject-x)] pointer-events-none" aria-hidden="true">
                  {activeSceneIndex === 10 && <SceneEffects checkpoint={11} />}
                  <svg className="absolute inset-0 size-full" viewBox="0 0 1672 941">
                    <svg x="860" y="671" width="50" height="30" viewBox="95 0 410 240" overflow="hidden">
                      <image href="/images/logo-kgs-transparent.png" width="600" height="400" />
                    </svg>
                  </svg>
                  {activeSceneIndex === 10 && (
                    <svg viewBox="0 0 1672 941" className="phone-alert">
                      <circle cx="970" cy="457" r="50" />
                      <circle cx="970" cy="457" r="50" />
                    </svg>
                  )}
                </div>
              </div>
              <div className="achievement-confirmation motion-safe:[.is-current_&]:animate-[checkpoint-caption-in_450ms_ease-out_1s_both] [@media(max-width:768px)]:top-[42%] [@media(max-width:768px)]:right-[5%] [@media(max-width:768px)]:w-auto [@media(max-width:768px)]:p-[8px] [@media(max-width:768px)]:bg-[#102e54] [@media(max-width:768px)]:rounded-[10px] absolute top-[44%] right-[2%] w-[30%] text-center text-white">
                <div className="assignment-seal relative w-[fit-content] m-auto" aria-hidden="true">
                  {activeSceneIndex === 10 && !reduceMotion && Array.from({ length: 48 }, (_, i) => (
                    <i
                      key={i}
                      className="confirmation-confetti"
                      style={{
                        "--drift": `${(i % 2 ? 1 : -1) * (5 + (i * 13) % 30)}vmin`,
                        "--rise": `-${14 + (i * 17) % 25}vmin`,
                        "--flight": `${1750 + (i * 137) % 900}ms`,
                        animationDelay: `${1940 + (i * 43) % 280}ms`,
                        backgroundColor: ["#ffcc45", "#47e5ba", "#ff7388", "#fff", "#65bbff"][i % 5],
                      }}
                    />
                  ))}
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <circle
                      cx="24" cy="24" r="20" pathLength="1"
                      className="-rotate-90 origin-center [stroke-dasharray:1] motion-safe:[.is-current_&]:animate-[roadmap-check_550ms_ease-out_1.1s_both]"
                    />
                    <path
                      d="M15 24l6 6 12-13" pathLength="1"
                      className="[stroke-dasharray:1] motion-safe:[.is-current_&]:animate-[roadmap-check_360ms_ease-out_1.58s_both]"
                    />
                  </svg>
                  {Array.from({ length: 12 }, (_, i) => (
                    <i key={i} className="absolute left-1/2 top-1/2 h-[16%] w-[5%] -translate-1/2 rounded-full bg-[#a2e4c2] opacity-0 motion-safe:[.is-current_&]:animate-[seal-ray_650ms_ease-out_1.9s_both]" style={{ rotate: `${i * 30}deg` }} />
                  ))}
                </div>
                <h2 className="motion-safe:[.is-current_&]:animate-[checkpoint-caption-in_550ms_ease-out_1.65s_both]">Deployment confirmed</h2>
              </div>
            </div>
          </section>

          <section
            className="global-scene [--subject-x:70%] relative h-[220vh] bg-[#e9f1ee]"
            id="global-presence"
            aria-label="Checkpoint 12: Global Presence"
          >
            <div
              className="absolute inset-0 isolate overflow-hidden bg-[#e8e5d8] [container-type:size] global-scene__stage"
              data-camera=""
              style={cameraStyle(checkpoints[11])}
              data-playing={autoplayActive}
            >
              <div className="absolute top-0 left-[62.7%] [@media(max-aspect-ratio:1/1)]:left-1/2 -translate-x-[62.7%] aspect-[1672/941] w-[clamp(100cqw,calc(100cqh*1672/941),225cqw)] [@media(max-aspect-ratio:1/1)]:[mask-image:linear-gradient(black_86%,transparent)]">
                <img
                  className="global-scene__fallback absolute inset-0 size-full object-cover"
                  src="/images/global-presence-corporate.webp"
                  alt="The graduate looks out over a golden-hour skyline as a glowing globe connects India to the world."
                />
                {activeSceneIndex === 11 && (
                  <div className="global-effects absolute inset-0 z-1 has-[[data-rotated]]:before:hidden has-[[data-rotated]]:[&_.globe-routes]:hidden before:content-[''] before:absolute before:z-[3] before:pointer-events-none before:left-[62.7%] before:top-[40%] before:w-[6%] before:aspect-[3/2] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[url('/images/logo-kgs-transparent.png')] before:bg-center before:bg-contain before:bg-no-repeat before:brightness-0 before:invert before:opacity-24">
                    <SceneEffects checkpoint={12} />
                    <GlobeRoutes />
                    <InteractiveGlobe interactive={false} />
                  </div>
                )}
              </div>
              <div className="global-scene__wash pointer-events-none absolute inset-0 size-full" />
            </div>
          </section>

          <div className="entrance-doors origin-top-left shadow-[0_0_0_var(--jamb)_#27313a] [clip-path:inset(calc(var(--jamb)*-1)_calc(var(--jamb)*-1)_0)] [.is-walking_&]:block hidden fixed inset-[0_auto_auto_0] z-2 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="entrance-glass [border:calc(var(--jamb)*0.4)_solid_#2f3b45] last:inset-[0_0_0_50%] [&_i]:absolute [&_i]:inset-0 [&_i]:bg-[linear-gradient(112deg,transparent_22%,#e3eef45c_23%_36%,transparent_37%_43%,#e3eef433_44%_49%,transparent_50%),linear-gradient(#8fa9b8,#a9bcc4_38%,#7e9388_60%,#66767a_74%,#75828a)] absolute inset-[0_50%_0_0]">
              <i />
            </div>
            <div className="entrance-glass [border:calc(var(--jamb)*0.4)_solid_#2f3b45] last:inset-[0_0_0_50%] [&_i]:absolute [&_i]:inset-0 [&_i]:bg-[linear-gradient(112deg,transparent_22%,#e3eef45c_23%_36%,transparent_37%_43%,#e3eef433_44%_49%,transparent_50%),linear-gradient(#8fa9b8,#a9bcc4_38%,#7e9388_60%,#66767a_74%,#75828a)] absolute inset-[0_50%_0_0]">
              <i />
            </div>
          </div>
          <div className="entrance-haze fixed inset-0 z-2 pointer-events-none bg-[linear-gradient(90deg,#f9ede3_0_27%,#f9ede3d9_34%,#f9ede300_47%)] min-[769px]:[.is-walking_&]:block hidden" aria-hidden="true" />
          <div className="journey-mobile-scene-space hidden [@media(max-width:768px)]:block order-1 w-full h-[50dvh] flex-none aspect-video" aria-hidden="true" />
          <div
            className={`journey-fixed-copy${nextCheckpoint ? "" : " is-final"}`}
            inert={detailsOpen || contactOpen}
          >
            <h1 key={`h1-${activeCheckpoint.id}`}>
              {activeCheckpoint.headline}
              <br />
              <em>{activeCheckpoint.headlineEm}</em>
            </h1>
            <div
              className="journey-caption [@media(max-width:768px)]:min-h-0 [@media(max-width:768px)]:mt-[12px] [@media(max-width:768px)]:p-[12px] border border-[#08245c]/10 shadow-[0_8px_26px_rgba(8,36,92,0.08)] backdrop-blur-[12px] animate-[checkpoint-caption-in_600ms_ease_both] [grid-template-columns:1fr] gap-[6px] bg-white/96 grid items-center w-[min(100%,_540px)] min-h-[74px] mt-[22px] p-[13px_15px] rounded-[13px]"
              key={activeCheckpoint.id}
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="journey-caption__header flex flex-wrap items-center gap-[8px]">
                {activeCheckpoint.highlight && (
                  <span className="journey-caption__badge bg-[#08245c]/7 text-[11px] leading-[1.2] inline-flex items-center p-[3px_9px] rounded-[99px] text-[#08245c] tracking-[0.02em]">
                    {activeCheckpoint.highlight}
                  </span>
                )}
              </div>
              <h2 className="m-0 text-[#08245c] text-[clamp(20px,1.6vw,26px)] [.is-final_&]:text-[clamp(22px,2vw,30px)] leading-[1.2]">{activeCheckpoint.title}</h2>
              <span className="col-start-1 text-[#334155] text-[15px] leading-[1.5] [@media(max-width:768px)]:text-[14px] [.is-final_&]:text-[17px] [.is-final_&]:leading-[1.45]">{activeCheckpoint.caption}</span>
              {activeCheckpoint.technologies && (
                <div
                  className="journey-tech-strip flex items-center gap-[8px] mt-[6px]"
                  aria-label="Key technologies"
                >
                  {activeCheckpoint.technologies.map((techKey, index) => (
                    <div
                      key={techKey}
                      className="journey-tech-icon group/tech relative grid size-[38px] place-items-center rounded-[10px] bg-white/95 border border-[#08245c]/12 shadow-[0_4px_14px_rgba(8,36,92,0.08)] cursor-pointer animate-tech-pop [animation-delay:calc(var(--i,0)*80ms)] transition-[transform,box-shadow,border-color] duration-200 ease-[ease] [&:is(:hover,:focus-visible)]:[transform:translateY(-3px)_scale(1.08)] [&:is(:hover,:focus-visible)]:shadow-[0_8px_20px_rgba(8,36,92,0.15)] [&:is(:hover,:focus-visible)]:border-[#0056b3] [&:is(:hover,:focus-visible)]:outline-none"
                      tabIndex={0}
                      title={techNames[techKey] || techKey}
                      aria-label={techNames[techKey] || techKey}
                      style={{ "--i": index }}
                    >
                      <TechLogo id={techKey} size={22} />
                      <span className="journey-tech-icon__tooltip absolute bottom-[calc(100%+6px)] left-1/2 -translate-x-1/2 translate-y-[4px] px-[8px] py-[4px] rounded-[6px] bg-[#08245c] text-white text-[11px] leading-[1.2] whitespace-nowrap pointer-events-none opacity-0 invisible shadow-[0_4px_12px_rgba(8,36,92,0.25)] transition-[opacity,translate,visibility] duration-200 ease-[ease] group-[:is(:hover,:focus-visible)]/tech:opacity-100 group-[:is(:hover,:focus-visible)]/tech:visible group-[:is(:hover,:focus-visible)]/tech:translate-y-0">
                        {techNames[techKey] || techKey}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {activeCheckpoint.programId && (
                <a
                  className={detailsLinkClasses}
                  href={`/programs/?program=${activeCheckpoint.programId}`}
                  aria-label={`Details for ${activeCheckpoint.title}`}
                >
                  Details <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
            {nextCheckpoint ? (
              <button
                type="button"
                className={startButtonClasses}
                onClick={() => navigateRef.current?.(1, true)}
              >
                {activeSceneIndex === 0
                  ? "Start Your Journey"
                  : `Next: ${nextCheckpoint.title}`}
                <span aria-hidden="true">→</span>
              </button>
            ) : (
              <div className="journey-conversion [&>.journey-start-button]:m-0 flex flex-wrap items-center gap-[4px_14px] mt-[16px]">
                <button
                  type="button"
                  className={startButtonClasses}
                  onClick={() => setContactOpen(true)}
                >
                  Connect with KGS <span aria-hidden="true">→</span>
                </button>
                <a
                  className={`${buttonBase} journey-start-button--secondary border border-[#08245c]/20 bg-[#08245c]/8 text-[#08245c] hover:bg-[#08245c]/14`}
                  href="mailto:enquiry@kaizentrixglobal.com?subject=Career%20opportunities%20at%20KGS"
                >
                  Email KGS Careers <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>

          {!detailsOpen && !contactOpen && !menuOpen && (
            <div className="pointer-events-none fixed inset-x-1 top-1/2 z-40 flex -translate-y-1/2 justify-between lg:inset-x-2">
              {[-1, 1].map((direction) => {
                const Icon = direction < 0 ? ChevronLeft : ChevronRight;
                const target = (activeSceneIndex + direction + checkpoints.length) % checkpoints.length;
                return (
                  <button
                    key={direction}
                    type="button"
                    aria-label={direction < 0 ? "Previous checkpoint" : "Next checkpoint"}
                    onClick={() => navigateRef.current?.(target - activeSceneIndex, true)}
                    className="pointer-events-auto grid size-8 cursor-pointer place-items-center rounded-full border border-white/60 bg-white/25 text-[#08245c] shadow-[inset_0_1px_1px_#ffffff80,0_2px_8px_#08245c24] backdrop-blur-md backdrop-saturate-150 transition-colors hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-[#0056b3] lg:size-10"
                  >
                    <Icon size={21} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}

          <footer
            className="journey-controls [@media(max-width:768px)]:relative [@media(max-width:768px)]:inset-auto [@media(max-width:768px)]:order-3 [@media(max-width:768px)]:h-auto [@media(max-width:768px)]:m-[8px_max(12px,env(safe-area-inset-right))_14px_max(12px,env(safe-area-inset-left))] bg-transparent absolute z-80 inset-[auto_2.5vw_0] h-[var(--navigation-space)] grid grid-cols-[minmax(0,_1fr)_auto] items-center gap-[clamp(12px,_1.5vw,_24px)] pb-[env(safe-area-inset-bottom,_0px)]"
            inert={detailsOpen}
          >
            <nav inert={contactOpen} className="journey-timeline bg-transparent [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-w-0 p-[10px_14px_12px] overflow-x-auto overflow-y-hidden max-w-[1012px] mx-auto w-full" aria-label="Journey checkpoints">
              <div
                className="journey-timeline__steps [--marker:44px] [--marker-inset:22px] [--step-padding:4px] relative grid grid-cols-[repeat(var(--step-count),_minmax(0,_1fr))] [@media(max-width:768px)]:min-w-[calc(var(--step-count)_*_82px)] pt-[var(--marker-inset)] [&>button]:grid-cols-1"
                style={{ "--step-count": timelineSteps.length }}
              >
                <div className="journey-timeline__line -translate-y-1/2 [inset-inline:calc(50%/var(--step-count))] absolute top-[calc(var(--marker-inset)_+_var(--step-padding)_+_var(--marker)_/_2)] h-[5px] overflow-hidden rounded-[99px] bg-[#d4e0ee]" aria-hidden="true">
                  <span className="block size-full origin-left bg-[linear-gradient(90deg,#0056b3,#65b32e)] transition-transform duration-850 ease-[cubic-bezier(0.25,1,0.5,1)]" style={{ transform: `scaleX(${timelineProgress})` }} />
                </div>
                {timelineSteps.map(({ label, image, crop, imageHeight }, index) => {
                  const isActive = index === activeSceneIndex;
                  const isDone = index < activeSceneIndex;
                  return (
                    <button
                      key={label}
                      type="button"
                      className={`journey-timeline__step group/step justify-items-center content-start border-0 bg-transparent cursor-pointer transition-[background] duration-200 ease-[ease] hover:bg-[#0056b3]/4 focus-visible:outline-3 focus-visible:outline-[#0056b3] focus-visible:outline-offset-2 relative grid gap-[6px] min-h-[90px] min-w-[50px] p-[var(--step-padding)_6px] rounded-[12px]${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`}
                      data-step-index={index}
                      aria-label={`Go to checkpoint ${index + 1}: ${label}`}
                      title={label}
                      aria-current={isActive ? "step" : undefined}
                      onClick={() =>
                        navigateRef.current?.(index - activeSceneIndex, true)
                      }
                    >
                      <span className="journey-timeline__icon relative grid size-[var(--marker)] scale-95 place-items-center rounded-full bg-[#e2e8f0] text-[#475569] motion-safe:transition-[scale,translate,background-color,box-shadow,color] motion-safe:duration-300 ease-out group-[.is-done]/step:text-white group-[.is-done]/step:bg-[#0056b3] group-[.is-active]/step:scale-120 group-[.is-active]/step:text-white group-[.is-active]/step:bg-[#08245c] group-[.is-active]/step:shadow-[0_0_0_5px_#ffffff80]">
                        {crop ? (
                          <svg
                            className="size-[86%] overflow-hidden rounded-full bg-white"
                            viewBox={crop}
                            aria-hidden="true"
                          >
                            <image href={image} width="300" height={imageHeight ?? 169} preserveAspectRatio={imageHeight ? "xMidYMin slice" : "xMidYMid slice"} overflow={imageHeight ? "hidden" : undefined} />
                          </svg>
                        ) : (
                          <img src={image} alt="" className="size-[86%] rounded-full bg-white object-contain p-[3px]" />
                        )}
                      </span>
                      <span className="journey-timeline__label translate-y-1 text-white text-[clamp(11px,1.2vw,12px)] leading-[1.25] text-balance [text-shadow:0_1px_3px_#061930,0_0_6px_#061930] text-center">
                        {shortTimelineLabels[index]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {createPortal(<div
              className="journey-floating-actions fixed right-5 bottom-5 z-[1000] grid gap-[12px]"
              role="group"
              aria-label="Quick contact actions"
            >
              <a
                className="journey-floating-actions__button group/action border-0 cursor-pointer shadow-[0_8px_22px_rgba(8,36,92,0.2)] transition-[transform,box-shadow] duration-180 ease-[ease] hover:[transform:translateY(-3px)] hover:shadow-[0_12px_28px_rgba(8,36,92,0.26)] focus-visible:outline-3 focus-visible:outline-[#25796e] focus-visible:outline-offset-3 relative grid w-[48px] h-[48px] place-items-center rounded-[50%] text-[#fff] journey-floating-actions__button--whatsapp bg-[#25d366] [&_svg]:size-[25px]"
                href="https://wa.me/919187980031"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with KGS on WhatsApp"
              >
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.4-1.7A12.6 12.6 0 1 0 16 3.2Zm0 22.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.8 1 1-3.7-.2-.4A10.4 10.4 0 1 1 16 26.1Zm5.7-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.5 8.5 0 0 1-2.5-1.5 9.3 9.3 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.3 2.3 3.5 5.5 4.8c.8.4 1.5.6 2 .7.8.2 1.6.2 2.2.1.7-.1 1.8-.7 2-1.4s.3-1.3.2-1.4-.3-.2-.6-.4Z"
                  />
                </svg>
                <span
                  className="journey-floating-actions__label"
                  aria-hidden="true"
                >
                  Chat on WhatsApp
                </span>
              </a>
              <div
                className="contact-popover-container relative"
                onPointerEnter={event => {
                  if (event.pointerType === "mouse") handleContactMouseEnter();
                }}
                onPointerLeave={event => {
                  if (event.pointerType === "mouse") handleContactMouseLeave();
                }}
              >
                <button
                  type="button"
                  className="journey-floating-actions__button group/action border-2 border-white/70 cursor-pointer cursor-pointer shadow-[0_8px_22px_rgba(8,36,92,0.2)] transition-[transform,box-shadow] duration-180 ease-[ease] hover:[transform:translateY(-3px)] hover:shadow-[0_12px_28px_rgba(8,36,92,0.26)] focus-visible:outline-3 focus-visible:outline-[#25796e] focus-visible:outline-offset-3 relative grid w-[48px] h-[48px] place-items-center rounded-[50%] text-[#fff] journey-floating-actions__button--contact bg-[#08245c]"
                  ref={contactButtonRef}
                  aria-label="Contact KGS"
                  aria-expanded={contactOpen}
                  onClick={() => setContactOpen(true)}
                >
                  <MessageCircle size={21} aria-hidden="true" />
                  <span
                    className="journey-floating-actions__label"
                    hidden={contactOpen}
                    aria-hidden="true"
                  >
                    Contact KGS
                  </span>
                </button>

                {contactOpen && (
                  <div className="absolute bottom-[calc(100%+12px)] right-0 sm:bottom-0 sm:right-[calc(100%+12px)] w-[min(300px,90vw)] sm:w-[340px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-5 z-[9999] text-[#08245c] text-left animate-in fade-in zoom-in-95 duration-200 pointer-events-auto">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                      <span className="text-[10px] font-bold tracking-widest text-[#0056b3] uppercase">
                        KAIZENTRIX GLOBAL SOLUTIONS
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setContactOpen(false);
                        }}
                        className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-[#08245c] grid place-items-center border-0 cursor-pointer text-base leading-none"
                        aria-label="Close"
                      >
                        ×
                      </button>
                    </div>
                    <h3 className="text-lg font-bold text-[#08245c] m-0 mb-3">Contact KGS</h3>
                    <div className="grid gap-2.5 text-xs text-[#08245c]/85">
                      <p className="m-0 flex flex-col">
                        <span className="text-[10px] font-bold text-[#0056b3] uppercase tracking-wider">Phone</span>
                        <a href="tel:+919187980031" className="font-semibold text-[#08245c] hover:text-[#0056b3]">+91 91879 80031</a>
                      </p>
                      <p className="m-0 flex flex-col">
                        <span className="text-[10px] font-bold text-[#0056b3] uppercase tracking-wider">Email</span>
                        <a href="mailto:enquiry@kaizentrixglobal.com" className="font-semibold text-[#08245c] hover:text-[#0056b3]">enquiry@kaizentrixglobal.com</a>
                      </p>
                      <p className="m-0 flex flex-col">
                        <span className="text-[10px] font-bold text-[#0056b3] uppercase tracking-wider">Address</span>
                        <span className="text-[11px] leading-relaxed text-[#08245c]/80">{globalPresence.address}</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>, document.body)}
          </footer>

          {detailsOpen && (
            <div
              ref={detailsScrimRef}
              data-closing={detailsClosing}
              className={scrimClasses}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeDetails();
              }}
            >
              <aside
                className={panelClasses}
                role="dialog"
                aria-modal="true"
                aria-labelledby="journey-details-title"
              >
                <button
                  className={closeButtonClasses}
                  ref={detailsCloseRef}
                  onClick={closeDetails}
                  aria-label="Close details"
                >
                  ×
                </button>
                <h2 id="journey-details-title" tabIndex={-1}>
                  {activeDetails.title}
                </h2>
                <div
                  className={`journey-details-section m-[0_0_25px]${nextCheckpoint ? "" : " region-directory"}`}
                >
                  {activeCheckpoint.id === 2 && <CompanyGroup />}
                  <DetailItems items={activeDetails.items} />
                </div>
              </aside>
            </div>
          )}
        </main>
      </div>
      <BelowHeroSection setContactOpen={setContactOpen} />
      <DeploymentStoriesSection />
      <FeaturedDeploymentsSection />
      <DeploymentPartnersSection />
      <PresenceSection />
      <SiteFooter />
    </>
  );
}

export default App;

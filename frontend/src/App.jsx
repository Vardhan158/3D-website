import InteractiveGlobe from "./InteractiveGlobe";
import CompanyGroup from "./CompanyGroup";
import { playWalkthrough } from "./walkthrough";
import { SceneEffects, cameraStyle } from "./SceneEffects";
import { useEffect, useRef, useState } from "react";
import {
  Award,
  BrainCircuit,
  Building2,
  CalendarCheck,
  CircleCheck,
  Code2,
  Compass,
  Database,
  Globe,
  Handshake,
  Menu,
  X,
  Mic,
  MessageCircle,
  Server,
  Trophy,
} from "lucide-react";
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
import { AUTOPLAY_SECONDS } from "./config";
import "./App.css";

const HERO_IMAGE = "/images/graduate-journey-hero-corporate.webp";

const navLabels = [
  "HOME",
  "PROGRAMS",
  "ABOUT US",
  "ONLINE-LEARNING",
  "SUCCESS STORIES",
  "NEW BATCHES",
  "NEWS & INSIGHTS",
  "BLOGS",
];

const timelineSteps = [
  { label: "Journey Begins", Icon: Compass },
  { label: "Hire · Train · Deploy", Icon: Handshake },
  { label: "About KGS", Icon: Building2 },
  { label: "Python Full Stack", Icon: Code2 },
  { label: "Java Full Stack", Icon: Server },
  { label: "AI & ML", Icon: BrainCircuit },
  { label: "Data Engineering", Icon: Database },
  { label: "15 Days to Deploy", Icon: CalendarCheck },
  { label: "TechTalk & Life at KGS", Icon: Mic },
  { label: "Hall of Fame", Icon: Trophy },
  { label: "Talent Achievements", Icon: Award },
  { label: "Global Presence", Icon: Globe },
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
    <svg className="service-flow" viewBox="0 0 1672 941" aria-hidden="true">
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
      <g className="java-labels">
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
    <svg className="neural-flow" viewBox="0 0 1672 941" aria-hidden="true">
      <g className="ai-labels" textAnchor="middle" dominantBaseline="central">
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
    <svg className="pipeline-flow" viewBox="0 0 1672 941" aria-hidden="true">
      <g
        className="pipeline-labels"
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
      className="globe-routes absolute inset-0 w-full fill-none stroke-[#fff6cc] [filter:drop-shadow(0_0_4px_#ffb84e)]"
      viewBox="0 0 1672 941"
      aria-hidden="true"
    >
      {globeRoutes.map(([x, y, arc], i) => (
        <g key={x} style={{ "--departure": `${0.55 + i * 0.78}s` }}>
          <path
            className="stroke-[4] stroke-round [stroke-dasharray:0.09_2] [animation:globe-flight_1.25s_ease-in-out_var(--departure)_both]"
            d={`${arc} ${x} ${y}`}
            pathLength="1"
          />
          <circle
            className="stroke-[2] [transform-box:fill-box] [transform-origin:center] [animation:globe-arrival_1s_ease-out_calc(var(--departure)+1s)_both]"
            cx={x}
            cy={y}
            r="8"
          />
        </g>
      ))}
    </svg>
  );
}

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
          <img className="training-scene__image block w-full h-full object-cover object-[66%_38%]" src={src} alt={alt} />
          {motion && (
            <div className="training-effects" data-playing={playing}>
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
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [detailsClosing, setDetailsClosing] = useState(false);
  const detailsScrimRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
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

    const timer = window.setTimeout(() => {
      const nextIndex = (activeSceneIndex + 1) % checkpoints.length;
      autoplayRemainingRef.current = 0;
      autoplayStartedAtRef.current = 0;
      navigateRef.current?.(nextIndex - activeSceneIndex, true);
    }, delay);

    return () => {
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
      <div className="hero-section-wrapper">
        <Navbar
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          navLabels={navLabels}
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
            className="about-kgs relative h-[220vh] bg-[#102958]"
            id="about-kgs"
            aria-label="Checkpoint 3: About KGS"
          >
            <div
              className="about-kgs__stage sticky top-0 w-full h-[100svh] overflow-hidden isolate bg-[#f3f0e4]"
              data-camera=""
              style={cameraStyle(checkpoints[2])}
            >
              <img
                className="about-kgs__fallback absolute inset-0 w-full h-full z-0 object-cover object-center transition-opacity duration-350 ease-in-out"
                src="/images/about-kgs-reception-corporate.webp"
                alt="Inside a bright corporate reception, the graduate looks at a screen as a receptionist welcomes him."
              />
              {activeSceneIndex === 2 && (
                <div className="reception-motion" data-playing={autoplayActive}>
                  <SceneEffects checkpoint={3} />
                </div>
              )}
              <div className="about-kgs__wash absolute inset-0 w-full h-full z-[2] pointer-events-none bg-[linear-gradient(90deg,rgba(255,253,245,0.12),transparent_58%),linear-gradient(0deg,rgba(8,36,92,0.14),transparent_24%)]" />

              <div className="reception-board" data-playing={autoplayActive}>
                <div className="about-screen absolute top-[7%] right-[6.5%] w-[37%] h-[34%] flex flex-col justify-end gap-[clamp(5px,0.8vh,10px)] p-[clamp(10px,1.3vw,20px)] [transform:perspective(1000px)_rotateY(-1deg)_skewY(-1.5deg)] origin-center pointer-events-none z-[3] max-[700px]:top-[8%] max-[700px]:right-[2%] max-[700px]:w-[46%] max-[700px]:h-[25%] max-[700px]:p-[5px] max-[700px]:gap-[4px]">
                  <CompanyGroup />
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
              className="deployment-scene__stage sticky top-0 w-full h-[100svh] overflow-hidden isolate bg-[#f3f0e4]"
              data-camera=""
              style={cameraStyle(checkpoints[7])}
              data-playing={autoplayActive}
            >
              <img
                className="deployment-scene__fallback absolute inset-0 w-full h-full z-0 object-cover object-center transition-opacity duration-350 ease-in-out absolute inset-y-0 right-0 left-auto w-[clamp(100cqw,calc(100cqh*1671/941),175cqw)] aspect-[1671/941] h-auto pointer-events-none"
                src="/images/deployment-readiness-corporate.webp"
                alt="The graduate, wearing his navy blazer and blue ID lanyard, confidently presents on a video call in a bright meeting room."
              />
              <div className="deployment-effects z-[1] absolute inset-y-0 right-0 left-auto w-[clamp(100cqw,calc(100cqh*1671/941),175cqw)] aspect-[1671/941] h-auto pointer-events-none" aria-hidden="true">
                <TrainingIdCard transform="translate(982 649) rotate(-4) scale(1.4)" />
              </div>
              <div className="deployment-effects z-[1] absolute inset-y-0 right-0 left-auto w-[clamp(100cqw,calc(100cqh*1671/941),175cqw)] aspect-[1671/941] h-auto pointer-events-none" aria-hidden="true">
                {activeSceneIndex === 7 && <SceneEffects checkpoint={8} />}
                <svg className="calendar-marks block absolute inset-0 w-full h-full stroke-[#748529] stroke-[4] stroke-round [stroke-dasharray:1] [&_text]:stroke-none [&_text]:fill-white [&_text]:font-bold [&_text]:text-[26px] [&_text]:font-sans [&_>g:not(:last-child)_text]:opacity-0" viewBox="0 0 1671 941">
                  {[
                    [1303, 233],
                    [1345, 228],
                    [1389, 222],
                    [1435, 217],
                    [1483, 211],
                    [1534, 205],
                    [1587, 198],
                    [1303, 276],
                    [1345, 272],
                    [1389, 269],
                    [1435, 264],
                    [1483, 260],
                    [1534, 255],
                    [1587, 251],
                    [1303, 322],
                  ].map(([x, y], i) => (
                    <g key={i} style={{ "--mark-at": `${i * 320}ms` }}>
                      <text
                        transform="translate(1435 159) rotate(-8)"
                        textAnchor="middle"
                      >
                        {15 - i} {i === 14 ? "DAY" : "DAYS"}
                      </text>
                      <g transform={`translate(${x} ${y}) rotate(-4)`}>
                        {/* Cover the ten crosses baked into the calendar photo. */}
                        {i < 10 && (
                          <rect
                            x="-18"
                            y="-18"
                            width="36"
                            height="36"
                            rx="2"
                            stroke="none"
                            fill={
                              [
                                "#e9ddd4",
                                "#e8dcd4",
                                "#e6dad3",
                                "#e4d9d3",
                                "#e2d7d3",
                                "#dfd5d3",
                                "#dcd3d3",
                                "#e9ddd5",
                                "#e8dcd5",
                                "#e6dad4",
                              ][i]
                            }
                          />
                        )}
                        <path pathLength="1" d="M-10 -10L10 10" />
                        <path pathLength="1" d="M10 -10L-10 10" />
                      </g>
                    </g>
                  ))}
                </svg>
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
              className="culture-scene__stage"
              data-camera=""
              style={cameraStyle(checkpoints[8])}
            >
              <img
                className="culture-scene__fallback"
                src="/images/techtalk-friday-corporate.webp"
                alt="The graduate listens with colleagues as a fictional speaker presents at a lively KGS event."
              />
              <div className="talk-art" data-playing={autoplayActive}>
                {activeSceneIndex === 8 && <SceneEffects checkpoint={9} />}
                <svg
                  className="talk-slide"
                  viewBox="0 0 1672 941"
                  aria-hidden="true"
                >
                  <g transform="translate(1192 265) skewY(-5)" fill="#082e62">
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
                        x={99 + i * 8}
                        y={15 - height / 2}
                        width="5"
                        height={height}
                        rx="2.5"
                        fill="#147767"
                        style={{ "--beat": `${420 + i * 47}ms` }}
                      />
                    ))}
                  </g>
                </svg>
              </div>
              <div className="culture-scene__wash" />

              <div className="scene-notes">
                <article className="culture-event-card">
                  <h3>
                    KGS TechTalk Friday
                    <br />
                    <em>&mdash; Insights from Industry</em>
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
                className="fame-scene__fallback"
                src="/images/hall-of-fame-corporate.webp"
                alt="The graduate enters the KGS Hall of Fame. A camera flashes and his portrait joins the talent pool on the right wall."
              />
              <div className="fame-scene__wash" />

              <div className="hall-art">
                {activeSceneIndex === 9 && <SceneEffects checkpoint={10} />}
                <div className="fame-sign">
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
                  <span>KGS Hall of Fame</span>
                </div>
                <svg
                  className="hall-frames"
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
                        i === 11 && row === 0 ? (
                          <path
                            key={y}
                            className="hall-vacancy"
                            d="M1559 384L1592 368V457L1559 467Z"
                          />
                        ) : (
                          <g
                            key={y}
                            transform={`translate(${x + width / 2} ${y}) skewY(${row ? 0 : i < 6 ? 15 : -17})`}
                          >
                            <image
                              href={`/images/hall-of-fame/${String(row * 12 + i + 1).padStart(2, "0")}.jpg`}
                              x={-width / 2}
                              width={width}
                              height={end - y}
                              preserveAspectRatio="xMidYMin slice"
                            />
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
                  className="hall-story"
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
                    className="hall-focus"
                    d="M1080 302V264H1118 M1164 264H1202V302 M1202 349V387H1164 M1118 387H1080V349"
                  />
                  <circle
                    className="hall-flash"
                    cx="1141"
                    cy="325"
                    r="540"
                    fill="url(#hall-flash)"
                  />
                  <g transform="translate(1575.5 419)">
                    <g className="hall-arc">
                      <g className="hall-snapshot">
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
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </section>

          <section
            className="achievement-scene"
            id="talent-achievements"
            aria-label="Checkpoint 11: Talent Achievements"
          >
            <div
              className="achievement-scene__stage"
              data-camera=""
              style={cameraStyle(checkpoints[10])}
              data-playing={autoplayActive}
            >
              <img
                className="achievement-scene__portrait"
                src="/images/deployment-confirmation-corporate.webp"
                alt="The graduate smiles as he reads the project confirmation on his phone."
              />
              {activeSceneIndex === 10 && (
                <div className="assignment-effects" aria-hidden="true">
                  <SceneEffects checkpoint={11} />
                  <svg viewBox="0 0 1672 941" className="phone-alert">
                    <circle cx="970" cy="457" r="50" />
                    <circle cx="970" cy="457" r="50" />
                  </svg>
                </div>
              )}
              <div className="achievement-confirmation">
                <div className="assignment-seal" aria-hidden="true">
                  <CircleCheck strokeWidth={1.5} />
                  {Array.from({ length: 12 }, (_, i) => (
                    <i key={i} style={{ rotate: `${i * 30}deg` }} />
                  ))}
                </div>
                <h2>Deployment confirmed</h2>
              </div>
            </div>
          </section>

          <section
            className="global-scene relative h-[220vh] bg-[#e9f1ee]"
            id="global-presence"
            aria-label="Checkpoint 12: Global Presence"
          >
            <div
              className="global-scene__stage sticky top-0 w-full h-[100svh] overflow-hidden isolate bg-[#e8e5d8]"
              data-camera=""
              style={cameraStyle(checkpoints[11])}
              data-playing={autoplayActive}
            >
              <img
                className="global-scene__fallback absolute inset-0 w-full h-full z-0 object-cover object-center transition-opacity duration-350 ease-in-out"
                src="/images/global-presence-corporate.webp"
                alt="The graduate looks out over a golden-hour skyline as a glowing globe connects India to the world."
              />
              {activeSceneIndex === 11 && (
                <div className="global-effects z-[1] before:content-[''] before:absolute before:z-[3] before:pointer-events-none before:left-[62.7%] before:top-[30%] before:w-[12%] before:aspect-[3/2] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[url('/images/logo-kgs-transparent.png')] before:bg-center before:bg-contain before:bg-no-repeat before:brightness-0 before:invert before:opacity-24">
                  <SceneEffects checkpoint={12} />
                  <GlobeRoutes />
                  <InteractiveGlobe />
                </div>
              )}
              <div className="global-scene__wash absolute inset-0 w-full h-full" />
            </div>
          </section>

          <div className="entrance-doors" aria-hidden="true">
            <div className="entrance-glass">
              <i />
            </div>
            <div className="entrance-glass">
              <i />
            </div>
          </div>
          <div className="entrance-haze" aria-hidden="true" />
          <div className="journey-mobile-scene-space" aria-hidden="true" />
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
              className="journey-caption"
              key={activeCheckpoint.id}
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="journey-caption__header">
                {activeCheckpoint.highlight && (
                  <span className="journey-caption__badge">
                    {activeCheckpoint.highlight}
                  </span>
                )}
              </div>
              <h2>{activeCheckpoint.title}</h2>
              <span>{activeCheckpoint.caption}</span>
              {activeCheckpoint.technologies && (
                <div
                  className="journey-tech-strip"
                  aria-label="Key technologies"
                >
                  {activeCheckpoint.technologies.map((techKey, index) => (
                    <div
                      key={techKey}
                      className="journey-tech-icon"
                      tabIndex={0}
                      title={techNames[techKey] || techKey}
                      aria-label={techNames[techKey] || techKey}
                      style={{ "--i": index }}
                    >
                      <TechLogo id={techKey} size={22} />
                      <span className="journey-tech-icon__tooltip">
                        {techNames[techKey] || techKey}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <button
                className="journey-details-link"
                ref={detailsLinkRef}
                onClick={() => setDetailsOpen(true)}
              >
                {nextCheckpoint
                  ? "Details"
                  : "View regions and contact details"}{" "}
                <span aria-hidden="true">→</span>
              </button>
            </div>
            {nextCheckpoint ? (
              <button
                type="button"
                className="journey-start-button"
                onClick={() => navigateRef.current?.(1, true)}
              >
                {activeSceneIndex === 0
                  ? "Start Your Journey"
                  : `Next: ${nextCheckpoint.title}`}
                <span aria-hidden="true">→</span>
              </button>
            ) : (
              <div className="journey-conversion">
                <button
                  type="button"
                  className="journey-start-button"
                  onClick={() => setContactOpen(true)}
                >
                  Connect with KGS <span aria-hidden="true">→</span>
                </button>
                <a
                  className="journey-start-button journey-start-button--secondary"
                  href="mailto:enquiry@kaizentrixglobal.com?subject=Career%20opportunities%20at%20KGS"
                >
                  Email KGS Careers <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  className="journey-details-link"
                  onClick={() => {
                    setIsPlaying(true);
                    window.scrollTo(0, 0);
                    navigateRef.current?.(-activeSceneIndex, true);
                  }}
                >
                  Replay the journey <span aria-hidden="true">↻</span>
                </button>
              </div>
            )}
          </div>

          <footer
            className="journey-controls"
            inert={detailsOpen || contactOpen}
          >
            <nav className="journey-timeline" aria-label="Journey checkpoints">
              <div
                className="journey-timeline__steps"
                style={{ "--step-count": timelineSteps.length }}
              >
                <div className="journey-timeline__line" aria-hidden="true">
                  <span style={{ transform: `scaleX(${timelineProgress})` }} />
                </div>
                {timelineSteps.map(({ label, Icon }, index) => {
                  const isActive = index === activeSceneIndex;
                  const isDone = index < activeSceneIndex;
                  return (
                    <button
                      key={label}
                      type="button"
                      className={`journey-timeline__step${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`}
                      data-step-index={index}
                      title={label}
                      aria-label={`Go to checkpoint ${index + 1}: ${label}`}
                      aria-current={isActive ? "step" : undefined}
                      onClick={() =>
                        navigateRef.current?.(index - activeSceneIndex, true)
                      }
                    >
                      <span className="journey-timeline__icon">
                        <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="journey-timeline__label">
                        <span className="journey-timeline__label-full">
                          {label}
                        </span>
                        <span className="journey-timeline__label-short">
                          {shortTimelineLabels[index]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>

            <div
              className="journey-floating-actions"
              role="group"
              aria-label="Contact KGS"
            >
              <a
                className="journey-floating-actions__button journey-floating-actions__button--whatsapp"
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
                  WhatsApp
                </span>
              </a>
              <button
                type="button"
                className="journey-floating-actions__button journey-floating-actions__button--contact"
                ref={contactButtonRef}
                aria-label="Contact KGS"
                onClick={() => setContactOpen(true)}
              >
                <MessageCircle size={21} aria-hidden="true" />
                <span
                  className="journey-floating-actions__label"
                  aria-hidden="true"
                >
                  Contact
                </span>
              </button>
            </div>
          </footer>

          {detailsOpen && (
            <div
              ref={detailsScrimRef}
              data-closing={detailsClosing}
              className="journey-details-scrim"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeDetails();
              }}
            >
              <aside
                className="journey-details-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="journey-details-title"
              >
                <button
                  className="journey-details-close"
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
                  className={`journey-details-section${nextCheckpoint ? "" : " region-directory"}`}
                >
                  {activeCheckpoint.id === 2 && <CompanyGroup />}
                  <DetailItems items={activeDetails.items} />
                </div>
              </aside>
            </div>
          )}

          {contactOpen && (
            <div
              className="journey-details-scrim"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeContact();
              }}
            >
              <aside
                className="journey-details-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="journey-contact-title"
              >
                <button
                  className="journey-details-close"
                  ref={contactCloseRef}
                  onClick={closeContact}
                  aria-label="Close contact panel"
                >
                  ×
                </button>
                <span className="journey-details-panel__eyebrow">
                  KAIZENTRIX GLOBAL SOLUTIONS
                </span>
                <h2 id="journey-contact-title">Contact KGS</h2>
                <div className="journey-contact-list">
                  <p>
                    <span>Ph</span>
                    <a href="tel:+919187980031">+91 91879 80031</a>
                  </p>
                  <p>
                    <span>Tel</span>
                    <a href="tel:08023143355">080-2314 3355</a>
                  </p>
                  <p>
                    <span>Email</span>
                    <a href="mailto:enquiry@kaizentrixglobal.com">
                      enquiry@kaizentrixglobal.com
                    </a>
                  </p>
                  <p>
                    <span>Website</span>
                    <a
                      href="https://www.kaizentrixglobal.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      www.kaizentrixglobal.com
                    </a>
                  </p>
                  <p className="journey-contact-list__address">
                    <span>Address</span>
                    <span>
                      100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra
                      Layout, Vijayanagar, Bengaluru 560040
                    </span>
                  </p>
                  <a
                    className="journey-contact-map"
                    href="https://www.google.com/maps/search/?api=1&query=100%2C%20DC%20Complex%2C%2080%20Feet%20Rd%2C%20Nagarbhavi%201st%20Stage%2C%20Chandra%20Layout%2C%20Vijayanagar%2C%20Bengaluru%20560040"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View address on Google Maps ↗
                  </a>
                </div>
              </aside>
            </div>
          )}
        </main>
      </div>
      <BelowHeroSection setContactOpen={setContactOpen} />
      <DeploymentStoriesSection />
      <FeaturedDeploymentsSection />
    </>
  );
}

export default App;

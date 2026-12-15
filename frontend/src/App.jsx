import { playWalkthrough } from "./walkthrough";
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
import { AUTOPLAY_SECONDS } from "./config";
import "./App.css";

const HERO_IMAGE = "/images/graduate-journey-hero-corporate.webp";

const timelineSteps = [
  { label: "Journey Begins", Icon: Compass },
  { label: "About KGS", Icon: Building2 },
  { label: "Hire · Train · Deploy", Icon: Handshake },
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
  "About",
  "HTD",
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

function TrainingScene({ id, label, src, alt }) {
  return (
    <section
      className="training-scene"
      id={id}
      aria-label={label}
    >
      <div className="training-scene__stage">
        <div className="training-scene__art">
          <img className="training-scene__image" src={src} alt={alt} />
        </div>
      </div>
    </section>
  );
}

function App() {
  const [reduceMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [walkerMoving, setWalkerMoving] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [planOpen, setPlanOpen] = useState(false);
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
  const activeSceneDurationSeconds = activeCheckpoint.durationSeconds || AUTOPLAY_SECONDS;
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
        left: timeline.scrollLeft + target.left + target.width / 2
          - viewport.left - viewport.width / 2,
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
  const autoplayActive = isPlaying && !detailsOpen && !contactOpen && !planOpen;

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
      if (detailsOpen || contactOpen || planOpen) return;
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
  }, [detailsOpen, contactOpen, planOpen]);

  const closeDetails = () => {
    restoreDetailsFocusRef.current = true;
    setDetailsOpen(false);
  };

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

  const planDialogRef = useRef(null);

  useEffect(() => {
    const main = document.querySelector(".journey-page");
    if (!main) return;

    const scenes = Array.from(main.querySelectorAll(":scope > section"));
    if (!scenes.length) return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const inputLockMs = 700;
    const initialHash = window.location.hash.replace("#", "");
    let activeIndex = initialHash
      ? Math.max(0, scenes.findIndex((scene) => scene.id === initialHash))
      : 0;
    if (activeIndex < 0) activeIndex = 0;

    let inputLocked = false;
    let lockTimer;
    let transition;
    const doors = main.querySelector(".entrance-doors");
    const cancelTransition = () => {
      transition?.cancel();
      walkthrough.current = null;
    };
    let walkerTimer;

    scenes.forEach((scene, index) => {
      scene.classList.add("journey-scene");
      scene.setAttribute("aria-hidden", index === activeIndex ? "false" : "true");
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
      const shot = checkpointTransitions[(forward ? activeIndex : nextIndex) + 1];
      const motion = forward ? shot.forwardClass : shot.reverseClass;

      activeIndex = nextIndex;
      setActiveSceneIndex(nextIndex);
      if (!reduceMotionRef.current) {
        setWalkerMoving(true);
        window.clearTimeout(walkerTimer);
        walkerTimer = window.setTimeout(() => setWalkerMoving(false), 850);
      }
      main.dataset.activeScene = String(activeIndex);

      if (scenes[nextIndex]?.id) {
        window.history.replaceState(null, "", `#${scenes[nextIndex].id}`);
      }

      const reverse = previous.id === "about-kgs" && next.id === "arrival";
      const walking = reverse || (previous.id === "arrival" && next.id === "about-kgs");
      const interrupted = walking && walkthrough.current;
      const restScale = walking && !interrupted
        ? new DOMMatrix(getComputedStyle(previous.firstElementChild).transform).a
        : 1;
      if (!interrupted) cancelTransition();
      for (const scene of scenes) {
        if (scene !== previous) scene.classList.remove("is-visible", "is-current");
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
          ".journey-controls, .journey-fixed-copy, .journey-details-scrim, .scene-notes, .deployment-gallery",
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
      window.clearTimeout(walkerTimer);
    };
  }, []);

  return (
    <main
      className="journey-page"
      data-reduce-motion={reduceMotion}
      style={{ "--shot-duration": `${AUTOPLAY_SECONDS}s` }}
    >
      <section
        className="journey"
        id="arrival"
        aria-label="Checkpoint 1: Journey Begins"
      >
        <div className="journey__stage">
          <div className="journey__entrance">
            <img
              src={HERO_IMAGE}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              alt="A graduate approaches the glass doors beneath the KGS sign at Kaizentrix Global Solutions."
            />
            {/* Coordinates follow the fascia in the original photograph. */}
            <svg viewBox="0 0 800 450" aria-hidden="true">
              <defs>
                <linearGradient id="kgs-fascia" x2="0" y2="1">
                  <stop stopColor="#183965" />
                  <stop offset="1" stopColor="#061937" />
                </linearGradient>
              </defs>
              <path d="M425 77 L753 30 L755 97 L425 130 Z" fill="url(#kgs-fascia)" />
              <g transform="matrix(1 -.121 .014 1 425 104)" fill="#fffaf0" fontFamily="Arial, sans-serif" fontWeight="900">
                <text x="15" y="14" fontSize="40" textLength="94" lengthAdjust="spacingAndGlyphs">KGS</text>
                <path d="M123 -19 V19" stroke="#ebc587" strokeWidth="2" />
                <text x="139" y="-2" fontSize="19" letterSpacing="2" textLength="173" lengthAdjust="spacingAndGlyphs">KAIZENTRIX</text>
                <text x="140" y="16" fontSize="12" letterSpacing="2" textLength="171" lengthAdjust="spacingAndGlyphs">GLOBAL SOLUTIONS</text>
              </g>
            </svg>
          </div>
          <div className="journey__wash" />
        </div>
      </section>

      <section
        className="about-kgs"
        id="about-kgs"
        aria-label="Checkpoint 2: About KGS"
      >
        <div className="about-kgs__stage">
          <img
            className="about-kgs__fallback"
            src="/images/about-kgs-reception-corporate.webp"
            alt="Inside a bright corporate reception, the graduate looks at a screen as a receptionist welcomes him."
          />
          <div className="about-kgs__wash" />

          <div className="about-screen" aria-label="About KGS highlights">
            <div className="about-screen-card about-screen-card--experience">
              <span className="about-screen-card__number">11+</span>
              <span>years of group technology expertise</span>
            </div>
            <div className="about-screen-card about-screen-card--group">
              <span>InfyStrat</span>
              <i /> <span>StratNex</span>
              <i /> <span>GTV Power</span>
            </div>

          </div>
        </div>
      </section>

      <section
        className="hire-scene"
        id="hire-train-deploy"
        aria-label="Checkpoint 3: Hire, Train and Deploy"
      >
        <div className="hire-scene__stage">
          <img
            className="hire-scene__fallback"
            src="/images/hire-train-deploy-interview-corporate.webp"
            alt="A graduate and recruiter smile across a desk in a bright interview room."
          />
          <div className="hire-scene__wash" />

          <div
            className="roadmap-layer"
            aria-label="Hire, train and deploy journey"
          >
            <div className="roadmap-step roadmap-step--interview">
              <b>01</b>
              <span>Interview</span>
            </div>
            <div className="roadmap-step roadmap-step--hired">
              <b>02</b>
              <span>Selected &amp; Hired ✓</span>
            </div>
            <div className="roadmap-step roadmap-step--training">
              <b>03</b>
              <span>CWDP / CSAP</span>
            </div>
            <div className="roadmap-step roadmap-step--projects">
              <b>04</b>
              <span>Client &amp; In-house Projects</span>
            </div>
            <div
              className="roadmap-step roadmap-step--complete"
              aria-label="Journey complete"
            >
              ✓
            </div>
          </div>
        </div>
      </section>

      <TrainingScene
        id="python-full-stack"
        label="Checkpoint 4: Python Full Stack"
        src="/images/python-full-stack-corporate.webp"
        alt="The graduate, wearing a blue lanyard, works at a laptop in a bright open office."
      />

      <TrainingScene
        id="java-full-stack"
        label="Checkpoint 5: Java Full Stack"
        src="/images/java-full-stack-corporate.webp"
        alt="The graduate collaborates with a colleague on a microservice architecture in a bright engineering office."
      />

      <TrainingScene
        id="ai-ml"
        label="Checkpoint 6: AI and ML"
        src="/images/ai-ml-lab-corporate.webp"
        alt="The graduate reviews a neural network diagram on a glass display."
      />

      <TrainingScene
        id="data-engineering"
        label="Checkpoint 7: Data Engineering"
        src="/images/data-engineering-corporate.webp"
        alt="The graduate explains a data pipeline on a wall display to a mentor in a bright office."
      />

      <section
        className="deployment-scene"
        id="deployment"
        aria-label="Checkpoint 8: 15 Days to Deploy"
      >
        <div className="deployment-scene__stage">
          <img
            className="deployment-scene__fallback"
            src="/images/deployment-readiness-corporate.webp"
            alt="The graduate, wearing his navy blazer and blue ID lanyard, confidently presents on a video call in a bright meeting room."
          />
          <div className="deployment-scene__wash" />

          <div className="scene-notes">
            <div
              className="deployment-countdown"
              aria-label="15 days of preparation"
            >
              <strong>15</strong>
              <span>→ 1 DAY</span>
            </div>

            <ul
              className="deployment-checklist"
              aria-label="Preparation checklist"
            >
              <li className="deployment-check">
                <i>✓</i>
                <span>Communication &amp; meetings</span>
              </li>
              <li className="deployment-check">
                <i>✓</i>
                <span>Workplace readiness</span>
              </li>
              <li className="deployment-check">
                <i>✓</i>
                <span>Resume</span>
              </li>
              <li className="deployment-check">
                <i>✓</i>
                <span>Interview preparation</span>
              </li>
            </ul>

            <button
              className="deployment-plan-button"
              type="button"
              onClick={() => {
                planDialogRef.current?.showModal();
                setPlanOpen(true);
              }}
            >
              VIEW FULL 15-DAY PLAN <span>↗</span>
            </button>
          </div>
        </div>

        <dialog
          className="deployment-plan"
          ref={planDialogRef}
          onClose={() => setPlanOpen(false)}
          aria-labelledby="deployment-plan-title"
        >
          <form method="dialog" className="deployment-plan__close-form">
            <button
              className="deployment-plan__close"
              aria-label="Close 15-day plan"
            >
              ×
            </button>
          </form>
          <span className="journey__kicker">
            <i /> YOUR PREPARATION ROADMAP
          </span>
          <h2 id="deployment-plan-title">The 15-day plan</h2>
          <p className="deployment-plan__note">
            Suggested outline · tailor each day to the role and cohort.
          </p>
          <div className="deployment-plan__grid">
            <section>
              <h3>
                Days 15–12 <span>Communication &amp; meetings</span>
              </h3>
              <ol>
                <li>Set goals and prepare a short introduction.</li>
                <li>Practice active listening and clear responses.</li>
                <li>Join a mock stand-up and share a progress update.</li>
                <li>Rehearse meeting etiquette and follow-ups.</li>
              </ol>
            </section>
            <section>
              <h3>
                Days 11–8 <span>Workplace readiness</span>
              </h3>
              <ol>
                <li>Review workplace expectations and routines.</li>
                <li>Practice collaboration tools and team workflows.</li>
                <li>Work through giving and receiving feedback.</li>
                <li>Prepare for a first week with a new team.</li>
              </ol>
            </section>
            <section>
              <h3>
                Days 7–4 <span>Resume</span>
              </h3>
              <ol>
                <li>List skills, projects, and measurable outcomes.</li>
                <li>Draft a clear, concise resume.</li>
                <li>Practice explaining two project examples.</li>
                <li>Review and tailor the resume for the role.</li>
              </ol>
            </section>
            <section>
              <h3>
                Days 3–1 <span>Interview preparation</span>
              </h3>
              <ol>
                <li>Research the role and prepare questions.</li>
                <li>Complete a mock interview and reflect.</li>
                <li>Confirm logistics and get ready to present.</li>
              </ol>
            </section>
          </div>
        </dialog>
      </section>

      <section
        className="culture-scene"
        id="life-at-kgs"
        aria-label="Checkpoint 9: TechTalk and Life at KGS"
      >
        <div className="culture-scene__stage">
          <img
            className="culture-scene__fallback"
            src="/images/techtalk-friday-corporate.webp"
            alt="The graduate listens with colleagues as a fictional speaker presents at a lively KGS event."
          />
          <div className="culture-scene__wash" />

          <div className="scene-notes">
            <article className="culture-event-card">
              <span className="culture-event-card__eyebrow">
                KGS TECHTALK FRIDAY
              </span>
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
        <div className="fame-scene__stage">
          <img
            className="fame-scene__fallback"
            src="/images/hall-of-fame-corporate.webp"
            alt="The graduate walks in awe through a warm gallery with framed silhouette achievements."
          />
          <div className="fame-scene__wash" />

          <div className="fame-sign">
            KGS <span>Hall of Fame</span>
          </div>

          <div className="deployment-gallery" aria-label="KGS project deployments" role="region">
            {cp10Talent.length ? (
              cp10Talent.map((person) => (
                <article className="deployment-portrait" key={person.name + person.college}>
                  {person.photo ? (
                    <img src={person.photo} alt="" />
                  ) : (
                    <Trophy aria-hidden="true" size={56} />
                  )}
                  <div>
                    <small>Successfully deployed</small>
                    <h2>{person.name}</h2>
                    {person.role && <strong>{person.role}</strong>}
                    <p>{person.college}</p>
                    {person.achievement && <p>{person.achievement}</p>}
                  </div>
                </article>
              ))
            ) : (
              <div className="deployment-dedication">
                <Trophy aria-hidden="true" size={36} />
                <h2>Celebrating our deployed candidates</h2>
                <p>Honouring those who joined project teams through KGS.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        className="achievement-scene"
        id="talent-achievements"
        aria-label="Checkpoint 11: Talent Achievements"
      >
        <div className="achievement-scene__stage">
          <img
            className="achievement-scene__portrait"
            src="/images/deployment-confirmation-corporate.webp"
            alt="The graduate smiles as he reads the project confirmation on his phone."
          />
          <div className="achievement-confirmation">
            <CircleCheck aria-hidden="true" strokeWidth={1.5} />
            <h2>Deployment confirmed</h2>
          </div>
        </div>
      </section>

      <section
        className="global-scene"
        id="global-presence"
        aria-label="Checkpoint 12: Global Presence"
      >
        <div className="global-scene__stage">
          <img
            className="global-scene__fallback"
            src="/images/global-presence-corporate.webp"
            alt="The graduate looks out over a golden-hour skyline as a glowing globe connects India to the world."
          />
          <div className="global-scene__wash" />
        </div>
      </section>

      <div className="entrance-doors" aria-hidden="true">
        <div className="entrance-glass"><i /></div>
        <div className="entrance-glass"><i /></div>
      </div>
      <div className="entrance-haze" aria-hidden="true" />
      <div className="journey-mobile-scene-space" aria-hidden="true" />
      <div
        className={`journey-fixed-copy${nextCheckpoint ? "" : " is-final"}`}
        inert={detailsOpen || contactOpen}
      >
        <span className="journey-fixed-copy__eyebrow">
          HIRE <i>•</i> TRAIN <i>•</i> DEPLOY
        </span>
        <h1>
          Experience the Industry,
          <br />
          Shape Your <em>Future</em>
        </h1>
        <div
          className="journey-caption"
          key={activeCheckpoint.id}
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="journey-caption__header">
            <small>Checkpoint {String(activeCheckpoint.id).padStart(2, "0")} of {checkpoints.length}</small>
            {activeCheckpoint.highlight && (
              <span className="journey-caption__badge">
                {activeCheckpoint.highlight}
              </span>
            )}
          </div>
          <h2>{activeCheckpoint.title}</h2>
          <span>{activeCheckpoint.caption}</span>
          {activeCheckpoint.technologies && (
            <div className="journey-tech-strip" aria-label="Key technologies">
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
            {nextCheckpoint ? "Details" : "View regions and contact details"}{" "}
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
                navigateRef.current?.(-activeSceneIndex, true);
              }}
            >
              Replay the journey <span aria-hidden="true">↻</span>
            </button>
          </div>
        )}
      </div>

      <footer className="journey-controls" inert={detailsOpen || contactOpen}>
        <nav
          className={`journey-timeline${autoplayActive ? " is-playing" : " is-paused"}`}
          aria-label="Journey checkpoints"
        >
          <div
            className="journey-timeline__steps"
            style={{ "--step-count": timelineSteps.length }}
          >
            <div className="journey-timeline__line" aria-hidden="true">
              <span style={{ transform: `scaleX(${timelineProgress})` }} />
            </div>
            <div
              className={`journey-timeline__walker${walkerMoving ? " is-moving" : ""}`}
              style={{
                left: `calc(calc(50% / ${timelineSteps.length}) + ${timelineProgress} * calc(100% - 100% / ${timelineSteps.length}))`,
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
                <circle cx="12" cy="4.5" r="2.5" />
                <path d="M12 7v6M9 19.5l3-6.5 3 6.5M8.5 11l3.5 2 3.5-2" />
              </svg>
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
                  onClick={() => navigateRef.current?.(index - activeSceneIndex, true)}
                >
                  <span className="journey-timeline__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="journey-timeline__icon">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    {isDone && (
                      <span className="journey-timeline__badge" aria-hidden="true">
                        ✓
                      </span>
                    )}
                    {isActive && autoplayActive && (
                      <svg
                        className="journey-timeline__ring"
                        viewBox="0 0 40 40"
                        aria-hidden="true"
                      >
                        <circle
                          cx="20"
                          cy="20"
                          r="18"
                          style={{
                            animationDuration: `${activeSceneDurationSeconds}s`,
                          }}
                        />
                      </svg>
                    )}
                  </span>
                  <span className="journey-timeline__label">
                    <span className="journey-timeline__label-full">{label}</span>
                    <span className="journey-timeline__label-short">
                      {shortTimelineLabels[index]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="journey-floating-actions" role="group" aria-label="Contact KGS">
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
          </a>
          <button
            type="button"
            className="journey-floating-actions__button journey-floating-actions__button--contact"
            ref={contactButtonRef}
            aria-label="Contact KGS"
            onClick={() => setContactOpen(true)}
          >
            <MessageCircle size={21} aria-hidden="true" />
          </button>
        </div>
      </footer>

      {detailsOpen && (
        <div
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
            <span className="journey-details-panel__eyebrow">
              CHECKPOINT {String(activeCheckpoint.id).padStart(2, "0")} / 12
            </span>
            <h2 id="journey-details-title" tabIndex={-1}>
              {activeDetails.title}
            </h2>
            <div className={`journey-details-section${nextCheckpoint ? "" : " region-directory"}`}>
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
  );
}

export default App;

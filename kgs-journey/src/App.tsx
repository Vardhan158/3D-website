import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Brain,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Coffee,
  Compass,
  Database,
  ExternalLink,
  Globe2,
  GraduationCap,
  Handshake,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Mic2,
  Pause,
  PersonStanding,
  Phone,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { checkpoints } from "./content/checkpoints";
import { AUTOPLAY_SECONDS } from "./config";
import { overlays } from "./content/overlays";
import { approvedTalentStories } from "./content/talent";

type Panel = "details" | "contact" | null;
type OverlayItem = (typeof overlays)[number][number];

const iconMap: Record<string, LucideIcon> = {
  Award,
  Brain,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Cloud,
  Code2,
  Coffee,
  Compass,
  Database,
  Globe2,
  GraduationCap,
  Handshake,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Mic2,
  Phone,
  Sparkles,
  Trophy,
};

function BrandMark() {
  return (
    <a
      className="brand"
      href="https://kaizentrixglobal.com/"
      aria-label="Kaizentrix Global Solutions home"
    >
      <span className="brand-mark" aria-hidden="true">
        <span>K</span>
        <i />
      </span>
      <span className="brand-type">
        <strong>KGS</strong>
        <small>KAIZENTRIX GLOBAL SOLUTIONS</small>
      </span>
    </a>
  );
}

function CheckpointOverlay({
  item,
  index,
  reduceMotion,
}: {
  item: OverlayItem;
  index: number;
  reduceMotion: boolean;
}) {
  const Icon = (item.icon && iconMap[item.icon]) || CheckCircle2;
  return (
    <motion.div
      className={`scene-overlay scene-overlay--${item.kind}`}
      style={{ left: `${item.x}%`, top: `${item.y}%` }}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 22,
        delay: reduceMotion ? 0 : Math.min(index * 0.15, 1.2),
      }}
    >
      {item.kind === "bubble" && (
        <span className="overlay-icon">
          <Icon size={14} />
        </span>
      )}
      {item.kind === "check" && (
        <span className="overlay-icon overlay-icon--check">
          <Check size={13} />
        </span>
      )}
      {item.kind === "milestone" && (
        <span className="overlay-icon">
          <Icon size={14} />
        </span>
      )}
      {item.kind === "card" && (
        <span className="overlay-icon">
          <Icon size={14} />
        </span>
      )}
      <span>{item.label}</span>
    </motion.div>
  );
}

function App() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const initialCheckpoint = useMemo(() => {
    const fromUrl = Number(
      new URLSearchParams(window.location.search).get("cp"),
    );
    return Number.isInteger(fromUrl) &&
      fromUrl >= 1 &&
      fromUrl <= checkpoints.length
      ? fromUrl - 1
      : 0;
  }, []);
  const [activeIndex, setActiveIndex] = useState(initialCheckpoint);
  const [isPlaying, setIsPlaying] = useState(() => {
    const previewPaused =
      new URLSearchParams(window.location.search).get("pause") === "1";
    return !shouldReduceMotion && !previewPaused;
  });
  const [timelineHovered, setTimelineHovered] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [loadedScenes, setLoadedScenes] = useState<Set<number>>(
    () => new Set(),
  );
  const timelineRef = useRef<HTMLDivElement>(null);
  const panelTitleRef = useRef<HTMLHeadingElement>(null);
  const activeCheckpoint = checkpoints[activeIndex];
  const approvedStories = approvedTalentStories.filter(
    (story) => story.checkpoint === activeCheckpoint.id,
  );
  const sceneOverlays =
    activeCheckpoint.id === 10 || activeCheckpoint.id === 11
      ? approvedStories.length
        ? approvedStories.map((story, index) => ({
            kind: "card" as const,
            label: story.title || story.name,
            x: 70 + (index % 2) * 12,
            y: 42 + (index % 3) * 10,
            icon: "Award",
          }))
        : overlays[activeCheckpoint.id]
      : overlays[activeCheckpoint.id];
  const hasSceneLoaded = loadedScenes.has(activeCheckpoint.id);
  const progress = activeIndex / (checkpoints.length - 1);
  const ariaMessage = `Checkpoint ${activeCheckpoint.id} of ${checkpoints.length}: ${activeCheckpoint.title}`;
  const floatingIcons = [
    Compass,
    Building2,
    Handshake,
    Code2,
    Coffee,
    Brain,
    Database,
    CalendarDays,
    Mic2,
    Trophy,
    Award,
    Globe2,
  ];

  const goTo = useCallback(
    (index: number) => {
      const nextIndex = (index + checkpoints.length) % checkpoints.length;
      setActiveIndex(nextIndex);
      const strip = timelineRef.current;
      const step = strip?.querySelector<HTMLElement>(
        `[data-step="${nextIndex}"]`,
      );
      if (strip && step) {
        strip.scrollTo({
          left: step.offsetLeft - strip.clientWidth / 2 + step.clientWidth / 2,
          behavior: shouldReduceMotion ? "instant" : "smooth",
        });
      }
    },
    [shouldReduceMotion],
  );

  useEffect(() => {
    if (!isPlaying || panel || timelineHovered || shouldReduceMotion) return;
    const timer = window.setInterval(
      () => setActiveIndex((index) => (index + 1) % checkpoints.length),
      AUTOPLAY_SECONDS * 1000,
    );
    return () => window.clearInterval(timer);
  }, [isPlaying, panel, timelineHovered, shouldReduceMotion]);

  useEffect(() => {
    const preload = (index: number) => {
      const image = new Image();
      image.onload = () =>
        setLoadedScenes((previous) => new Set(previous).add(index + 1));
      image.onerror = () =>
        setLoadedScenes((previous) => new Set(previous).add(index + 1));
      image.src = checkpoints[index].image;
    };
    preload(activeIndex);
    preload((activeIndex + 1) % checkpoints.length);
    preload((activeIndex + 2) % checkpoints.length);
  }, [activeIndex]);

  useEffect(() => {
    if (!panel) return;
    panelTitleRef.current?.focus();
  }, [panel]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && panel) {
        setPanel(null);
        return;
      }
      if (panel || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.closest('button, a, input, textarea, select, [role="dialog"]')
      )
        return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(activeIndex + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, goTo, panel]);

  const startJourney = () => {
    setActiveIndex(0);
    setIsPlaying(true);
  };
  const restartJourney = () => {
    setActiveIndex(0);
    setIsPlaying(true);
  };
  const Icon = iconMap[activeCheckpoint.icon] ?? Compass;

  return (
    <main
      className={`journey-app ${shouldReduceMotion ? "prefers-reduced-motion" : ""}`}
    >
      <section
        className="journey-layout"
        aria-label="Kaizentrix Global Solutions industry experience journey"
      >
        <div className="scene-view">
          <div className="scene-stack" aria-label={activeCheckpoint.alt}>
            {!hasSceneLoaded && (
              <div className="scene-skeleton" aria-hidden="true">
                <span />
                <i />
                <b />
              </div>
            )}
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={activeCheckpoint.id}
                className={`scene-image ${hasSceneLoaded ? "scene-image--loaded" : ""}`}
                src={activeCheckpoint.image}
                alt={activeCheckpoint.alt}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.6,
                  ease: "easeInOut",
                }}
                onLoad={() =>
                  setLoadedScenes((previous) =>
                    new Set(previous).add(activeCheckpoint.id),
                  )
                }
                onError={() =>
                  setLoadedScenes((previous) =>
                    new Set(previous).add(activeCheckpoint.id),
                  )
                }
              />
            </AnimatePresence>
            <div className="scene-wash" aria-hidden="true" />
            <div className="scene-overlays" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`overlay-${activeCheckpoint.id}`}
                  className="scene-overlay-layer"
                  initial={false}
                >
                  {sceneOverlays.map((item, index) => (
                    <CheckpointOverlay
                      key={`${activeCheckpoint.id}-${item.label}`}
                      item={item}
                      index={index}
                      reduceMotion={shouldReduceMotion}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
            <BrandMark />
            <div className="scene-ribbon" aria-live="off">
              <span>{activeCheckpoint.ribbon}</span>
              <i />
            </div>
            <div className="scene-count">
              {String(activeCheckpoint.id).padStart(2, "0")} <span>/</span> 12
            </div>
          </div>

          <div className="hero-copy">
            <div className="hero-copy__eyebrow">
              <span /> HIRE <i>•</i> TRAIN <i>•</i> DEPLOY
            </div>
            <h1>
              Experience the
              <br />
              Industry,
              <br />
              <em>Shape Your Future</em>
            </h1>
            <p className="hero-copy__subtitle">
              A company-led journey that turns emerging talent into
              industry-ready technology professionals.
            </p>
            <div
              className="checkpoint-caption"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="checkpoint-caption__icon">
                <Icon size={17} />
              </div>
              <div className="checkpoint-caption__copy">
                <strong>{activeCheckpoint.title}</strong>
                <span>{activeCheckpoint.caption}</span>
              </div>
              <button
                className="details-link"
                onClick={() => {
                  setIsPlaying(false);
                  setPanel("details");
                }}
                aria-label={`View details for ${activeCheckpoint.title}`}
              >
                Details <ArrowRight size={14} />
              </button>
            </div>
            <div className="hero-actions">
              <button className="start-button" onClick={startJourney}>
                Start Your Journey <ArrowRight size={17} />
              </button>
              <div
                className="playback-controls"
                aria-label="Journey playback controls"
              >
                <button
                  onClick={() => setIsPlaying((playing) => !playing)}
                  aria-label={isPlaying ? "Pause journey" : "Play journey"}
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                </button>
                <button
                  onClick={restartJourney}
                  aria-label="Restart journey"
                  title="Restart"
                >
                  <RotateCcw size={15} />
                </button>
                <span>{isPlaying ? "AUTO PLAY ON" : "PAUSED"}</span>
              </div>
            </div>
            {activeCheckpoint.id === 12 && (
              <div className="global-links" aria-label="Continue exploring KGS">
                <a
                  href="https://kaizentrixglobal.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore KGS <ExternalLink size={12} />
                </a>
                <a
                  href="https://kaizentrixglobal.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore Career Opportunities <ExternalLink size={12} />
                </a>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setPanel("contact");
                  }}
                >
                  Contact Us <ArrowRight size={12} />
                </button>
                <button onClick={restartJourney}>
                  Restart journey <RotateCcw size={12} />
                </button>
              </div>
            )}
          </div>

          <div
            className="scene-nav-arrows"
            aria-label="Previous and next checkpoint"
          >
            <button
              aria-label="Previous checkpoint"
              onClick={() => goTo(activeIndex - 1)}
            >
              <ChevronLeft size={19} />
            </button>
            <button
              aria-label="Next checkpoint"
              onClick={() => goTo(activeIndex + 1)}
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <nav
          className="timeline-card"
          aria-label="Journey checkpoints"
          onMouseEnter={() => setTimelineHovered(true)}
          onMouseLeave={() => setTimelineHovered(false)}
          onFocus={() => setTimelineHovered(true)}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            )
              setTimelineHovered(false);
          }}
        >
          <div className="timeline-heading">
            <span>YOUR JOURNEY</span>
            <span>{activeCheckpoint.id} / 12 CHECKPOINTS</span>
          </div>
          <div className="timeline-steps" ref={timelineRef}>
            <div className="timeline-line" aria-hidden="true">
              <i style={{ transform: `scaleX(${progress})` }} />
            </div>
            <motion.div
              className="timeline-walker"
              aria-hidden="true"
              animate={{ left: `calc(22px + (100% - 44px) * ${progress})` }}
              transition={{ type: "spring", stiffness: 130, damping: 20 }}
            >
              <PersonStanding size={19} />
            </motion.div>
            {checkpoints.map((checkpoint, index) => {
              const StepIcon = floatingIcons[index];
              const active = index === activeIndex;
              const complete = index < activeIndex;
              return (
                <button
                  key={checkpoint.id}
                  data-step={index}
                  className={`timeline-step ${active ? "is-active" : ""} ${complete ? "is-complete" : ""}`}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Checkpoint ${checkpoint.id}: ${checkpoint.title}${active ? ", current checkpoint" : ""}`}
                  onClick={() => goTo(index)}
                >
                  <span className="timeline-icon">
                    <StepIcon size={16} strokeWidth={1.8} />
                  </span>
                  <span className="timeline-label">{checkpoint.title}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="floating-actions">
          <a
            className="whatsapp-button"
            href="https://wa.me/919187980031"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with KGS on WhatsApp"
          >
            <MessageCircle size={18} />
            <span>WhatsApp</span>
          </a>
          <button
            className="contact-button"
            onClick={() => {
              setIsPlaying(false);
              setPanel("contact");
            }}
          >
            <Mail size={16} />
            <span>Contact</span>
          </button>
        </div>
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {ariaMessage}
        </div>
      </section>

      <AnimatePresence>
        {panel && (
          <motion.div
            className="panel-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setPanel(null);
            }}
          >
            <motion.aside
              className="side-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="panel-title"
              initial={shouldReduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <button
                className="panel-close"
                onClick={() => setPanel(null)}
                aria-label="Close panel"
              >
                <X size={20} />
              </button>
              {panel === "details" ? (
                <div className="panel-content">
                  <span className="panel-eyebrow">
                    CHECKPOINT {String(activeCheckpoint.id).padStart(2, "0")} /
                    12
                  </span>
                  <h2 id="panel-title" tabIndex={-1} ref={panelTitleRef}>
                    {activeCheckpoint.title}
                  </h2>
                  <p className="panel-intro">{activeCheckpoint.detailIntro}</p>
                  <div className="panel-rule" />
                  <h3>What you’ll explore</h3>
                  <ul>
                    {activeCheckpoint.detailPoints.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={17} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {activeCheckpoint.id === 10 || activeCheckpoint.id === 11 ? (
                    <p className="consent-note">
                      Stories are shown only with the person’s consent and
                      verified details.
                    </p>
                  ) : null}
                  <button
                    className="panel-next"
                    onClick={() => {
                      setPanel(null);
                      goTo(activeIndex + 1);
                    }}
                  >
                    Next checkpoint <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                <div className="panel-content contact-panel">
                  <span className="panel-eyebrow">LET’S TALK</span>
                  <h2 id="panel-title" tabIndex={-1} ref={panelTitleRef}>
                    Contact KGS
                  </h2>
                  <p className="panel-intro">
                    Connect with the Kaizentrix Global Solutions team to learn
                    more about careers and opportunities.
                  </p>
                  <a
                    className="contact-detail"
                    href="mailto:enquiry@kaizentrixglobal.com"
                  >
                    <span>
                      <Mail size={18} />
                    </span>
                    <div>
                      <small>EMAIL</small>
                      <strong>enquiry@kaizentrixglobal.com</strong>
                    </div>
                    <ExternalLink size={15} />
                  </a>
                  <a className="contact-detail" href="tel:+919187980031">
                    <span>
                      <Phone size={18} />
                    </span>
                    <div>
                      <small>CALL</small>
                      <strong>+91 91879 80031</strong>
                    </div>
                    <ExternalLink size={15} />
                  </a>
                  <div className="contact-detail">
                    <span>
                      <MapPin size={18} />
                    </span>
                    <div>
                      <small>OFFICE</small>
                      <strong>
                        100 DC Complex, Chandra Layout,
                        <br />
                        Vijayanagar, Bengaluru, Karnataka 560056
                      </strong>
                    </div>
                  </div>
                  <a
                    className="panel-next"
                    href="https://kaizentrixglobal.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit KGS website <ArrowRight size={16} />
                  </a>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sr-only" role="status">
        {hasSceneLoaded ? "Scene image loaded" : "Loading scene image"}
      </div>
    </main>
  );
}

export default App;

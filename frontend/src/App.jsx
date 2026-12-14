import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import {
  Award,
  BrainCircuit,
  Building2,
  CalendarCheck,
  Code2,
  Compass,
  Database,
  Footprints,
  Globe,
  Handshake,
  Mic,
  MessageCircle,
  Server,
  Trophy,
} from "lucide-react";
import { checkpoints } from "./content/checkpoints";
import { checkpointDetails } from "./content/details";
import { talentRecords } from "./content/talent";
import { globalPresence } from "./content/global";
import { AUTOPLAY_SECONDS } from "./config";
import "./App.css";

const HERO_IMAGE = "/images/graduate-journey-hero.webp";

gsap.registerPlugin(ScrollTrigger);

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
  "Hire",
  "Python",
  "Java",
  "AI & ML",
  "Data",
  "15 Days",
  "TechTalk",
  "Hall",
  "Talent",
  "Global",
];

function settleSceneAnimation(animation) {
  if (typeof animation?.progress !== "function") return;
  const targets = typeof animation.targets === "function" ? animation.targets() : [];
  const isBackgroundZoom = targets.some((target) => Number.isFinite(target?.value));
  animation.progress(isBackgroundZoom ? 0 : 1);
  if (typeof animation.pause === "function") animation.pause();
}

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

function App() {
  const [reduceMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [walkerMoving, setWalkerMoving] = useState(false);
  const [ribbonTransition, setRibbonTransition] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [playbackEpoch, setPlaybackEpoch] = useState(0);
  const [timelineHovered, setTimelineHovered] = useState(false);
  const [scenesReady, setScenesReady] = useState(false);
  const [talentTab, setTalentTab] = useState("deployed");
  const detailsOpenRef = useRef(false);
  const reduceMotionRef = useRef(reduceMotion);
  const sceneImageReadinessRef = useRef(new WeakMap());
  const detailsLinkRef = useRef(null);
  const detailsCloseRef = useRef(null);
  const restoreDetailsFocusRef = useRef(false);
  const contactButtonRef = useRef(null);
  const contactCloseRef = useRef(null);
  const restoreContactFocusRef = useRef(false);
  const playbackPauseRef = useRef(() => {});
  const autoplayRemainingRef = useRef(AUTOPLAY_SECONDS * 1000);
  const autoplayStartedAtRef = useRef(0);
  const previousRibbonIndexRef = useRef(0);
  const activeCheckpoint = checkpoints[activeSceneIndex];
  const activeDetails = checkpointDetails[activeCheckpoint.id];
  const activeSceneDurationSeconds = AUTOPLAY_SECONDS;
  const verifiedTalent = talentRecords.filter(
    (person) => person.consent && person.verified,
  );
  const cp10Talent = verifiedTalent.filter(
    (person) => person.section === "cp10" && person.status === talentTab,
  );
  const cp11Talent = verifiedTalent.filter(
    (person) => person.section === "cp11",
  );
  const timelineProgress = activeSceneIndex / (timelineSteps.length - 1);
  const timelineWalkerLeft = `${100 / (timelineSteps.length * 2) + timelineProgress * (100 - 100 / timelineSteps.length)}%`;
  useEffect(() => {
    if (!reduceMotion) return;
    document.querySelectorAll(".journey-scene").forEach((scene) => {
      ScrollTrigger.getAll()
        .filter((trigger) => trigger.trigger === scene && trigger.animation)
        .forEach((trigger) => settleSceneAnimation(trigger.animation));
    });
  }, [reduceMotion]);
  useEffect(() => {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    const timeline = document.querySelector(".journey-timeline");
    const step = timeline?.querySelector(
      `[data-step-index="${activeSceneIndex}"]`,
    );
    if (!timeline || !step) return;
    const offset =
      step.getBoundingClientRect().left -
      timeline.getBoundingClientRect().left +
      timeline.scrollLeft;
    timeline.scrollTo({
      left: offset - (timeline.clientWidth + step.clientWidth) / 2,
      behavior: reduceMotionRef.current ? "instant" : "smooth",
    });
  }, [activeSceneIndex]);
  useEffect(() => {
    detailsOpenRef.current = detailsOpen;
  }, [detailsOpen]);

  useEffect(() => {
    playbackPauseRef.current = () => {
      autoplayRemainingRef.current = activeSceneDurationSeconds * 1000;
      autoplayStartedAtRef.current = 0;
      setIsPlaying(false);
    };
  }, [activeSceneDurationSeconds]);

  useEffect(() => {
    autoplayRemainingRef.current = activeSceneDurationSeconds * 1000;
    autoplayStartedAtRef.current = 0;
  }, [activeSceneIndex, activeSceneDurationSeconds]);

  useEffect(() => {
    let cancelled = false;
    const scenes = Array.from(
      document.querySelectorAll(".journey-page > section"),
    );
    const imagePromises = scenes.map((scene) => {
      const image = scene.querySelector("img");
      const readiness = { ready: true, promise: null };
      sceneImageReadinessRef.current.set(scene, readiness);
      if (!image) {
        readiness.promise = Promise.resolve(true);
        return readiness.promise;
      }
      readiness.ready = image.complete;
      readiness.promise = (
        typeof image.decode === "function"
          ? image.decode()
          : new Promise((resolve) => {
              if (image.complete) {
                resolve();
                return;
              }
              image.addEventListener("load", resolve, { once: true });
              image.addEventListener("error", resolve, { once: true });
            })
      )
        .then(() => {
          readiness.ready = true;
          return true;
        })
        .catch(() => {
          readiness.ready = true;
          return true;
        });
      return readiness.promise;
    });
    Promise.all(imagePromises).then(() => {
      if (!cancelled) setScenesReady(true);
    });
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) setScenesReady(true);
    }, 1000);
    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (
      !scenesReady ||
      reduceMotion ||
      !isPlaying ||
      timelineHovered ||
      detailsOpen ||
      contactOpen
    )
      return;
    const delay =
      autoplayRemainingRef.current > 0
        ? autoplayRemainingRef.current
        : activeSceneDurationSeconds * 1000;
    autoplayStartedAtRef.current = performance.now();
    const timer = window.setTimeout(() => {
      const nextSceneIndex = (activeSceneIndex + 1) % checkpoints.length;
      autoplayRemainingRef.current = activeSceneDurationSeconds * 1000;
      autoplayStartedAtRef.current = 0;
      document
        .querySelector(".journey-page")
        ?.dispatchEvent(
          new CustomEvent("journey:navigate", { detail: nextSceneIndex }),
        );
    }, delay);
    return () => {
      window.clearTimeout(timer);
      if (autoplayStartedAtRef.current) {
        const elapsed = performance.now() - autoplayStartedAtRef.current;
        autoplayRemainingRef.current = Math.max(0, delay - elapsed);
        autoplayStartedAtRef.current = 0;
      }
    };
  }, [
    activeSceneIndex,
    activeSceneDurationSeconds,
    contactOpen,
    detailsOpen,
    isPlaying,
    playbackEpoch,
    reduceMotion,
    scenesReady,
    timelineHovered,
  ]);

  useEffect(() => {
    if (reduceMotionRef.current) return;
    setIsPlaying(true);
  }, [scenesReady]);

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
      if (reduceMotionRef.current) return;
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
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      previousRibbonIndexRef.current = activeSceneIndex;
      return undefined;
    }
    const from = previousRibbonIndexRef.current;
    const to = activeSceneIndex;
    if (from === to) return;
    previousRibbonIndexRef.current = to;
    setRibbonTransition({ from, to });
    const timer = window.setTimeout(() => setRibbonTransition(null), 300);
    return () => window.clearTimeout(timer);
  }, [activeSceneIndex, reduceMotion]);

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

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);
  const progressRef = useRef(null);
  const aboutRef = useRef(null);
  const aboutStageRef = useRef(null);
  const aboutCanvasRef = useRef(null);
  const aboutFallbackRef = useRef(null);
  const hireRef = useRef(null);
  const hireStageRef = useRef(null);
  const hireCanvasRef = useRef(null);
  const hireFallbackRef = useRef(null);
  const pythonRef = useRef(null);
  const pythonStageRef = useRef(null);
  const pythonCanvasRef = useRef(null);
  const pythonFallbackRef = useRef(null);
  const javaRef = useRef(null);
  const javaStageRef = useRef(null);
  const javaCanvasRef = useRef(null);
  const javaFallbackRef = useRef(null);
  const aiRef = useRef(null);
  const aiStageRef = useRef(null);
  const aiCanvasRef = useRef(null);
  const aiFallbackRef = useRef(null);
  const dataRef = useRef(null);
  const dataStageRef = useRef(null);
  const dataCanvasRef = useRef(null);
  const dataFallbackRef = useRef(null);
  const deploymentRef = useRef(null);
  const deploymentStageRef = useRef(null);
  const deploymentCanvasRef = useRef(null);
  const deploymentFallbackRef = useRef(null);
  const countdownRef = useRef(null);
  const planDialogRef = useRef(null);
  const cultureRef = useRef(null);
  const cultureStageRef = useRef(null);
  const cultureCanvasRef = useRef(null);
  const cultureFallbackRef = useRef(null);
  const fameRef = useRef(null);
  const fameStageRef = useRef(null);
  const fameCanvasRef = useRef(null);
  const fameFallbackRef = useRef(null);
  const achievementRef = useRef(null);
  const achievementStageRef = useRef(null);
  const achievementCanvasRef = useRef(null);
  const achievementFallbackRef = useRef(null);
  const globalRef = useRef(null);
  const globalStageRef = useRef(null);
  const globalCanvasRef = useRef(null);
  const globalFallbackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;

    const texture = new THREE.TextureLoader().load(
      HERO_IMAGE,
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        const geometry = new THREE.PlaneGeometry(1, 1);
        const material = new THREE.MeshBasicMaterial({
          map: loadedTexture,
          toneMapped: false,
        });
        imagePlane = new THREE.Mesh(geometry, material);
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the graduate journey hero image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);

      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (imagePlane) {
          const width = window.innerWidth;
          const height = window.innerHeight;
          const viewAspect = width / height;
          const coverWidth =
            viewAspect > imageAspect ? width : height * imageAspect;
          const coverHeight =
            viewAspect > imageAspect ? width / imageAspect : height;
          imagePlane.scale.set(
            coverWidth * zoom.value,
            coverHeight * zoom.value,
            1,
          );
          imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
        }
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${(zoom.value - 1) / 0.03})`;
        }
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
        invalidateOnRefresh: true,
      },
    });

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = pythonRef.current;
    const stage = pythonStageRef.current;
    const canvas = pythonCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/python-full-stack.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the Python Full Stack image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const techBubbles = section.querySelectorAll(".tech-bubble");
    const streamRibbon = section.querySelector(".stream-ribbon");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    techBubbles.forEach((bubble, index) => {
      reveal.fromTo(
        bubble,
        { autoAlpha: 0, y: 14, scale: 0.78, rotate: -5 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.13,
          ease: "back.out(1.7)",
        },
        0.06 + index * 0.12,
      );
    });
    if (streamRibbon) {
      reveal.fromTo(
        streamRibbon,
        { autoAlpha: 0, x: -18 },
        { autoAlpha: 1, x: 0, duration: 0.18, ease: "power2.out" },
        0.82,
      );
    }

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = hireRef.current;
    const stage = hireStageRef.current;
    const canvas = hireCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/hire-train-deploy-interview.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the Hire, Train & Deploy image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const milestones = section.querySelectorAll(".roadmap-step");
    const roadmap = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    milestones.forEach((milestone, index) => {
      roadmap.fromTo(
        milestone,
        { autoAlpha: 0, y: 12, scale: 0.92 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.16, ease: "back.out(1.4)" },
        0.08 + index * 0.2,
      );
    });

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      roadmap.scrollTrigger?.kill();
      roadmap.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = aboutRef.current;
    const stage = aboutStageRef.current;
    const canvas = aboutCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;

    const texture = new THREE.TextureLoader().load(
      "/images/about-kgs-reception.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the About KGS reception image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (imagePlane) {
          const width = window.innerWidth;
          const height = window.innerHeight;
          const viewAspect = width / height;
          const coverWidth =
            viewAspect > imageAspect ? width : height * imageAspect;
          const coverHeight =
            viewAspect > imageAspect ? width / imageAspect : height;
          imagePlane.scale.set(
            coverWidth * zoom.value,
            coverHeight * zoom.value,
            1,
          );
        }
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const screenContent = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    screenContent.fromTo(
      ".about-screen-card--experience",
      { autoAlpha: 0, y: 12, scale: 0.97 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.2, ease: "power2.out" },
      0.08,
    );
    screenContent.fromTo(
      ".about-screen-card--group",
      { autoAlpha: 0, y: 12, scale: 0.97 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.2, ease: "power2.out" },
      0.31,
    );
    screenContent.fromTo(
      ".about-services__item",
      { autoAlpha: 0, y: 8, scale: 0.85 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.12,
        stagger: 0.06,
        ease: "back.out(1.5)",
      },
      0.55,
    );

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      screenContent.scrollTrigger?.kill();
      screenContent.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = javaRef.current;
    const stage = javaStageRef.current;
    const canvas = javaCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/java-full-stack.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the Java Full Stack image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const bubbles = section.querySelectorAll(".java-tech-bubble");
    const links = section.querySelectorAll(".architecture-link");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    bubbles.forEach((bubble, index) => {
      reveal.fromTo(
        bubble,
        { autoAlpha: 0, y: 14, scale: 0.78, rotate: -5 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.13,
          ease: "back.out(1.7)",
        },
        0.05 + index * 0.11,
      );
    });
    reveal.fromTo(
      links,
      { strokeDashoffset: 400, opacity: 0.2 },
      {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 0.13,
        stagger: 0.055,
        ease: "none",
      },
      0.34,
    );

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = aiRef.current;
    const stage = aiStageRef.current;
    const canvas = aiCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/ai-ml-lab.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the AI & ML image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const bubbles = section.querySelectorAll(".ai-tech-bubble");
    const nodes = section.querySelectorAll(".neural-pulse-node");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    bubbles.forEach((bubble, index) => {
      reveal.fromTo(
        bubble,
        { autoAlpha: 0, y: 14, scale: 0.78, rotate: -5 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.12,
          ease: "back.out(1.7)",
        },
        0.04 + index * 0.1,
      );
    });
    reveal.fromTo(
      nodes,
      { scale: 0.75, opacity: 0.4 },
      {
        scale: 1.4,
        opacity: 1,
        duration: 0.09,
        stagger: 0.045,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut",
      },
      0.42,
    );

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = dataRef.current;
    const stage = dataStageRef.current;
    const canvas = dataCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/data-engineering.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the Data Engineering image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const bubbles = section.querySelectorAll(".data-tech-bubble");
    const stages = section.querySelectorAll(".pipeline-stage");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    stages.forEach((pipelineStage, index) => {
      reveal.fromTo(
        pipelineStage,
        { autoAlpha: 0.35, scale: 0.92, y: 6 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.15, ease: "back.out(1.5)" },
        0.06 + index * 0.18,
      );
    });
    bubbles.forEach((bubble, index) => {
      reveal.fromTo(
        bubble,
        { autoAlpha: 0, y: 14, scale: 0.78, rotate: -5 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.12,
          ease: "back.out(1.7)",
        },
        0.12 + index * 0.11,
      );
    });

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = deploymentRef.current;
    const stage = deploymentStageRef.current;
    const canvas = deploymentCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/deployment-readiness.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the deployment readiness image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const items = section.querySelectorAll(".deployment-check");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    reveal.fromTo(
      items,
      { autoAlpha: 0, x: -14, scale: 0.98 },
      {
        autoAlpha: 1,
        x: 0,
        scale: 1,
        duration: 0.14,
        stagger: 0.15,
        ease: "power2.out",
      },
      0.2,
    );

    const countdown = { day: 15 };
    const counterTween = gsap.to(countdown, {
      day: 1,
      ease: "none",
      onUpdate: () => {
        if (countdownRef.current)
          countdownRef.current.textContent = String(Math.round(countdown.day));
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      counterTween.scrollTrigger?.kill();
      counterTween.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = cultureRef.current;
    const stage = cultureStageRef.current;
    const canvas = cultureCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/techtalk-friday.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the TechTalk Friday image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const card = section.querySelector(".culture-event-card");
    const chips = section.querySelectorAll(".culture-photo-chip");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    if (card) {
      reveal.fromTo(
        card,
        { autoAlpha: 0, y: 18, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.2, ease: "power2.out" },
        0.12,
      );
    }
    reveal.fromTo(
      chips,
      { autoAlpha: 0, y: 16, scale: 0.96 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.16,
        stagger: 0.13,
        ease: "power2.out",
      },
      0.42,
    );

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = fameRef.current;
    const stage = fameStageRef.current;
    const canvas = fameCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/hall-of-fame.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the Hall of Fame image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const emptyState = section.querySelector(".hall-talent-card--cp10");
    const fameSign = section.querySelector(".fame-sign");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    if (fameSign) {
      reveal.fromTo(
        fameSign,
        { autoAlpha: 0, y: -8 },
        { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" },
        0.12,
      );
    }
    if (emptyState) {
      reveal.fromTo(
        emptyState,
        { autoAlpha: 0, x: -18, scale: 0.97 },
        { autoAlpha: 1, x: 0, scale: 1, duration: 0.2, ease: "power2.out" },
        0.38,
      );
    }

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = achievementRef.current;
    const stage = achievementStageRef.current;
    const canvas = achievementCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/talent-achievement.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the talent achievement image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const offer = section.querySelector(".offer-overlay");
    const deployed = section.querySelector(".deployed-chip");
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    if (offer) {
      reveal.fromTo(
        offer,
        { autoAlpha: 0, y: 18, scale: 0.9, rotate: 2 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.24,
          ease: "back.out(1.5)",
        },
        0.2,
      );
    }
    if (deployed) {
      reveal.fromTo(
        deployed,
        { autoAlpha: 0, x: 20 },
        { autoAlpha: 1, x: 0, duration: 0.18, ease: "power2.out" },
        0.52,
      );
    }

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      reveal.scrollTrigger?.kill();
      reveal.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const section = globalRef.current;
    const stage = globalStageRef.current;
    const canvas = globalCanvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;
    const zoom = { value: 1 };
    let imagePlane = null;
    let imageAspect = 16 / 9;
    const texture = new THREE.TextureLoader().load(
      "/images/global-presence.webp",
      (loadedTexture) => {
        imageAspect = loadedTexture.image.width / loadedTexture.image.height;
        imagePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: loadedTexture,
            toneMapped: false,
          }),
        );
        scene.add(imagePlane);
        stage.classList.add("is-ready");
        resize();
      },
      undefined,
      (error) => {
        console.error("Could not load the Global Presence image.", error);
      },
    );
    texture.colorSpace = THREE.SRGBColorSpace;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const viewAspect = width / height;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      if (imagePlane) {
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      }
    }

    const zoomTween = gsap.to(zoom, {
      value: 1.03,
      ease: "none",
      onUpdate: () => {
        if (!imagePlane) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const viewAspect = width / height;
        const coverWidth =
          viewAspect > imageAspect ? width : height * imageAspect;
        const coverHeight =
          viewAspect > imageAspect ? width / imageAspect : height;
        imagePlane.scale.set(
          coverWidth * zoom.value,
          coverHeight * zoom.value,
          1,
        );
        imagePlane.position.x = width < 700 ? -width * 0.24 : 0;
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });

    const ticker = () => {
      if (section.classList.contains("is-renderable"))
        renderer.render(scene, camera);
    };
    gsap.ticker.add(ticker);
    window.addEventListener("resize", resize);
    resize();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resize);
      zoomTween.scrollTrigger?.kill();
      zoomTween.kill();
      gsap.ticker.remove(ticker);
      texture.dispose();
      imagePlane?.geometry.dispose();
      imagePlane?.material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const main = document.querySelector(".journey-page");
    if (!main) return;

    const scenes = Array.from(main.querySelectorAll(":scope > section"));
    if (!scenes.length) return;

    const inputLockMs = 700;
    let activeIndex = 0;
    let inputLocked = false;
    let lockTimer;
    let finishTimer;
    let walkerTimer;
    let pendingImageNavigation = false;

    const prepareScene = (scene) => {
      gsap.set(scene.querySelectorAll("*"), {
        clearProps: "opacity,visibility,transform",
      });
      ScrollTrigger.getAll()
        .filter((trigger) => trigger.trigger === scene)
        .forEach((trigger) => settleSceneAnimation(trigger.animation));
    };

    scenes.forEach((scene, index) => {
      scene.classList.add("journey-scene");
      scene.setAttribute("aria-hidden", index === 0 ? "false" : "true");
      if (index === 0) {
        scene.classList.add("is-visible", "is-current", "is-renderable");
      }
    });
    main.dataset.activeScene = "0";
    window.scrollTo(0, 0);

    const navigate = (direction, force = false, manual = true) => {
      if (manual) playbackPauseRef.current();
      if (inputLocked && !force) return;
      const nextIndex = Math.max(
        0,
        Math.min(scenes.length - 1, activeIndex + direction),
      );
      if (nextIndex === activeIndex) return;

      if (pendingImageNavigation) return;
      const next = scenes[nextIndex];
      const imageReadiness = sceneImageReadinessRef.current.get(next);
      if (imageReadiness && !imageReadiness.ready) {
        pendingImageNavigation = true;
        imageReadiness.promise.then((ready) => {
          pendingImageNavigation = false;
          if (ready) navigate(nextIndex - activeIndex, true, false);
        });
        return;
      }

      inputLocked = true;
      window.clearTimeout(lockTimer);
      lockTimer = window.setTimeout(() => {
        inputLocked = false;
      }, inputLockMs);

      const previous = scenes[activeIndex];
      activeIndex = nextIndex;
      setActiveSceneIndex(nextIndex);
      if (!reduceMotionRef.current) {
        setWalkerMoving(true);
        window.clearTimeout(walkerTimer);
        walkerTimer = window.setTimeout(() => setWalkerMoving(false), 600);
      }
      main.dataset.activeScene = String(activeIndex);

      next.classList.add("is-visible", "is-current", "is-renderable");
      next.classList.remove("is-leaving");
      next.setAttribute("aria-hidden", "false");
      previous.classList.remove("is-current");
      previous.classList.add("is-leaving");
      previous.setAttribute("aria-hidden", "true");
      prepareScene(next);

      window.clearTimeout(finishTimer);
      const transitionMs = reduceMotionRef.current ? 0 : 600;
      finishTimer = window.setTimeout(() => {
        previous.classList.remove("is-visible", "is-leaving", "is-renderable");
      }, transitionMs);
    };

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
      navigate(nextIndex - activeIndex, true, false);
    };

    let touchStart = null;
    const onTouchStart = (event) => {
      if (!window.matchMedia("(max-width: 768px)").matches) return;
      if (
        event.target.closest?.(
          ".journey-timeline, .journey-fixed-copy, .journey-floating-actions, .journey-details-scrim",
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
    ScrollTrigger.refresh();
    prepareScene(scenes[0]);

    return () => {
      main.removeEventListener("touchstart", onTouchStart);
      main.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      main.removeEventListener("click", onInternalLink);
      main.removeEventListener("journey:navigate", onProgrammaticNavigate);
      window.clearTimeout(lockTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(walkerTimer);
    };
  }, []);

  return (
    <main className="journey-page" data-reduce-motion={reduceMotion}>
      <section
        className="journey"
        id="arrival"
        ref={sectionRef}
        aria-label="Checkpoint 1: Journey Begins"
      >
        <div className="journey__stage" ref={stageRef}>
          <img
            className="journey__fallback"
            ref={fallbackRef}
            src={HERO_IMAGE}
            alt="A graduate with a backpack walks toward the glass entrance of a bright Bengaluru office."
          />
          <canvas
            className="journey__canvas"
            ref={canvasRef}
            aria-hidden="true"
          />
          <div className="journey__wash" />
        </div>
      </section>

      <section
        className="about-kgs"
        id="about-kgs"
        ref={aboutRef}
        aria-label="Checkpoint 2: About KGS"
      >
        <div className="about-kgs__stage" ref={aboutStageRef}>
          <img
            className="about-kgs__fallback"
            ref={aboutFallbackRef}
            src="/images/about-kgs-reception.webp"
            alt="Inside a bright corporate reception, the graduate looks at a screen as a receptionist welcomes him."
          />
          <canvas
            className="about-kgs__canvas"
            ref={aboutCanvasRef}
            aria-hidden="true"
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
            <div className="about-services" aria-label="Six service icons">
              <div className="about-services__item" aria-label="Service one">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 18.5h14a3.5 3.5 0 0 0 .3-7A6.2 6.2 0 0 0 7.5 9a4.8 4.8 0 0 0-2.5 9.5Z" />
                  <path d="m9 14 2 2 4-4" />
                </svg>
              </div>
              <div className="about-services__item" aria-label="Service two">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <path d="M8 9h8M8 13h5M8 17h3" />
                </svg>
              </div>
              <div className="about-services__item" aria-label="Service three">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" />
                  <path d="m9 12 2 2 4-5M12 4v2M20 12h-2M12 20v-2M4 12h2" />
                </svg>
              </div>
              <div className="about-services__item" aria-label="Service four">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 19V9l8-5 8 5v10M8 19v-6h8v6M9 9h.01M15 9h.01" />
                </svg>
              </div>
              <div className="about-services__item" aria-label="Service five">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3 4.5 7v5c0 4.5 3.1 7.6 7.5 9 4.4-1.4 7.5-4.5 7.5-9V7L12 3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="about-services__item" aria-label="Service six">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="hire-scene"
        id="hire-train-deploy"
        ref={hireRef}
        aria-label="Checkpoint 3: Hire, Train and Deploy"
      >
        <div className="hire-scene__stage" ref={hireStageRef}>
          <img
            className="hire-scene__fallback"
            ref={hireFallbackRef}
            src="/images/hire-train-deploy-interview.webp"
            alt="A graduate and recruiter smile across a desk in a bright interview room."
          />
          <canvas
            className="hire-scene__canvas"
            ref={hireCanvasRef}
            aria-hidden="true"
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

      <section
        className="python-scene"
        id="python-full-stack"
        ref={pythonRef}
        aria-label="Checkpoint 4: Python Full Stack"
      >
        <div className="python-scene__stage" ref={pythonStageRef}>
          <img
            className="python-scene__fallback"
            ref={pythonFallbackRef}
            src="/images/python-full-stack.webp"
            alt="The graduate, wearing a blue lanyard, codes happily at a laptop in a bright open office."
          />
          <canvas
            className="python-scene__canvas"
            ref={pythonCanvasRef}
            aria-hidden="true"
          />
          <div className="python-scene__wash" />
<div className="stream-ribbon">
              Stream 1&nbsp;&nbsp; · &nbsp;&nbsp;One of four streams
            </div>

          <div
            className="tech-bubbles"
            aria-label="Technologies: Python, Django, React, REST API, SQL, and Docker"
          >
            <span className="tech-bubble tech-bubble--python">Python</span>
            <span className="tech-bubble tech-bubble--django">Django</span>
            <span className="tech-bubble tech-bubble--react">React</span>
            <span className="tech-bubble tech-bubble--rest">REST API</span>
            <span className="tech-bubble tech-bubble--sql">SQL</span>
            <span className="tech-bubble tech-bubble--docker">Docker</span>
          </div>
        </div>
      </section>

      <section
        className="java-scene"
        id="java-full-stack"
        ref={javaRef}
        aria-label="Checkpoint 5: Java Full Stack"
      >
        <div className="java-scene__stage" ref={javaStageRef}>
          <img
            className="java-scene__fallback"
            ref={javaFallbackRef}
            src="/images/java-full-stack.webp"
            alt="The graduate collaborates with a colleague on a microservice architecture in a bright engineering office."
          />
          <canvas
            className="java-scene__canvas"
            ref={javaCanvasRef}
            aria-hidden="true"
          />
          <div className="java-scene__wash" />

          <div
            className="java-tech-bubbles"
            aria-label="Technologies: Java, Spring Boot, Microservices, MySQL, and Kubernetes"
          >
            <span className="java-tech-bubble java-tech-bubble--java">
              Java
            </span>
            <span className="java-tech-bubble java-tech-bubble--spring">
              Spring Boot
            </span>
            <span className="java-tech-bubble java-tech-bubble--micro">
              Microservices
            </span>
            <span className="java-tech-bubble java-tech-bubble--mysql">
              MySQL
            </span>
            <span className="java-tech-bubble java-tech-bubble--kube">
              Kubernetes
            </span>
          </div>

          <svg
            className="architecture-overlay"
            viewBox="0 0 300 260"
            role="img"
            aria-label="Architecture diagram connections light up in sequence"
          >
            <path
              className="architecture-link"
              d="M150 38 C150 58 48 55 48 91"
            />
            <path className="architecture-link" d="M150 38 L150 91" />
            <path
              className="architecture-link"
              d="M150 38 C150 58 252 55 252 91"
            />
            <path
              className="architecture-link"
              d="M48 113 C48 147 48 151 48 185"
            />
            <path className="architecture-link" d="M150 113 L150 185" />
            <path
              className="architecture-link"
              d="M252 113 C252 147 252 151 252 185"
            />
            <path
              className="architecture-link"
              d="M48 101 C92 132 205 132 252 101"
            />
            <path
              className="architecture-link"
              d="M48 197 C95 228 203 228 252 197"
            />
          </svg>
        </div>
      </section>

      <section
        className="ai-scene"
        id="ai-ml"
        ref={aiRef}
        aria-label="Checkpoint 6: AI and ML"
      >
        <div className="ai-scene__stage" ref={aiStageRef}>
          <img
            className="ai-scene__fallback"
            ref={aiFallbackRef}
            src="/images/ai-ml-lab.webp"
            alt="The graduate looks with wonder at a glowing neural network in an AI lab workspace."
          />
          <canvas
            className="ai-scene__canvas"
            ref={aiCanvasRef}
            aria-hidden="true"
          />
          <div className="ai-scene__wash" />

          <div
            className="ai-tech-bubbles"
            aria-label="Technologies: Python, TensorFlow, PyTorch, LangChain and RAG, AI Agents, and MLOps"
          >
            <span className="ai-tech-bubble ai-tech-bubble--python">
              Python
            </span>
            <span className="ai-tech-bubble ai-tech-bubble--tensorflow">
              TensorFlow
            </span>
            <span className="ai-tech-bubble ai-tech-bubble--pytorch">
              PyTorch
            </span>
            <span className="ai-tech-bubble ai-tech-bubble--langchain">
              LangChain &amp; RAG
            </span>
            <span className="ai-tech-bubble ai-tech-bubble--agents">
              AI Agents
            </span>
            <span className="ai-tech-bubble ai-tech-bubble--mlops">MLOps</span>
          </div>

          <svg
            className="neural-overlay"
            viewBox="0 0 300 260"
            aria-hidden="true"
          >
            <circle className="neural-pulse-node" cx="58" cy="108" r="8" />
            <circle className="neural-pulse-node" cx="58" cy="151" r="8" />
            <circle className="neural-pulse-node" cx="104" cy="74" r="9" />
            <circle className="neural-pulse-node" cx="104" cy="119" r="9" />
            <circle className="neural-pulse-node" cx="104" cy="164" r="9" />
            <circle className="neural-pulse-node" cx="151" cy="49" r="10" />
            <circle className="neural-pulse-node" cx="151" cy="104" r="10" />
            <circle className="neural-pulse-node" cx="151" cy="161" r="10" />
            <circle className="neural-pulse-node" cx="199" cy="79" r="9" />
            <circle className="neural-pulse-node" cx="199" cy="132" r="9" />
            <circle className="neural-pulse-node" cx="246" cy="98" r="8" />
            <circle className="neural-pulse-node" cx="246" cy="151" r="8" />
          </svg>
        </div>
      </section>

      <section
        className="data-scene"
        id="data-engineering"
        ref={dataRef}
        aria-label="Checkpoint 7: Data Engineering"
      >
        <div className="data-scene__stage" ref={dataStageRef}>
          <img
            className="data-scene__fallback"
            ref={dataFallbackRef}
            src="/images/data-engineering.webp"
            alt="The graduate explains a data pipeline on a wall display to a mentor in a bright office."
          />
          <canvas
            className="data-scene__canvas"
            ref={dataCanvasRef}
            aria-hidden="true"
          />
          <div className="data-scene__wash" />

          <div
            className="data-tech-bubbles"
            aria-label="Technologies: SQL, Kafka, Spark, Snowflake, and Power BI"
          >
            <span className="data-tech-bubble data-tech-bubble--sql">SQL</span>
            <span className="data-tech-bubble data-tech-bubble--kafka">
              Kafka
            </span>
            <span className="data-tech-bubble data-tech-bubble--spark">
              Spark
            </span>
            <span className="data-tech-bubble data-tech-bubble--snowflake">
              Snowflake
            </span>
            <span className="data-tech-bubble data-tech-bubble--powerbi">
              Power BI
            </span>
          </div>

          <div
            className="pipeline-stages"
            aria-label="Pipeline: Ingest, Store, Process, Visualise"
          >
            <span className="pipeline-stage pipeline-stage--ingest">
              Ingest
            </span>
            <span className="pipeline-stage pipeline-stage--store">Store</span>
            <span className="pipeline-stage pipeline-stage--process">
              Process
            </span>
            <span className="pipeline-stage pipeline-stage--visualise">
              Visualise
            </span>
          </div>
        </div>
      </section>

      <section
        className="deployment-scene"
        id="deployment"
        ref={deploymentRef}
        aria-label="Checkpoint 8: 15 Days to Deploy"
      >
        <div className="deployment-scene__stage" ref={deploymentStageRef}>
          <img
            className="deployment-scene__fallback"
            ref={deploymentFallbackRef}
            src="/images/deployment-readiness.webp"
            alt="The graduate, now in a white shirt and navy tie, confidently presents on a video call in a bright meeting room."
          />
          <canvas
            className="deployment-scene__canvas"
            ref={deploymentCanvasRef}
            aria-hidden="true"
          />
          <div className="deployment-scene__wash" />

          <div
            className="deployment-countdown"
            aria-label="Countdown from 15 days to 1 day"
          >
            <strong ref={countdownRef}>15</strong>
            <span>→ 1 DAYS</span>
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
            onClick={() => planDialogRef.current?.showModal()}
          >
            VIEW FULL 15-DAY PLAN <span>↗</span>
          </button>
        </div>

        <dialog
          className="deployment-plan"
          ref={planDialogRef}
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
        ref={cultureRef}
        aria-label="Checkpoint 9: TechTalk and Life at KGS"
      >
        <div className="culture-scene__stage" ref={cultureStageRef}>
          <img
            className="culture-scene__fallback"
            ref={cultureFallbackRef}
            src="/images/techtalk-friday.webp"
            alt="The graduate listens with colleagues as a fictional speaker presents at a lively KGS event."
          />
          <canvas
            className="culture-scene__canvas"
            ref={cultureCanvasRef}
            aria-hidden="true"
          />
          <div className="culture-scene__wash" />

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

          <div
            className="culture-photo-chips"
            aria-label="KGS events gallery photo placeholders"
          >
            <article className="culture-photo-chip culture-photo-chip--summit">
              <div className="culture-photo-chip__art">
                <span>PHOTO SLOT</span>
              </div>
              <h3>Bengaluru Tech Summit</h3>
            </article>
            <article className="culture-photo-chip culture-photo-chip--diwali">
              <div className="culture-photo-chip__art">
                <span>PHOTO SLOT</span>
              </div>
              <h3>Diwali @ KGS</h3>
            </article>
            <article className="culture-photo-chip culture-photo-chip--halloween">
              <div className="culture-photo-chip__art">
                <span>PHOTO SLOT</span>
              </div>
              <h3>Halloween</h3>
            </article>
          </div>
        </div>
      </section>

      <section
        className="fame-scene"
        id="hall-of-fame"
        ref={fameRef}
        aria-label="Checkpoint 10: Hall of Fame"
      >
        <div className="fame-scene__stage" ref={fameStageRef}>
          <img
            className="fame-scene__fallback"
            ref={fameFallbackRef}
            src="/images/hall-of-fame.webp"
            alt="The graduate walks in awe through a warm gallery with framed silhouette achievements."
          />
          <canvas
            className="fame-scene__canvas"
            ref={fameCanvasRef}
            aria-hidden="true"
          />
          <div className="fame-scene__wash" />

          <div className="fame-sign">
            KGS <span>Hall of Fame</span>
          </div>

          <article
            className="hall-talent-card hall-talent-card--cp10"
            aria-label="Successfully Deployed Through KGS"
          >
            <h2>Successfully Deployed Through KGS</h2>
            <div
              className="hall-talent-card__tabs"
              role="tablist"
              aria-label="Talent category"
            >
              <button
                type="button"
                role="tab"
                aria-selected={talentTab === "deployed"}
                onClick={() => setTalentTab("deployed")}
              >
                Deployed
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={talentTab === "directHire"}
                onClick={() => setTalentTab("directHire")}
              >
                KGS Direct Hires
              </button>
            </div>
            <div className="hall-talent-card__list" role="tabpanel">
              {cp10Talent.length === 0 ? (
                <p className="hall-talent-card__empty">
                  Your story starts here
                </p>
              ) : (
                cp10Talent.map((person) => (
                  <article
                    className="hall-talent-person"
                    key={`${person.section}-${person.status}-${person.name}`}
                  >
                    {person.photo && <img src={person.photo} alt="" />}
                    <div>
                      <strong>{person.name}</strong>
                      <span>{person.college}</span>
                      {person.showPackage &&
                        person.packageLPA !== undefined && (
                          <span>{person.packageLPA} LPA</span>
                        )}
                    </div>
                  </article>
                ))
              )}
            </div>
          </article>
        </div>
      </section>

      <section
        className="achievement-scene"
        id="talent-achievements"
        ref={achievementRef}
        aria-label="Checkpoint 11: Talent Achievements"
      >
        <div className="achievement-scene__stage" ref={achievementStageRef}>
          <img
            className="achievement-scene__fallback"
            ref={achievementFallbackRef}
            src="/images/talent-achievement.webp"
            alt="The graduate celebrates a new achievement in the Hall of Fame gallery, holding his phone."
          />
          <canvas
            className="achievement-scene__canvas"
            ref={achievementCanvasRef}
            aria-hidden="true"
          />
          <div className="achievement-scene__wash" />
          <article
            className="hall-talent-card hall-talent-card--cp11"
            aria-label="Our Top Talent Pool"
          >
            <h2>Our Top Talent Pool</h2>
            <div className="hall-talent-card__list">
              {cp11Talent.length === 0 ? (
                <p className="hall-talent-card__empty">
                  Your story starts here
                </p>
              ) : (
                cp11Talent.map((person) => (
                  <article
                    className="hall-talent-person"
                    key={`${person.section}-${person.status}-${person.name}`}
                  >
                    {person.photo && <img src={person.photo} alt="" />}
                    <div>
                      <strong>{person.name}</strong>
                      <span>{person.college}</span>
                      {person.showPackage &&
                        person.packageLPA !== undefined && (
                          <span>{person.packageLPA} LPA</span>
                        )}
                    </div>
                  </article>
                ))
              )}
            </div>
          </article>

          <article
            className="offer-overlay"
            aria-label="Illustrative offer letter"
          >
            <span className="offer-overlay__eyebrow">OFFER LETTER</span>
            <div className="offer-overlay__check" aria-hidden="true">
              ✓
            </div>
            <span className="offer-overlay__caption">A new chapter begins</span>
          </article>

          <div className="deployed-chip">
            <span aria-hidden="true">✓</span> Deployed to Client Project
          </div>
        </div>
      </section>

      <section
        className="global-scene"
        id="global-presence"
        ref={globalRef}
        aria-label="Checkpoint 12: Global Presence"
      >
        <div className="global-scene__stage" ref={globalStageRef}>
          <img
            className="global-scene__fallback"
            ref={globalFallbackRef}
            src="/images/global-presence.webp"
            alt="The graduate looks out over a golden-hour skyline as a glowing globe connects India to the world."
          />
          <canvas
            className="global-scene__canvas"
            ref={globalCanvasRef}
            aria-hidden="true"
          />
          <div className="global-scene__wash" />
        </div>
      </section>

      <div className="journey-mobile-scene-space" aria-hidden="true" />
      <div className="journey-top-ribbon" aria-live="polite" aria-atomic="true">
        {!reduceMotion && ribbonTransition ? (
          <>
            <span
              key={`ribbon-out-${ribbonTransition.from}`}
              className="journey-top-ribbon__label is-outgoing"
              aria-hidden="true"
            >
              {timelineSteps[ribbonTransition.from].label}
            </span>
            <span
              key={`ribbon-in-${ribbonTransition.to}`}
              className="journey-top-ribbon__label is-incoming"
            >
              {timelineSteps[ribbonTransition.to].label}
            </span>
          </>
        ) : (
          <span className="journey-top-ribbon__label">
            {timelineSteps[activeSceneIndex].label}
          </span>
        )}
      </div>

      <nav
        className={`journey-timeline${isPlaying && !timelineHovered && !detailsOpen && !contactOpen ? " is-playing" : " is-paused"}`}
        aria-label="Journey checkpoints"
        onMouseEnter={() => setTimelineHovered(true)}
        onMouseLeave={() => setTimelineHovered(false)}
      >
        <div
          className={`journey-mobile-walker${walkerMoving ? " is-moving" : ""}`}
          aria-hidden="true"
        >
          <Footprints size={20} strokeWidth={1.8} />
        </div>
        <div className="journey-timeline__steps">
          <div className="journey-timeline__line" aria-hidden="true">
            <span style={{ transform: `scaleX(${timelineProgress})` }} />
          </div>
          <div
            className={`journey-timeline__walker${walkerMoving ? " is-moving" : ""}`}
            style={{ left: timelineWalkerLeft }}
            aria-hidden="true"
          >
            <Footprints size={20} strokeWidth={1.8} />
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
                aria-label={`Go to checkpoint ${index + 1}: ${label}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => {
                  playbackPauseRef.current();
                  document
                    .querySelector(".journey-page")
                    ?.dispatchEvent(
                      new CustomEvent("journey:navigate", { detail: index }),
                    );
                }}
              >
                <span className="journey-timeline__icon">
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  {isActive && isPlaying && (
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

      <div className="journey-floating-actions" aria-label="Contact KGS">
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

      <div
        className={`journey-fixed-copy${activeSceneIndex === checkpoints.length - 1 ? " is-final" : ""}`}
      >
        <span className="journey-fixed-copy__eyebrow">
          HIRE <i>•</i> TRAIN <i>•</i> DEPLOY
        </span>
        <h1>
          Experience the Industry,
          <br />
          Shape Your <em>Future</em>
        </h1>
        <p className="journey-fixed-copy__subtitle">
          A company-led journey that turns emerging talent into industry-ready
          technology professionals.
        </p>
        <div
          className="journey-caption"
          key={activeCheckpoint.id}
          aria-live="polite"
          aria-atomic="true"
        >
          <strong>{activeCheckpoint.title}</strong>
          <span>{activeCheckpoint.caption}</span>
          <button
            className="journey-details-link"
            ref={detailsLinkRef}
            onClick={() => setDetailsOpen(true)}
          >
            Details <span aria-hidden="true">→</span>
          </button>
        </div>
        {activeSceneIndex === checkpoints.length - 1 ? (
          <section
            className="journey-final-card"
            aria-label="Our Global Presence and contact information"
          >
            <div className="global-presence-card journey-final-card__presence">
              <span className="global-presence-card__eyebrow">
                OUR GLOBAL PRESENCE
              </span>
              <strong>Continuous Innovation, Global Impact</strong>
            </div>
            <div
              className="global-regions journey-final-card__regions"
              aria-label="17 global regions"
            >
              <div className="global-regions__heading">
                <span>ORIGIN: {globalPresence.origin} · 17 REGIONS</span>
              </div>
              <div className="global-regions__grid">
                {globalPresence.regions.map((region) => (
                  <span className="global-region-chip" key={region}>
                    {region}
                  </span>
                ))}
              </div>
            </div>
            <div
              className="journey-final-card__contact-details"
              aria-label="KGS contact details"
            >
              <a href="tel:+919187980031">Ph +91 91879 80031</a>
              <a href="tel:08023143355">Tel 080-2314 3355</a>
              <a href="mailto:enquiry@kaizentrixglobal.com">
                enquiry@kaizentrixglobal.com
              </a>
              <a
                href="https://www.kaizentrixglobal.com"
                target="_blank"
                rel="noreferrer"
              >
                www.kaizentrixglobal.com
              </a>
            </div>
            <div
              className="journey-final-card__actions"
              aria-label="Journey actions"
            >
              <a
                className="journey-final-action is-primary"
                href="https://www.kaizentrixglobal.com"
                target="_blank"
                rel="noreferrer"
              >
                Explore KGS <span aria-hidden="true">↗</span>
              </a>
              <button
                className="journey-final-action"
                type="button"
                onClick={() => {
                  playbackPauseRef.current();
                  document
                    .querySelector(".journey-page")
                    ?.dispatchEvent(
                      new CustomEvent("journey:navigate", { detail: 2 }),
                    );
                }}
              >
                Explore Career Opportunities <span aria-hidden="true">→</span>
              </button>
              <button
                className="journey-final-action"
                type="button"
                onClick={() => setContactOpen(true)}
              >
                Contact Us <span aria-hidden="true">→</span>
              </button>
              <button
                className="journey-final-action"
                type="button"
                aria-label={
                  reduceMotion ? "Restart journey" : "Restart journey and play"
                }
                onClick={() => {
                  autoplayRemainingRef.current = AUTOPLAY_SECONDS * 1000;
                  setPlaybackEpoch((epoch) => epoch + 1);
                  setIsPlaying(!reduceMotion);
                  document
                    .querySelector(".journey-page")
                    ?.dispatchEvent(
                      new CustomEvent("journey:navigate", { detail: 0 }),
                    );
                }}
              >
                Restart journey <span aria-hidden="true">↻</span>
              </button>
            </div>
          </section>
        ) : (
          <button
            className="journey-start-button"
            onClick={() => {
              autoplayRemainingRef.current = AUTOPLAY_SECONDS * 1000;
              setPlaybackEpoch((epoch) => epoch + 1);
              setIsPlaying(!reduceMotion);
              document
                .querySelector(".journey-page")
                ?.dispatchEvent(
                  new CustomEvent("journey:navigate", { detail: 0 }),
                );
            }}
          >
            Start Your Journey <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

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
            <div className="journey-details-section">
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

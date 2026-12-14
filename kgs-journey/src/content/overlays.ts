export type OverlayKind = "bubble" | "card" | "chip" | "check" | "milestone";
export type SceneOverlay = {
  kind: OverlayKind;
  label: string;
  x: number;
  y: number;
  icon?: string;
};

export const overlays: Record<number, SceneOverlay[]> = {
  1: [
    {
      kind: "chip",
      label: "Your next chapter starts here",
      x: 70,
      y: 77,
      icon: "Compass",
    },
  ],
  2: [
    {
      kind: "card",
      label: "11+ years of group technology expertise",
      x: 71,
      y: 29,
      icon: "Sparkles",
    },
    { kind: "chip", label: "InfyStrat · StratNex · GTV Power", x: 72, y: 43 },
    { kind: "bubble", label: "Cloud", x: 84, y: 59, icon: "Cloud" },
    { kind: "bubble", label: "Data", x: 70, y: 68, icon: "Database" },
    { kind: "bubble", label: "AI", x: 90, y: 71, icon: "Brain" },
  ],
  3: [
    {
      kind: "milestone",
      label: "Interview",
      x: 69,
      y: 34,
      icon: "MessagesSquare",
    },
    {
      kind: "milestone",
      label: "Selected & Hired",
      x: 81,
      y: 44,
      icon: "Check",
    },
    {
      kind: "milestone",
      label: "CWDP / CSAP",
      x: 70,
      y: 56,
      icon: "GraduationCap",
    },
    {
      kind: "milestone",
      label: "Client & In-house Projects",
      x: 84,
      y: 68,
      icon: "BriefcaseBusiness",
    },
  ],
  4: ["Python", "Django", "React", "REST API", "SQL", "Docker"].map(
    (label, index) => ({
      kind: "bubble",
      label,
      x: [70, 85, 75, 90, 67, 84][index],
      y: [32, 39, 51, 61, 69, 78][index],
    }),
  ),
  5: ["Java", "Spring Boot", "Microservices", "MySQL", "Kubernetes"].map(
    (label, index) => ({
      kind: "bubble",
      label,
      x: [70, 85, 74, 89, 78][index],
      y: [34, 43, 55, 65, 77][index],
    }),
  ),
  6: [
    "Python",
    "TensorFlow",
    "PyTorch",
    "LangChain & RAG",
    "AI Agents",
    "MLOps",
  ].map((label, index) => ({
    kind: "bubble",
    label,
    x: [70, 86, 75, 90, 68, 83][index],
    y: [31, 41, 52, 61, 70, 79][index],
  })),
  7: [
    { kind: "milestone", label: "Ingest", x: 65, y: 34 },
    { kind: "milestone", label: "Store", x: 74, y: 44 },
    { kind: "milestone", label: "Process", x: 83, y: 54 },
    { kind: "milestone", label: "Visualise", x: 90, y: 65 },
    ...["SQL", "Kafka", "Spark", "Snowflake", "Power BI"].map(
      (label, index) => ({
        kind: "chip" as const,
        label,
        x: [67, 76, 84, 69, 82][index],
        y: [77, 82, 76, 90, 90][index],
      }),
    ),
  ],
  8: [
    { kind: "card", label: "15 → 1 days", x: 75, y: 30, icon: "CalendarDays" },
    { kind: "check", label: "Communication & meetings", x: 72, y: 44 },
    { kind: "check", label: "Workplace readiness", x: 83, y: 53 },
    { kind: "check", label: "Resume", x: 73, y: 63 },
    { kind: "check", label: "Interview preparation", x: 83, y: 72 },
  ],
  9: [
    {
      kind: "card",
      label: "KGS TechTalk Friday — Insights from Industry",
      x: 70,
      y: 29,
      icon: "Mic2",
    },
    { kind: "chip", label: "Bengaluru Tech Summit", x: 75, y: 63 },
    { kind: "chip", label: "Diwali @ KGS", x: 87, y: 72 },
    { kind: "chip", label: "Halloween", x: 69, y: 80 },
  ],
  10: [
    {
      kind: "card",
      label: "Your story starts here",
      x: 73,
      y: 45,
      icon: "Trophy",
    },
  ],
  11: [
    {
      kind: "card",
      label: "Your story starts here",
      x: 72,
      y: 43,
      icon: "Award",
    },
  ],
  12: [
    {
      kind: "card",
      label: "Our Global Presence",
      x: 73,
      y: 29,
      icon: "Globe2",
    },
    ...Array.from({ length: 17 }, (_, index) => ({
      kind: "chip" as const,
      label: `Region ${String(index + 1).padStart(2, "0")}`,
      x: 65 + (index % 5) * 5.7,
      y: 48 + Math.floor(index / 5) * 7,
    })),
  ],
};

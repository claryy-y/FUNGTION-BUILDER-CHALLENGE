// ===============================
// Mission Type
// ===============================

export interface Mission {
  id: string;
  text: string;
  allowedTemplates?: string[];
}

// ===============================
// Linear Function Missions
// ===============================

const linearMissions: Mission[] = [
  {
    id: "lin_1",
    text: "Create a strictly increasing function on ℝ.",
    allowedTemplates: ["linear"],
  },
  {
    id: "lin_2",
    text: "Create a strictly decreasing function on ℝ.",
    allowedTemplates: ["linear"],
  },
  {
    id: "lin_3",
    text: "Create a bijective function on ℝ.",
    allowedTemplates: ["linear"],
  },
  {
    id: "lin_4",
    text: "Create a function that passes through the origin.",
    allowedTemplates: ["linear"],
  },
  {
    id: "lin_5",
    text: "Create a function with negative slope and positive y-intercept.",
    allowedTemplates: ["linear"],
  },
];

// ===============================
// Quadratic Function Missions
// ===============================

const quadraticMissions: Mission[] = [
  {
    id: "quad_1",
    text: "Create an even function.",
    allowedTemplates: ["quadratic"],
  },
  {
    id: "quad_2",
    text: "Create a function that opens upward.",
    allowedTemplates: ["quadratic"],
  },
  {
    id: "quad_3",
    text: "Create a function that opens downward.",
    allowedTemplates: ["quadratic"],
  },
  {
    id: "quad_4",
    text: "Create a function with vertex at the origin.",
    allowedTemplates: ["quadratic"],
  },
  {
    id: "quad_5",
    text: "Create a function that is not injective on ℝ.",
    allowedTemplates: ["quadratic"],
  },
];

// ===============================
// Cubic Function Missions
// ===============================

const cubicMissions: Mission[] = [
  {
    id: "cub_1",
    text: "Create an odd function.",
    allowedTemplates: ["cubic"],
  },
  {
    id: "cub_2",
    text: "Create a strictly increasing function on ℝ.",
    allowedTemplates: ["cubic"],
  },
  {
    id: "cub_3",
    text: "Create a strictly decreasing function on ℝ.",
    allowedTemplates: ["cubic"],
  },
  {
    id: "cub_4",
    text: "Create a function that passes through the origin.",
    allowedTemplates: ["cubic"],
  },
  {
    id: "cub_5",
    text: "Create a function that is bijective on ℝ.",
    allowedTemplates: ["cubic"],
  },
];

// ===============================
// Sine Function Missions
// ===============================

const sineMissions: Mission[] = [
  {
    id: "sin_1",
    text: "Create an odd function.",
    allowedTemplates: ["sine"],
  },
  {
    id: "sin_2",
    text: "Create a periodic function.",
    allowedTemplates: ["sine"],
  },
  {
    id: "sin_3",
    text: "Create a function with period π.",
    allowedTemplates: ["sine"],
  },
  {
    id: "sin_4",
    text: "Create a function that is not injective on ℝ.",
    allowedTemplates: ["sine"],
  },
  {
    id: "sin_5",
    text: "Create a function with higher frequency than sin(x).",
    allowedTemplates: ["sine"],
  },
];

// ===============================
// Exponential Function Missions
// ===============================

const exponentialMissions: Mission[] = [
  {
    id: "exp_1",
    text: "Create a strictly increasing function.",
    allowedTemplates: ["exponential"],
  },
  {
    id: "exp_2",
    text: "Create a strictly decreasing function.",
    allowedTemplates: ["exponential"],
  },
  {
    id: "exp_3",
    text: "Create an injective function.",
    allowedTemplates: ["exponential"],
  },
  {
    id: "exp_4",
    text: "Create a bijective function from ℝ to (0, ∞).",
    allowedTemplates: ["exponential"],
  },
  {
    id: "exp_5",
    text: "Create a function that passes through (0, 1).",
    allowedTemplates: ["exponential"],
  },
];

// ===============================
// All Missions Combined
// ===============================

export const missions: Mission[] = [
  ...linearMissions,
  ...quadraticMissions,
  ...cubicMissions,
  ...sineMissions,
  ...exponentialMissions,
];

// ===============================
// Get Random Mission
// ===============================

export function getRandomMission(): Mission {
  const randomIndex = Math.floor(Math.random() * missions.length);
  return missions[randomIndex];
}

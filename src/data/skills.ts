export type SkillLevel = "Intermediate" | "Basic";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  label: string;
  caption: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    caption: "Where most of my practice time goes.",
    skills: [
      { name: "C", level: "Intermediate" },
      { name: "C++", level: "Intermediate" },
      { name: "Python", level: "Intermediate" },
      { name: "Java", level: "Intermediate" },
    ],
  },
  {
    id: "web",
    label: "Web fundamentals",
    caption: "Enough to build and ship the front end of a project.",
    skills: [
      { name: "HTML", level: "Basic" },
      { name: "CSS", level: "Basic" },
      { name: "JavaScript", level: "Basic" },
    ],
  },
];

export const skillFootnote =
  "Levels are my own description of where I am today — not benchmark scores. They will move as I keep building.";

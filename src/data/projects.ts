export type ProjectStatus = "Completed" | "Ongoing research" | "In progress" | "Experimental";
export type VisualKind = "splitspace" | "btcognitive" | "excerpt" | "foresight";

export interface ProjectDetail {
  label: string;
  text: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  status: ProjectStatus;
  visual: VisualKind;
  summary: string;
  details: ProjectDetail[];
  tech: string[];
  note?: string;
  links: { label: string; href: string; kind: "repo" | "demo" }[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "splitspace",
    index: "01",
    name: "SplitSpace",
    status: "Completed",
    visual: "splitspace",
    summary:
      "A group expense-splitting app built around a problem I kept running into while travelling: working out who owes what once the trip is over.",
    details: [
      {
        label: "The problem",
        text: "Shared costs on a trip turn into a mess of notes, screenshots and mental arithmetic. SplitSpace exists to make the settling-up part quiet and quick.",
      },
      {
        label: "The build",
        text: "A web application for recording shared expenses and settling balances, built with Next.js, React, Tailwind CSS, Framer Motion and Firebase.",
      },
      {
        label: "Where it stands",
        text: "Completed. The live application is linked from the repository README, alongside the source.",
      },
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Firebase"],
    links: [
      { label: "Repository", href: "https://github.com/ashishlabs-23/splitspace", kind: "repo" },
      { label: "Live app", href: "https://splitspace-9d28f.web.app", kind: "demo" },
    ],
    featured: true,
  },
  {
    id: "btcognitive",
    index: "02",
    name: "BTCognitive",
    status: "Ongoing research",
    visual: "btcognitive",
    summary:
      "A research terminal for studying BTC/USD market risk: forecasting the next event or movement, and testing strategy ideas with entry, take-profit and stop-loss rules.",
    details: [
      {
        label: "The question",
        text: "Can a model say anything useful about what BTC/USD does next — and can a strategy built on that survive an honest test?",
      },
      {
        label: "The approach",
        text: "Market data analysis and model experiments inside a research terminal, with strategy-based backtests for entries, take-profit and stop-loss levels.",
      },
      {
        label: "What the research showed",
        text: "One evaluated strategy failed its economic hurdle. That result is part of the work and stays in the record — the project is about learning, not about claiming a winning system.",
      },
    ],
    tech: ["BTC/USD", "Machine learning", "Strategy backtesting"],
    note: "Research and learning only. No broker connection, no order execution, no financial advice.",
    links: [
      {
        label: "Repository",
        href: "https://github.com/ashishlabs-23/bitcoin-prediction-lab",
        kind: "repo",
      },
    ],
    featured: true,
  },
  {
    id: "excerpt",
    index: "03",
    name: "Excerpt",
    status: "In progress",
    visual: "excerpt",
    summary:
      "A tool for pulling short, usable clips out of longer material. Generating clips works today; the rest of the idea is on hold.",
    details: [
      {
        label: "The idea",
        text: "Long recordings are full of small moments worth keeping. Excerpt is about finding them and cutting them out without a manual editing pass.",
      },
      {
        label: "What works now",
        text: "Clip generation is implemented and working. The remaining features are paused while I focus on other work.",
      },
    ],
    tech: ["Clip generation"],
    links: [
      { label: "Repository", href: "https://github.com/ashishlabs-23/Excerpt", kind: "repo" },
    ],
    featured: true,
  },
  {
    id: "foresight",
    index: "04",
    name: "Foresight",
    status: "Experimental",
    visual: "foresight",
    summary:
      "A small experiment made for fun while learning model training and algorithms — a place to try ideas without the pressure of shipping a product.",
    details: [],
    tech: ["Model training", "Algorithms"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/ashishlabs-23/foresight_release",
        kind: "repo",
      },
    ],
    featured: false,
  },
];

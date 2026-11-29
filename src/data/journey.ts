export interface Milestone {
  id: string;
  marker: string;
  title: string;
  body: string;
  tags?: string[];
  /** The open-ended closing node of the timeline. */
  open?: boolean;
}

export const milestones: Milestone[] = [
  {
    id: "spark",
    marker: "Childhood",
    title: "The first spark",
    body: "A computer sat at home long before I knew what to do with it. My mother was a computer instructor, so the machine was part of ordinary life — something to open, poke at and wonder about. That quiet familiarity is where the curiosity started.",
  },
  {
    id: "school",
    marker: "2012 — 2022",
    title: "School years in Kollegal",
    body: "At Nisarga Vidyanikethana English Medium School, mathematics was the subject I looked forward to. Outside class there was drawing, cricket at the ground nearby with friends, and Western / free-style dance classes at a dedicated academy, where I took part in around five or six competitions.",
    tags: ["Mathematics", "Drawing", "Cricket", "Dance"],
  },
  {
    id: "puc",
    marker: "2022 — 2024",
    title: "Two years in a hostel at PU",
    body: "At Srirangapatna Cambridge PU College I lived in the hostel, and that routine quietly took over the rest of my life. Dance and most of the other activities I had filled my time with at school stopped there. I was working towards a medical seat; I did not get one, but KCET brought me to RNSIT for Computer Science instead. Badminton started in those two years and stayed with me.",
    tags: ["Srirangapatna Cambridge PU", "Hostel", "KCET", "Badminton"],
  },
  {
    id: "choice",
    marker: "Before college",
    title: "Choosing Computer Science",
    body: "The degree I was aiming for was medicine, and that seat did not come. What came instead was Computer Science at RNSIT through KCET — a route I had not drawn for myself, and one that led back to the computer at home anyway.",
  },
  {
    id: "return",
    marker: "First to third year",
    title: "Trying, pausing, returning",
    body: "I joined hackathons from my first year, including SIH, and some of them were genuinely hard. I stepped back for a while, kept learning, and came back to hackathons in my third year with more code behind me.",
  },
  {
    id: "now",
    marker: "Present",
    title: "Third year, fifth semester",
    body: "At RNS Institute of Technology I am building: SplitSpace, BTCognitive and Excerpt. I have attended workshops on Git and GitHub and on Generative AI, and a project has been submitted to the SIH portal this cycle — the results are still pending.",
    tags: ["SplitSpace", "BTCognitive", "Excerpt"],
  },
  {
    id: "next",
    marker: "Next",
    title: "Still exploring. Still building.",
    body: "No fixed specialisation yet, and no rush to invent one. The plan is to keep following curiosity and shipping things that actually work.",
    open: true,
  },
];

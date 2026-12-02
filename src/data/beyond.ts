export type BeyondIcon =
  | "travel"
  | "cricket"
  | "badminton"
  | "drawing"
  | "mathematics"
  | "dance";

export interface BeyondItem {
  id: BeyondIcon;
  title: string;
  body: string;
}

export const beyondCode: BeyondItem[] = [
  {
    id: "travel",
    title: "Travel",
    body: "I have travelled across much of South India, and also visited Maharashtra and Goa. Seeing new places keeps me curious: I enjoy meeting people, listening to how they see the world, and finding the next place I want to explore.",
  },
  {
    id: "cricket",
    title: "Cricket",
    body: "Evenings at the ground near school with friends, and much of my free time spent there. Still the easiest way to lose track of an afternoon.",
  },
  {
    id: "badminton",
    title: "Badminton",
    body: "Started during the two PU years in the hostel, when the routine left room for very little else. It is the activity from that time that stayed.",
  },
  {
    id: "drawing",
    title: "Drawing",
    body: "Where I learned to slow down and look properly at things. School notebooks were never entirely safe.",
  },
  {
    id: "mathematics",
    title: "Mathematics",
    body: "My favourite subject at school. The habit of working a problem until it makes sense stayed with me and shows up in how I approach code.",
  },
  {
    id: "dance",
    title: "Dance",
    body: "Western / free-style dance, learned through classes at a dedicated academy. I took part in around five or six competitions — participation, and the certificates that came with it, is what I can claim. It stopped during the PU years, when hostel life took over the schedule, and I have not been practising regularly for a while.",
  },
];

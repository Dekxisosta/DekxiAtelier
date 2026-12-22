import type { Tab } from "./tabs";

/** The three main sections, in page order: the masthead and the contents list read from here. */
export const SECTIONS: readonly { tab: Tab; label: string; jp: string; dek: string }[] = [
  { tab: "commissions", label: "Commissions", jp: "依頼", dek: "Illustration work: what I draw, prices and how to order." },
  { tab: "projects",    label: "Projects",    jp: "制作", dek: "Things I build, from games to websites." },
  { tab: "gallery",     label: "Gallery",     jp: "画廊", dek: "Finished pieces and sketches." },
];



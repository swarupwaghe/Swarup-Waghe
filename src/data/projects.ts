export interface ProjectChapter {
  id: string;
  step: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  contributionLabel: string;
  contributionText: string;
  team?: string[];
  liveUrl: string;
  aspectClass: string;
  chapters: ProjectChapter[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "swiftsum",
    number: "01",
    title: "SWIFTSUM",
    category: "Educational Technology / Indian Knowledge Systems",
    description:
      "An interactive educational experience exploring ancient Indian mathematics, mathematical concepts and computational techniques.",
    contributionLabel: "MY CONTRIBUTION",
    contributionText: "Developed the calculator logic.",
    liveUrl: "https://swiftsum.vercel.app/",
    aspectClass: "aspect-[16/9]",
    chapters: [
      {
        id: "swiftsum-landing",
        step: "01",
        label: "LANDING EXPERIENCE",
        caption:
          "Original dark interface, gold typography and manuscript-inspired design introducing ancient Indian mathematical heritage.",
        image: "/images/projects/swiftsum-01-landing.webp",
        alt: "SwiftSum landing page featuring dark manuscript-inspired interface and gold typography",
        width: 1600,
        height: 900,
      },
      {
        id: "swiftsum-journey",
        step: "02",
        label: "MATHEMATICAL JOURNEY",
        caption:
          "Historical mathematics storytelling section guiding learners through classical geometric and altar-building concepts.",
        image: "/images/projects/swiftsum-02-journey.webp",
        alt: "SwiftSum mathematical journey and historical storytelling interface",
        width: 1600,
        height: 900,
      },
      {
        id: "swiftsum-calculator",
        step: "03",
        label: "INTERACTIVE CALCULATOR",
        caption:
          "Interactive calculator interface and computational walkthrough powered by custom calculation logic.",
        image: "/images/projects/swiftsum-03-calculator-walkthrough.webp",
        alt: "SwiftSum interactive calculator and 3D computational walkthrough interface",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    id: "spendly",
    number: "02",
    title: "SPENDLY",
    category: "Fintech / Hackathon Project",
    description:
      "A smart personal finance platform exploring digital wallet experiences and AI-assisted spending management.",
    contributionLabel: "COLLABORATION",
    contributionText:
      "This was a collaborative team project. Individual contribution details will be added later.",
    team: ["Aryan Rajbhar", "Kunjal Jaiswal", "Atharva Kurle"],
    liveUrl: "https://spendly-ashen-ten.vercel.app/",
    aspectClass: "aspect-[16/8]",
    chapters: [
      {
        id: "spendly-landing",
        step: "01",
        label: "PRODUCT LANDING PAGE",
        caption:
          "Original dark Spendly landing page presenting its digital wallet experience and AI-assisted financial intelligence positioning.",
        image: "/images/projects/spendly-01-landing.webp",
        alt: "Spendly dark landing page and financial intelligence positioning",
        width: 1600,
        height: 763,
      },
      {
        id: "spendly-dashboard",
        step: "02",
        label: "PRODUCT DASHBOARD",
        caption:
          "Live product dashboard displaying spending overview, financial metrics and data visualisations.",
        image: "/images/projects/spendly-02-dashboard.webp",
        alt: "Spendly financial dashboard showing spending overview and visualisations",
        width: 1487,
        height: 687,
      },
    ],
  },
];

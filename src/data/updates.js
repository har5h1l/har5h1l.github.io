import { droneSuiteIsefAbstract, publicationAnchors, symposiumTalks } from "./publications";

const [vamaiTalk, affectivePrecisionTalk] = symposiumTalks.map(({ id, title }) => ({
  label: title,
  href: `/publications#${id}`,
}));

export const updates = [
  {
    date: "2026-12",
    title: "Learning by Explaining preprint draft",
    summary: "The first preprint draft of Learning by Explaining: Social Inference and Learning in Active Inference is ready.",
    description: [
      "We formulate a theory-of-mind and social-learning framework for active inference based on structural synchrony, then evaluate it across two foraging tasks. Read the ",
      { label: "manuscript", href: "https://github.com/har5h1l/social_aif/blob/main/manuscript/paper.pdf" },
      " or explore the ",
      { label: "project repository", href: "https://github.com/har5h1l/social_aif" },
      ".",
    ],
  },
  {
    date: "2026-11",
    title: "6th Applied Active Inference Symposium",
    summary: "I presented two talks at the 6th Applied Active Inference Symposium.",
    description: [
      "I presented two prerecorded talks: ",
      vamaiTalk,
      " and ",
      affectivePrecisionTalk,
      ".",
    ],
  },
  {
    date: "2026-10",
    title: "International Workshop on Active Inference (IWAI 2026)",
    summary: "Two of our projects were listed for spotlight and poster sessions at IWAI 2026 in Madrid.",
    description: [
      "At IWAI 2026 in Madrid, the spotlight and poster program listed ",
      { label: "our work on partner-specific affective precision", href: "/publications#social-cognition" },
      " on October 14 and ",
      { label: "VAMAI", href: "/publications#autonomous-intelligence" },
      " on October 16.",
    ],
  },
  {
    date: "2026-07",
    title: "UCSB Summer Research Academies",
    summary: "I completed the Probabilistic Computing research track at UC Santa Barbara.",
    description: "I spent the summer at UC Santa Barbara studying probabilistic computing, with a focus on Monte Carlo methods, sampling, optimization, and probabilistic learning. I presented a collaborative research project at the program’s capstone seminar.",
  },
  {
    date: "2026-07",
    title: "Two Acceptances at IWAI 2026",
    description: [
      "Our work on ",
      { label: "partner-specific affective precision", href: "/publications#social-cognition" },
      " was accepted as a full paper, and ",
      { label: "VAMAI", href: "/publications#autonomous-intelligence" },
      " was accepted for a spotlight and poster at IWAI 2026.",
    ],
  },
  {
    date: "2026-05",
    title: "Regeneron International Science and Engineering Fair",
    summary: "We presented our autonomous navigation research at Regeneron ISEF.",
    description: [
      "We presented ",
      { label: "VAMAI", href: "https://www.shahmaitraresearch.com/vamai" },
      " at Regeneron ISEF in Phoenix, Arizona, where it was listed as ",
      { label: "DroneSuite", href: droneSuiteIsefAbstract },
      " in the Robotics and Intelligent Machines category.",
    ],
  },
  {
    date: "2026-03",
    title: "ACSEF Grand Award",
    description: [
      "Our work on ",
      { label: "VAMAI", href: "https://www.shahmaitraresearch.com/vamai" },
      " received first place and the Grand Award at the Alameda County Science and Engineering Fair, qualifying us for Regeneron ISEF.",
    ],
  },
  {
    date: "2026-01",
    title: "Congressional App Challenge",
    description: [
      "Our app, WellnessGrid, was named a district finalist in the ",
      { label: "Congressional App Challenge", href: "https://www.congressionalappchallenge.us/" },
      ".",
    ],
  },
  {
    date: "2025-11",
    title: "5th Applied Active Inference Symposium",
    description: [
      "We presented ",
      {
        label: "our work on combining hierarchical active inference and affordance theory",
        href: `/publications#${publicationAnchors.symposium2025}`,
      },
      " for scalable policy selection in autonomous drone navigation.",
    ],
  },
  {
    date: "2025-10",
    title: "International Workshop on Active Inference (IWAI 2025)",
    description: [
      "We presented our work on ",
      { label: "hierarchical active inference for autonomous navigation", href: `/publications#${publicationAnchors.iwai2025}` },
      " in a spotlight and poster session at IWAI 2025 in Montréal.",
    ],
  },
  {
    date: "2025-07",
    title: "IWAI 2025 Acceptance",
    description: [
      "Our work on autonomous navigation was accepted for presentation at ",
      { label: "IWAI 2025", href: "https://iwaiworkshop.github.io/2025.html" },
      ".",
    ],
  },
  {
    date: "2025-05",
    title: "Alameda County Science and Engineering Fair",
    description: "We placed second in Computational Biology for our early work on active inference for autonomous navigation.",
  },
  {
    date: "2025-03",
    title: "Active Inference Institute Newsletter",
    description: [
      "The Active Inference Institute featured our work on autonomous navigation in its ",
      { label: "March newsletter", href: "https://activeinferenceinstitute.substack.com/p/march-2025-newsletter-active-inference" },
      ".",
    ],
  },
  {
    date: "2025-01",
    title: "Active Inference Institute Newsletter",
    description: [
      "The Active Inference Institute featured our early work on autonomous navigation in its ",
      { label: "January newsletter", href: "https://activeinferenceinstitute.substack.com/p/january-2025-newsletter-active-inference" },
      ".",
    ],
  },
  {
    date: "2025",
    title: "Active Inference Institute Quarterly Roundtable",
    description: [
      "Our work on autonomous navigation was featured in an ",
      {
        label: "Active Inference Institute quarterly roundtable",
        href: "https://www.youtube.com/live/aEe8y9Ebs10?si=jMUqsJ8YDQ0rBfKN&t=2689",
      },
      ".",
    ],
  },
];

export const recentUpdates = updates.filter(({ summary }) => summary);

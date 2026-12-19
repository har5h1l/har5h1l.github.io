export const droneSuiteIsefAbstract = "https://abstracts.societyforscience.org/Home/FullAbstract?ProjectId=28387";

export const publicationAnchors = {
  iwai2025: "iwai-2025-robotics",
  symposium2025: "symposium-2025-robotics",
};

export const symposiumTalks = [
  {
    id: "vamai-symposium-2026",
    title: "VAMAI: Variational Affordance Mapping and Active Inference for Training-Free UAV Navigation",
    authors: "Harshil Shah, Satyaki Maitra",
    venue: "6th Applied Active Inference Symposium, November 2026",
    type: "Prerecorded talk",
    links: [
      { label: "Recording", href: "https://www.youtube.com/watch?v=zlR3Q06OTZs" },
      { label: "Abstract book", href: "https://zenodo.org/records/24409077" },
    ],
  },
  {
    id: "affective-precision-symposium-2026",
    title: "Partner-Specific Affective Precision in Social Active Inference",
    authors: "Harshil Shah, Andrew Pashea",
    venue: "6th Applied Active Inference Symposium, November 2026",
    type: "Prerecorded talk",
    links: [
      { label: "Recording", href: "https://www.youtube.com/watch?v=6dEU_PLd84U" },
      { label: "Abstract book", href: "https://zenodo.org/records/24409077" },
    ],
  },
];

export const publicationSections = [
  {
    id: "papers",
    title: "Papers",
    items: [
      {
        title:
          "Learning by Explaining: Social Inference and Learning in Active Inference",
        authors: "Harshil Shah",
        venue: "Preprint, 2026",
        type: "Preprint",
        links: [
          { label: "GitHub", href: "https://github.com/har5h1l/social_aif" },
        ],
      },
      {
        researchArea: "social-cognition",
        title:
          "Partner-Specific Affective Precision in Social Active Inference",
        authors: "Harshil Shah, Andrew Pashea",
        venue: "International Workshop on Active Inference, 2026",
        type: "Paper + Spotlight + Poster",
        links: [
          { label: "Preprint", href: "https://arxiv.org/abs/2609.24876" },
          { label: "IWAI 2026", href: "https://openreview.net/forum?id=QNzsV3aqt9" },
          { label: "GitHub", href: "https://github.com/har5h1l/affect_aif" },
        ],
      },
      {
        id: "ai-health-professions-education-2026",
        title:
          "Developing interactive learning interfaces for teaching AI in health professions education using generative AI tools",
        authors:
          "Peter Washington, Anoop Muniyappa, Chen Liang, Kushith Reddy Hanmandla, Harshil Shah, Pierre Martin, Rishi Kadakia, Christian Burke, Sandrijn Van Schaik, Christy Boscardin",
        venue: "npj Digital Medicine 9, 609 (2026)",
        type: "Comment",
        links: [
          { label: "Article", href: "https://www.nature.com/articles/s41746-026-03124-0" },
        ],
      },
      {
        title:
          "Empathy Modeling in Active Inference Agents for Perspective-Taking and Alignment",
        authors:
          "Mahault Albarracin, Hongju Pae, Philip Wilson, Anna Mikeda, Alejandro Jimenez-Rodriguez, Sanjeev Namjoshi, Harshil Kartik Shah",
        venue: "Journal of the Royal Society Interface 23 (245), 20260208 (2026)",
        type: "Journal article",
        links: [
          { label: "Article", href: "https://doi.org/10.1098/rsif.2026.0208" },
          { label: "arXiv", href: "https://arxiv.org/abs/2602.20936" },
        ],
      },
    ],
  },
  {
    id: "presentations",
    title: "Presentations",
    items: [
      ...symposiumTalks,
      {
        researchArea: "autonomous-intelligence",
        title:
          "VAMAI: Variational Affordance Mapping and Active Inference for Training-free Autonomous Drone Navigation",
        authors: "Satyaki Maitra, Harshil Shah",
        venue: "International Workshop on Active Inference, 2026",
        type: "Spotlight + Poster, accepted",
        links: [
          {
            label: "Project",
            href: "https://www.shahmaitraresearch.com/vamai",
          },
        ],
      },
      {
        id: publicationAnchors.iwai2025,
        title:
          "Hierarchical Active Inference for Autonomous Navigation in Microsoft AirSim with Environmentally Adaptive Planning",
        authors: "Satyaki Maitra, Harshil Shah",
        venue: "International Workshop on Active Inference, October 17, 2025",
        type: "Spotlight + Poster",
        links: [
          { label: "Workshop program", href: "https://iwaiworkshop.github.io/docs/IWAI_2025_program_detailed.pdf" },
          {
            label: "Project",
            href: "https://www.shahmaitraresearch.com/vamai",
          },
        ],
      },
      {
        id: publicationAnchors.symposium2025,
        title:
          "Combining Hierarchical Active Inference with Affordance Theory for Scalable Policy Selection in Autonomous Drone Navigation",
        venue: "5th Active Inference Symposium, November 2025",
        type: "Talk",
        links: [
          {
            label: "Recording",
            href: "https://www.youtube.com/watch?v=1q40Jqk1HYs&t=36000s",
          },
        ],
      },
    ],
  },
  {
    id: "science-fairs",
    title: "Science Fairs",
    items: [
      {
        title:
          "DroneSuite: Affordance-Based Hierarchical Active Inference for Autonomous Drones",
        venue: "ACSEF/HSEF, 2026",
        type: "Grand Award / ISEF Finalist",
        links: [
          { label: "ACSEF", href: "https://acsef.org/" },
          { label: "ISEF abstract", href: droneSuiteIsefAbstract },
          {
            label: "Project",
            href: "https://www.shahmaitraresearch.com/vamai",
          },
        ],
      },
      {
        title: "An Active Inference Approach to Autonomous Navigation",
        venue: "ACSEF Computational Biology, 2025",
        type: "Science fair",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/JojiGitHub/Active-Inference-2025",
          },
          {
            label: "Poster",
            href: "https://github.com/har5h1l/Active-Inference-AutoNav-2025/blob/main/An%20Active%20Inference%20Approach%20to%20Autonomus%20Navigation%20Trifold%20copy.pdf",
          },
        ],
      },
    ],
  },
];

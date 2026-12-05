export const researchIntro = [
  [
    "My research draws on ",
    { emphasis: "active inference" },
    ", a framework that unifies perception, learning, and action through probabilistic inference and free energy minimization. I am particularly interested in how these principles can help us understand decision-making under uncertainty and develop intelligent systems capable of operating in complex, real-world environments.",
  ],
  "I began exploring these questions through autonomous robotics, where agents must construct and act upon imperfect models of their surroundings. What started as a relatively simple navigation framework has since developed into a larger research effort, leading to science fair awards and several research presentations. I have since branched out to explore broader questions in multi-agent systems, where uncertainty extends beyond the physical environment to the beliefs, preferences, and behavior of other agents.",
  "Another direction of my research concerns the physical foundations of computation. I am particularly interested in probabilistic and thermodynamic computing: what stochastic physical systems can represent, how their dynamics can be harnessed for computation, and how these systems can learn.",
];

export const researchDomains = [
  {
    id: "autonomous-intelligence",
    title: "Robotics",
    overview: [
      "How can an autonomous agent reason and plan in an environment it only partially understands? My interests lie in probabilistic world modeling, active perception, and planning under uncertainty. Rather than treating perception and planning as independent problems, I am interested in how agents can actively construct and refine their models of the world through interaction with their environment, and how these models can guide subsequent behavior.",
      [
        "In ",
        { emphasis: "VAMAI (Variational Affordance Mapping and Active Inference)" },
        ", we investigate these questions in the context of autonomous aerial navigation. Our work explores how a drone can infer the navigational affordances of unfamiliar terrain and use these representations to plan under uncertainty in GNSS-denied environments. We are currently working toward hardware deployment.",
      ],
    ],
    entries: [
      {
        title: "VAMAI",
        subtitle:
          "Variational Affordance Mapping and Active Inference for UAV Navigation in GNSS-Denied Environments",
        byline: "Satyaki Maitra",
        description:
          "VAMAI is a training-free hierarchical Active Inference architecture for autonomous UAV navigation in unknown, GNSS-denied environments. It builds a persistent probabilistic affordance map from onboard sensing and uses it to support safe, goal-directed exploration with computation suitable for edge deployment.",
        links: [
          {
            label: "Project website",
            href: "https://www.shahmaitraresearch.com/vamai",
          },
        ],
      },
      {
        title: "An Active Inference Approach to Autonomous Navigation",
        description:
          "A comparative study of Active Inference and Deep Q-Networks for navigation in a simulated 3D environment, examining how each approach handles uncertainty and exploration.",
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
  {
    id: "social-cognition",
    title: "Multi-Agent Systems",
    overview: [
      "In multi-agent systems, uncertainty extends beyond the physical environment to the intentions, preferences, and knowledge of other agents. I am interested in how agents can reason about one another, learn through social interactions, and incorporate this knowledge into their own decision-making.",
    ],
    highlights: [
      {
        title: "Social Learning",
        description: "I investigate how agents can infer the preferences of other agents from observed behavior and how this information can guide their own learning and exploration.",
      },
      {
        title: "Affect in Multi-Agent Active Inference",
        description: "I explore how agents can develop relationship-specific confidence through repeated interactions and how this confidence influences their commitment to different courses of action.",
      },
    ],
    entries: [
      {
        title: "Partner-Specific Affective Precision in Social Active Inference",
        byline: "Andrew Pashea",
        description:
          "We model affective precision as partner-specific confidence in a multi-partner trust game, showing how it shapes policy commitment rather than partner-state inference. The work explores how confidence develops and changes across relationships, and why greater confidence does not necessarily lead to higher rewards.",
        links: [
          { label: "Preprint", href: "https://arxiv.org/abs/2609.24876" },
          { label: "IWAI 2026", href: "https://openreview.net/forum?id=QNzsV3aqt9" },
          { label: "GitHub", href: "https://github.com/har5h1l/affect_aif" },
        ],
      },
      {
        title: "Learning by Explaining: Social Inference and Learning in Active Inference",
        description:
          "We formulate a general theory-of-mind framework for active inference based on structural synchrony: an agent explains another through the structure of its own generative model and inference procedures. By jointly inferring the other agent’s preferences and subjective beliefs alongside the shared environment, the learner can interpret and predict its behavior and learn from social observations.",
        links: [
          { label: "Manuscript", href: "https://github.com/har5h1l/social_aif/blob/main/manuscript/paper.pdf" },
          { label: "GitHub", href: "https://github.com/har5h1l/social_aif" },
        ],
      },
    ],
  },
  {
    id: "thermodynamic-computing",
    title: "Thermodynamic Computing",
    overview: [
      "While conventional computing architectures are generally designed to suppress thermal fluctuations, thermodynamic computing seeks to harness these fluctuations as a computational resource.",
      "I am interested in the relationship between the physical structure of a computational system, its representational capabilities, and its dynamics. What classes of functions and distributions can these systems represent? How does their physical architecture influence computation? Can we exploit their intrinsic dynamics not only to perform computations but also to learn?",
      "My current research explores these questions through mathematical analysis and simulations of stochastic physical systems, with particular interest in physical representations and on-device learning.",
      "I look forward to sharing more of this work soon!",
    ],
  },
  {
    id: "biomedical-ai",
    title: "Biomedical AI",
    overview: [
      "I am also involved in collaborative research applying machine learning to problems in drug discovery and computational neuroscience. I am particularly interested in how existing knowledge about biological systems, such as the structure of molecular interaction networks or the connectivity of the brain, can inform machine learning models.",
      "I look forward to sharing more of these collaborations soon!",
    ],
    entries: [
      {
        title: "Topology-Guided Self-Training for Drug–Target Mechanism-of-Action Prediction",
        byline: "Lei Xie, Mohammadsadeq Mottaqi",
        description:
          "Building on the lab’s existing FLASH model, I explore how the structure of biomedical interaction networks can help predict missing drug–target mechanisms of action and improve learning from incomplete data. Contact me for more details.",
      },
      {
        title: "Spectrome: Learning Filters for Brain Structure–Function Modeling",
        byline: "Anil Kamat",
        description:
          "I explore how machine learning can extend models that connect the brain’s structural wiring to its activity. The project studies whether learned filters can improve predictions of brain activity and generalize across individuals. Contact me for more details.",
      },
      {
        title: "fMRI Foundation Model",
        description:
          "I contributed to self-supervised representation-learning workflows for fMRI and ideas connected to downstream neuroscience analysis.",
        links: [
          { label: "MedARC", href: "https://www.medarc.ai/" },
          { label: "GitHub", href: "https://github.com/medarc-ai/" },
        ],
      },
    ],
  },
];

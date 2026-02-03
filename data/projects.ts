export interface Project {
  id: string;
  title: string;
  status: {
    type: "Experiment" | "Product";
    stage: "Beta" | "Building" | "Live" | "Parked";
  };
  description: string;
  primaryCTA: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
}

export const projects: Project[] = [
  {
    id: "dashfixer",
    title: "DashFixer",
    status: { type: "Experiment", stage: "Beta" },
    description:
      "Replace em-dashes with hyphens automatically — because Claude can't help itself (MacOS app).",
    primaryCTA: {
      text: "Download for Mac",
      href: "#",
    },
    secondaryCTA: {
      text: "Submit feedback",
      href: "mailto:nic@carrara.is?subject=DashFixer%20Feedback",
    },
  },
  {
    id: "aperture",
    title: "Aperture",
    status: { type: "Product", stage: "Beta" },
    description:
      "Reverse-engineer how top companies built their teams — growth by function, hiring hotspots, and org evolution.",
    primaryCTA: {
      text: "Learn more",
      href: "mailto:nic@carrara.is?subject=Aperture%20Interest",
    },
  },
  {
    id: "truth",
    title: "Truth",
    status: { type: "Product", stage: "Building" },
    description:
      "Track recruiting team performance, forecast if you'll hit your hiring goals, and adjust targets in real time (connects to your ATS).",
    primaryCTA: {
      text: "Submit interest",
      href: "mailto:nic@carrara.is?subject=Truth%20Interest",
    },
  },
  {
    id: "ai-customer-support",
    title: "AI Customer Support",
    status: { type: "Experiment", stage: "Building" },
    description:
      "Automate customer support by replying to emails and running product discovery.",
    primaryCTA: {
      text: "Submit interest",
      href: "mailto:nic@carrara.is?subject=AI%20Customer%20Support%20Interest",
    },
  },
  {
    id: "followthrough",
    title: "FollowThrough",
    status: { type: "Product", stage: "Live" },
    description:
      "Pre-draft meeting follow-ups, to-dos, reminders, emails, and Slack messages (Granola extension).",
    primaryCTA: {
      text: "Try it",
      href: "#",
    },
  },
  {
    id: "headframe",
    title: "Headframe",
    status: { type: "Product", stage: "Live" },
    description:
      "Orchestrate research and thinking tasks across top AI models using best practices.",
    primaryCTA: {
      text: "Try it",
      href: "#",
    },
  },
];

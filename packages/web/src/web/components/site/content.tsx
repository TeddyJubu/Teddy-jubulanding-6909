export const FIVERR_URL = "https://www.fiverr.com/sellers/teddy_bb/";

export const BRAND = {
  studio: "Tiblings Studio",
  wordmark: "TEDDY JUBU",
  short: "TEDDY",
  person: "Teddy Jubu",
  role: "AI agent developer & automation engineer",
  tagline: "Custom AI agents that work the way your business works",
};

export const STATEMENT =
  "I’m Teddy Jubu. I build practical AI agents and automation systems on top of the tools you already run. Research, support, content, reporting, lead generation, admin — wired into one layer that keeps working after the demo ends.";

export const PROBLEMS = [
  "Manual work repeats every day and never compounds.",
  "Data sits in four tools that do not talk to each other.",
  "Follow-ups slip because nobody owns the handoff.",
  "Reports get rebuilt by hand every week.",
  "Inbound leads cool off before anyone replies.",
  "Off-the-shelf tools force your process into their shape.",
  "Generic AI demos break the moment real data hits them.",
];

export const SERVICES = [
  {
    title: "Custom AI agents",
    desc: "Task-specific agents that read your data, take an action, and log what they did. Scoped to one job, then hardened.",
    tags: ["scoped", "logged", "auditable"],
    wide: true,
  },
  {
    title: "Private assistants",
    desc: "An internal assistant that answers from your documents and systems — not the open web.",
    tags: ["your data", "role-aware"],
  },
  {
    title: "Workflow automation",
    desc: "Multi-step pipelines across CRM, sheets, email, and storage with retries built in.",
    tags: ["retryable"],
  },
  {
    title: "Reporting pipelines",
    desc: "Pull, normalize, and publish the numbers on a schedule so nobody rebuilds a deck by hand.",
    tags: ["scheduled"],
  },
  {
    title: "Lead & outreach systems",
    desc: "Qualify inbound, enrich records, and route the good ones to a human within minutes.",
    tags: ["routed"],
  },
];

export const OUTCOMES = [
  { value: "Hours", label: "Repetitive work removed per week" },
  { value: "One layer", label: "Instead of four disconnected tools" },
  { value: "Same day", label: "Follow-up on qualified inbound" },
];

export const PROCESS = [
  {
    step: "01",
    title: "Scope the workflow",
    desc: "I map the exact task, the systems it touches, and what a correct run looks like.",
  },
  {
    step: "02",
    title: "Build the agent",
    desc: "A working version against your real data, with guardrails and a full run log.",
  },
  {
    step: "03",
    title: "Review together",
    desc: "You run it on live work. I tune prompts, rules, and edge cases until it holds.",
  },
  {
    step: "04",
    title: "Hand over & support",
    desc: "Documented, monitored, and yours — with support from me while it settles into the team.",
  },
];

export const FIT = {
  good: [
    "You have a repeatable workflow that eats hours every week",
    "Your data lives in tools with an API or an export",
    "You want a system you own, not another subscription",
    "You can give feedback on a working version",
  ],
  bad: [
    "You need a full SaaS product built from zero",
    "The process changes shape every single week",
    "There is no owner on your side to review runs",
    "You are shopping for the cheapest possible bid",
  ],
};

export const FAQS = [
  {
    q: "What exactly do you build?",
    a: "Scoped AI agents and automation pipelines: research, support replies, content drafting, reporting, lead qualification, and internal admin work — connected to the tools you already use.",
  },
  {
    q: "How long does a build take?",
    a: "A single-workflow agent usually lands in days, not months. Larger multi-system builds get split into phases so something useful ships early.",
  },
  {
    q: "Which tools can you connect to?",
    a: "Anything with an API or a stable export — CRMs, sheets, email, docs, storage, databases, and most SaaS dashboards. If the data can leave, it can be automated.",
  },
  {
    q: "What happens when the agent gets something wrong?",
    a: "Every run is logged and retryable, and the steps that matter route through a human before an action is taken. Failures show up as flagged runs, not silent errors.",
  },
  {
    q: "Do I need technical staff to run it?",
    a: "No. You get plain documentation and a single place to trigger, watch, and pause the system.",
  },
  {
    q: "Am I working with you directly?",
    a: "Yes — one person, start to finish. You talk to me during scoping, building, review, and handover. Projects run through my Fiverr profile.",
  },
];

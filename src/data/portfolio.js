export const SITE_META = {
  title: "Anandhan V – Full Stack Developer",
  description:
    "Full stack developer building web apps, APIs and AI agents for voice and WhatsApp.",
};

export const NAV_LINKS = [
  { href: "#about", id: "about", label: "About" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export const HERO = {
  name: "Anandhan V",
  subtitle: "Full Stack Developer · 4+ years",
  status: "Open to new opportunities",
  lead: "I build web apps, APIs and AI agents that answer calls and WhatsApp messages on a company’s behalf.",
  email: "anandhan985@gmail.com",
  phoneDisplay: "+91 70101 90110",
  phoneHref: "tel:+917010190110",
  highlights: [
    "Node.js",
    "Next.js",
    "React.js",
    "MySQL",
    "OpenAI & Gemini",
    "WhatsApp & Voice AI",
  ],
};

export const CHAT_MESSAGES = [
  {
    sender: "u",
    text: "Remind me to take medicine tomorrow at 10 AM",
    time: "9:42 PM",
  },
  {
    sender: "a",
    text: "Done. I’ve added a task for tomorrow at 10:00 AM.",
    time: "9:42 PM",
  },
  {
    sender: "a",
    text: "It’s 10:00 AM. Time to take your medicine. Reply “done” when you have.",
    time: "10:00 AM",
  },
  {
    sender: "u",
    text: "done",
    time: "10:01 AM",
  },
  {
    sender: "a",
    text: "Marked as complete. Nice work.",
    time: "10:01 AM",
  },
];

export const ABOUT = {
  paragraphs: [
    "I’m a full stack developer with more than four years of experience shipping frontend and backend systems for web and mobile products. I work comfortably in Node.js, PHP, React.js, Next.js and MySQL, and I like owning a feature from the database and API through to the screen.",
    "Over the last stretch I’ve focused on AI agents: connecting models from OpenAI, Gemini and Sarvam AI to real backends so they can book appointments, manage tasks and follow up over WhatsApp and voice calls.",
    "I started in VS Code and now build with AI-powered editors: Cursor, Antigravity and Trae. They let me work across languages and finish frontend and backend work faster.",
  ],
  facts: [
    { value: "4+", label: "years building full stack", key: "experience" },
    {
      value: "2",
      label: "AI agents shipped: Reception and Sales",
      key: "agents",
    },
    { value: "3", label: "payment gateways integrated", key: "payments" },
  ],
};

export const EXPERIENCE = {
  company: "Pepul Tech Private Limited",
  period: "Jul 2022 – Present",
  role: "Full Stack Developer (joined as Backend Developer)",
  projects: [
    {
      title: "Reception Agent and Sales Agent",
      category: "ai",
      categoryLabel: "Voice & WhatsApp AI",
      bullets: [
        "Built the backend and web frontend for an agent that users “hire”, give a knowledge base and assign a phone number.",
        "Choosing a number automatically sets up a voice call agent and a WhatsApp chatbot from that knowledge base.",
        "Customers book appointments and ask questions on the same number, with many chats and calls running at once. The Sales Agent follows the same workflow.",
      ],
      tags: [
        "Node.js",
        "Next.js",
        "MySQL",
        "Retell",
        "Twilio",
        "Vobiz",
        "WhatsApp API",
        "n8n",
      ],
    },
    {
      title: "WhatsApp chatbots for small businesses",
      category: "ai",
      categoryLabel: "WhatsApp Automation",
      bullets: [
        "Built chatbots with n8n and Node.js for several small businesses, so customers can chat with an AI directly on WhatsApp.",
        "Customers get business details and pricing, book appointments, schedule consultations and pay online without leaving the chat.",
        "The AI logs each conversation to Google Sheets and emails the business owner, so clients run the whole flow from WhatsApp.",
      ],
      tags: [
        "Node.js",
        "n8n",
        "WhatsApp API",
        "Google Sheets",
        "Email alerts",
        "Online payments",
      ],
    },
    {
      title: "Yogi-AI for Workfast.ai",
      category: "ai",
      categoryLabel: "AI Assistant",
      bullets: [
        "Owned the whole backend for the mobile and web apps, plus the frontend integration.",
        "Connected AI agents to the backend through n8n webhooks to power a WhatsApp chatbot and voice call agents on Retell.",
        "Users create and update tasks by text or voice; the AI follows up by message and call, and owners can ask about overdue tasks, members and who is on leave.",
      ],
      tags: ["Node.js", "n8n", "Retell", "OpenAI", "Gemini", "Sarvam AI"],
    },
    {
      title: "Workfast.ai",
      category: "fullstack",
      categoryLabel: "SaaS Platform",
      bullets: [
        "Worked on a work platform with Chat, Channels, Docs, Tasks, Projects, Alerts, Leave and People.",
        "Built frontend and backend for Channels, Docs and Onboarding, with APIs for both mobile and web.",
        "Added sign-in by email, phone number and Google.",
      ],
      tags: ["Next.js", "Node.js", "MySQL"],
    },
    {
      title: "Pepul social app and dashboard",
      category: "fullstack",
      categoryLabel: "Backend & Admin",
      bullets: [
        "Built the backend and frontend for the Pepul mobile app and its admin dashboard.",
        "Migrated legacy PHP code to Node.js, which made API responses significantly faster in both the app and the dashboard.",
      ],
      tags: [
        "PHP",
        "Node.js",
        "MySQL",
        "jQuery",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
    {
      title: "Websites and online stores",
      category: "fullstack",
      categoryLabel: "Web & Commerce",
      bullets: [
        "Delivered static, dynamic and e-commerce sites with Razorpay, Stripe and Lemon Squeezy checkout.",
        "Moved on to websites and dashboards in React.js and Next.js with Node.js and MySQL backends.",
      ],
      tags: ["React.js", "Next.js", "Razorpay", "Stripe", "Lemon Squeezy"],
    },
  ],
};

export const SKILL_GROUPS = [
  {
    key: "frontend",
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    key: "backend",
    title: "Backend",
    items: [
      "Node.js",
      "PHP",
      "REST APIs",
      "webhooks",
      "email",
      "phone and Google sign-in",
    ],
  },
  {
    key: "database",
    title: "Database",
    items: ["MySQL"],
  },
  {
    key: "ai",
    title: "AI and automation",
    items: [
      "n8n",
      "Retell",
      "AI agents",
      "OpenAI",
      "Gemini",
      "Sarvam AI",
      "WhatsApp chatbots",
    ],
  },
  {
    key: "integrations",
    title: "Integrations",
    items: [
      "Twilio",
      "Vobiz",
      "Meta Developer and WhatsApp webhooks",
      "Razorpay",
      "Stripe",
      "Lemon Squeezy",
      "Google Sheets",
      "email notifications",
    ],
  },
  {
    key: "tools",
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    key: "editors",
    title: "AI-assisted development",
    items: ["Cursor", "Antigravity", "Trae"],
  },
];

export const CONTACT = {
  email: "anandhan985@gmail.com",
  phoneDisplay: "+91 70101 90110",
  phoneHref: "tel:+917010190110",
  address:
    "No: 164, West Street, A. Kalayamputhur (Post), Palani (Taluk), Dindigul (District) – 624615",
  footer: "© 2026 Anandhan V",
};

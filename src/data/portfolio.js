export const SITE_META = {
  title: "Anandhan V – Full Stack Developer",
  description:
    "Full stack developer building web apps, APIs and AI agents for voice and WhatsApp.",
};

export const NAV_LINKS = [
  { href: "#about", id: "about", label: "About" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#demos", id: "demos", label: "Demos" },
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

export const DEMO_VIDEOS = [
  {
    id: "video-whatsapp-bot",
    type: "video",
    title: "WhatsApp Chatbot with n8n & Node.js",
    subtitle: "Business info, orders, consultations & online payments via chat",
    projectTag: "WhatsApp Automation",
    driveId: "1N0WdCyMMAVmaOlVxIpMWx_U19eev-X8i",
    driveUrl:
      "https://drive.google.com/file/d/1N0WdCyMMAVmaOlVxIpMWx_U19eev-X8i/view?usp=drive_link",
    embedUrl:
      "https://drive.google.com/file/d/1N0WdCyMMAVmaOlVxIpMWx_U19eev-X8i/preview",
    posterKey: "whatsapp",
  },
  {
    id: "video-yogi-ai",
    type: "video",
    title: "Yogi-AI Assistant Demo",
    subtitle: "Multilingual AI task & voice assistant in Workfast.ai",
    projectTag: "AI Assistant",
    driveId: "1K_GRK5x16CG_qHAzcJuQbZ3TPKXmYhYa",
    driveUrl:
      "https://drive.google.com/file/d/1K_GRK5x16CG_qHAzcJuQbZ3TPKXmYhYa/view?usp=drive_link",
    embedUrl:
      "https://drive.google.com/file/d/1K_GRK5x16CG_qHAzcJuQbZ3TPKXmYhYa/preview",
    posterKey: "yogi",
  },
  {
    id: "video-workfast",
    type: "video",
    title: "Workfast.ai Platform Walkthrough",
    subtitle: "Phone, email & Google sign-in and workspace workflows",
    projectTag: "SaaS Platform",
    driveId: "1dW3Jc0L_LRsqS9iSSpZHzKXdCOthKhYg",
    driveUrl:
      "https://drive.google.com/file/d/1dW3Jc0L_LRsqS9iSSpZHzKXdCOthKhYg/view?usp=drive_link",
    embedUrl:
      "https://drive.google.com/file/d/1dW3Jc0L_LRsqS9iSSpZHzKXdCOthKhYg/preview",
    posterKey: "workfast",
  },
];

export const WORKFLOW_IMAGES = [
  {
    id: "image-srishas-chatbot",
    type: "image",
    title: "Srishas Naturals – WhatsApp Chatbot Flow",
    subtitle:
      "n8n webhook handling voice, image & text with Gemini, Google Sheets & email alerts",
    projectTag: "n8n Workflow",
    driveId: "1nBCMLbBUN7Xg5aMoxn3Ig4ezaCsTvXr2",
    driveUrl:
      "https://drive.google.com/file/d/1nBCMLbBUN7Xg5aMoxn3Ig4ezaCsTvXr2/view?usp=sharing",
    imageKey: "screen1",
    alt: "n8n workflow diagram for Srishas Naturals WhatsApp Chatbot integrating Gemini, Google Sheets, and email alerts",
  },
  {
    id: "image-yogi-router",
    type: "image",
    title: "Yogi-AI v1 – Multi-Agent Main Router",
    subtitle:
      "n8n intent router dispatching Reception, Sales, Task Creation, Alerts & Workspace queries",
    projectTag: "n8n Architecture",
    driveId: "1ca5a5jtDUj6K8t29KjRueVOvYvL-Yz6S",
    driveUrl:
      "https://drive.google.com/file/d/1ca5a5jtDUj6K8t29KjRueVOvYvL-Yz6S/view?usp=sharing",
    imageKey: "screen2",
    alt: "n8n Main Router workflow for Yogi-AI v1 routing to Sales, Reception, Task, Alert, and Workspace agents",
  },
];

export const ALL_MEDIA_ITEMS = [...DEMO_VIDEOS, ...WORKFLOW_IMAGES];

export const EXPERIENCE = {
  company: "Pepul Tech Private Limited",
  period: "Jul 2022 – Present",
  role: "Full Stack Developer (joined as Backend Developer)",
  projects: [
    {
      title: "Reception Agent and Sales Agent",
      category: "ai",
      categoryLabel: "Voice & WhatsApp AI",
      mediaLinks: [
        { id: "image-yogi-router", label: "View router workflow", kind: "image" },
      ],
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
      mediaLinks: [
        { id: "video-whatsapp-bot", label: "Watch demo video", kind: "video" },
        {
          id: "image-srishas-chatbot",
          label: "View n8n workflow",
          kind: "image",
        },
      ],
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
      mediaLinks: [
        { id: "video-yogi-ai", label: "Watch Yogi-AI demo", kind: "video" },
        { id: "image-yogi-router", label: "View router workflow", kind: "image" },
      ],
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
      mediaLinks: [
        { id: "video-workfast", label: "Watch Workfast demo", kind: "video" },
      ],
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

import type { Lang } from "@/i18n";

type Text = Record<Lang, string>;

export const EMAIL = "dilguisonis@gmail.com";

export const LINKS = [
  { name: "GitHub", label: "github.com/dilguisonis", href: "https://github.com/dilguisonis" },
  {
    name: "LinkedIn",
    label: "in/danilo-ariel-ilguisonis",
    href: "https://www.linkedin.com/in/danilo-ariel-ilguisonis-987445132/",
  },
];

export const UI = {
  es: {
    title: "Danilo Ilguisonis | Ingeniero de software",
    description:
      "Ingeniero de software en Buenos Aires. Desarrollo y pongo en producción sistemas con foco en backend, automatización e inteligencia artificial.",
    skip: "Ir al contenido",
    nav: "Secciones",
    language: "Idioma",
    role: "Ingeniero de software en Buenos Aires, Argentina",
    intro:
      "Desarrollo sistemas y los llevo a producción, con experiencia en backend, automatización y flujos de trabajo con inteligencia artificial.",
    write: "Escribime",
    projects: "Proyectos",
    experience: "Experiencia",
    skills: "Conocimientos",
    about: "Formación",
    contact: "Contacto",
    contactText: "Si tenés un proyecto o una propuesta, escribime.",
    visit: "Visitar",
    video: "Video de demostración de",
    screenshot: "Captura de pantalla de",
    languages: "Idiomas",
    education: "Estudios",
    hardware: "Equipo propio",
  },
  en: {
    title: "Danilo Ilguisonis | Software Engineer",
    description:
      "Software engineer in Buenos Aires. I build and ship production systems, focused on backend, automation and AI.",
    skip: "Skip to content",
    nav: "Sections",
    language: "Language",
    role: "Software engineer in Buenos Aires, Argentina",
    intro:
      "I build and ship production systems, with experience in backend development, automation and AI-driven workflows.",
    write: "Email me",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    about: "Background",
    contact: "Contact",
    contactText: "If you have a project or an offer in mind, write to me.",
    visit: "Visit",
    video: "Demo video of",
    screenshot: "Screenshot of",
    languages: "Languages",
    education: "Education",
    hardware: "Own hardware",
  },
} satisfies Record<Lang, Record<string, string>>;

export interface Project {
  name: string;
  status?: "live" | "development" | "research";
  description: Text;
  tags: string[];
  link?: string;
  video?: { src: string; poster: string };
  image?: string;
}

export const STATUS: Record<NonNullable<Project["status"]>, Text> = {
  live: { es: "En producción", en: "Live" },
  development: { es: "En desarrollo", en: "In development" },
  research: { es: "Investigación", en: "Research" },
};

export const PROJECTS: Project[] = [
  {
    name: "Ammegtech",
    status: "live",
    description: {
      es: "Plataforma SaaS de probador virtual con IA para la industria de la moda: genera imágenes de producto con las prendas puestas. Llegó a cientos de usuarios que generan miles de imágenes por mes.",
      en: "AI virtual try-on SaaS platform for the fashion industry: it generates product images with AI-powered clothing visualization. Scaled to hundreds of users generating thousands of images monthly.",
    },
    tags: ["TypeScript", "ComfyUI", "Modal", "RunPod"],
    link: "https://ammegtech.com",
    video: { src: "/projects/ammegtech-demo.mp4", poster: "/projects/ammegtech-poster.jpg" },
  },
  {
    name: "AlgoLeads",
    status: "live",
    description: {
      es: "Plataforma que automatiza mensajes directos de Instagram para quienes agendan reuniones de venta. Usa aprendizaje automático para personalizar los mensajes y calificar contactos.",
      en: "Instagram DM automation platform for appointment setters. It uses machine learning to personalize messages and qualify leads.",
    },
    tags: ["Python", "Machine learning", "Scraping"],
    link: "https://algoleads.pro/",
    video: { src: "/projects/algoleads-demo.mp4", poster: "/projects/algoleads-poster.jpg" },
  },
  {
    // No status or link: the mmari.com.ar domain no longer resolves (checked 2026-12-25).
    name: "mmari.com.ar",
    description: {
      es: "Tienda online completa, con carrito a medida, caché de 4 capas, integración con el punto de venta y chatbot con IA.",
      en: "Full-featured e-commerce platform with a custom cart, a 4-layer cache system, POS integration and an AI chatbot.",
    },
    tags: ["Next.js", "Zustand", "PostgreSQL"],
    image: "/projects/mmari-cart.png",
  },
  {
    name: "Wombi",
    status: "development",
    description: {
      es: "Plataforma que conecta marcas con creadores de contenido (UGC). Las marcas publican campañas, los creadores mandan propuestas y ahí mismo se maneja toda la colaboración: chat, pagos y entregas.",
      en: "UGC marketplace connecting creators and brands. Brands publish campaigns, creators submit proposals, and the platform manages the whole collaboration, including chat, payments and deliverables.",
    },
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zustand"],
  },
  {
    name: "Proof of Useful Work",
    status: "research",
    description: {
      es: "Investigación sobre mecanismos de consenso en blockchain. Implementé en Ethereum un sistema inspirado en PoUW, con contratos inteligentes para enviar problemas y pagar recompensas.",
      en: "Blockchain consensus mechanism research. I implemented a PoUW-inspired system on Ethereum with smart contracts for problem submission and rewards.",
    },
    tags: ["Ethereum", "Smart contracts"],
  },
  {
    name: "BTC Price Predictor",
    status: "research",
    description: {
      es: "Modelo Random Forest que estima movimientos de corto plazo del precio de Bitcoin a partir de datos históricos, indicadores técnicos y sentimiento de mercado.",
      en: "Random Forest model that forecasts short-term Bitcoin price movements from historical data, technical indicators and market sentiment.",
    },
    tags: ["Python", "Random Forest"],
  },
];

export const TREVISAN = {
  name: "Trevisan Maderas",
  link: "https://www.trevisanmaderas.com",
  image: "/projects/trevisan-home.jpg",
  description: {
    es: "El sitio de una maderera mayorista de San Martín, Buenos Aires, con más de 40 años en el rubro. Hice la página y el panel con el que el cliente la mantiene al día sin tocar código.",
    en: "The website of a wholesale timber supplier in San Martín, Buenos Aires, with over 40 years in the trade. I built the site and the admin panel the client uses to keep it up to date without touching code.",
  },
  items: {
    es: [
      "Catálogo de productos y servicios, con buscador y galería de fotos.",
      "Panel para cargar productos, servicios, fotos y textos, con asistentes paso a paso.",
      "Consultas por WhatsApp, con un aviso previo que aclara qué se vende y qué no.",
      "Mejoras de velocidad y de posicionamiento en buscadores.",
    ],
    en: [
      "Product and service catalog with search and photo gallery.",
      "Admin panel for products, services, photos and copy, with step-by-step wizards.",
      "WhatsApp inquiries, with a notice first that explains what is and isn't sold.",
      "Speed and search engine optimization.",
    ],
  },
  stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
};

export interface Job {
  company: string;
  period: Text;
  role: Text;
  items: Record<Lang, string[]>;
  stack: string[];
}

export const JOBS: Job[] = [
  {
    company: "Ammeg",
    period: { es: "2025", en: "2025" },
    role: { es: "Líder de desarrollo de producto", en: "Lead Product Developer" },
    items: {
      es: [
        "Lideré la concepción, el desarrollo y el lanzamiento de varios productos digitales, de cero a producción.",
        "Desarrollé la tienda mmari.com.ar: carrito a medida con Zustand, caché de 4 capas, integración con el punto de venta y chatbot con IA.",
        "Diseñé y desarrollé Ammegtech, el probador virtual con IA para la industria de la moda.",
        "Único líder técnico: desarrollo full-stack, infraestructura en la nube (RunPod, Modal.com) e integración de IA.",
        "Llevé el producto a producción, con cientos de usuarios que generan miles de imágenes por mes.",
        "Me especialicé en ComfyUI para armar y optimizar flujos de trabajo de IA.",
        "Coordiné y formé a integrantes del equipo, y lideré capacitaciones.",
      ],
      en: [
        "Led conception, development and launch of multiple digital products from zero to production.",
        "Built the mmari.com.ar store: custom cart with Zustand, 4-layer cache system, POS integration and AI chatbot.",
        "Designed and built Ammegtech, the AI virtual try-on platform for the fashion industry.",
        "Sole technical lead: full-stack development, cloud infrastructure (RunPod, Modal.com) and AI integration.",
        "Scaled to production with hundreds of users generating thousands of images monthly.",
        "Built deep expertise in ComfyUI for AI workflow orchestration and optimization.",
        "Managed and mentored team members, and led training initiatives.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Redis", "ComfyUI", "Vercel"],
  },
  {
    company: "Wombi",
    period: { es: "2026", en: "2026" },
    role: { es: "Desarrollador full-stack", en: "Full-Stack Developer" },
    items: {
      es: [
        "Desarrollador principal de la plataforma que conecta marcas con creadores de contenido.",
        "Hice el panel de administración, con sistema de reembolsos, manejo de saldos y registro de auditoría.",
        "Implementé el ciclo de vida de las campañas, el circuito de propuestas y el chat de las colaboraciones.",
        "Integré los pagos con MercadoPago, con un sistema de saldo y créditos.",
        "Corregí más de 164 errores de TypeScript hasta dejar el código sin ninguno.",
      ],
      en: [
        "Core developer of the UGC marketplace connecting creators and brands.",
        "Built the admin dashboard with refund system, balance management and audit logging.",
        "Implemented the campaign lifecycle, proposal workflows and collaboration chat.",
        "Integrated MercadoPago payments with a balance and credit system.",
        "Fixed 164+ TypeScript errors, achieving a zero-error codebase.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zustand", "Playwright"],
  },
  {
    company: "AlgoLeads",
    period: { es: "2024 a hoy", en: "2024 to present" },
    role: { es: "Cofundador", en: "Co-Founder" },
    items: {
      es: [
        "Lideré el desarrollo de la plataforma de automatización de mensajes directos de Instagram.",
        "Construí el motor de automatización con SeleniumBase y Python.",
        "Implementé algoritmos de aprendizaje automático para personalizar mensajes y calificar contactos.",
        "Armé los ejecutables e instaladores multiplataforma.",
        "Encabecé el desarrollo del frontend, con foco en diseño de experiencia de usuario y pruebas.",
      ],
      en: [
        "Led development of the Instagram DM automation platform for appointment setters.",
        "Built the automation engine with SeleniumBase and Python.",
        "Implemented machine learning algorithms for message personalization and lead qualification.",
        "Created cross-platform executables and installer packages.",
        "Spearheaded frontend development with a focus on UX design and testing.",
      ],
    },
    stack: ["Python", "SeleniumBase", "Machine learning"],
  },
  {
    company: "Trevisan Maderas",
    period: { es: "2026", en: "2026" },
    role: { es: "Desarrollador freelance", en: "Freelance Developer" },
    items: {
      es: [
        "Hice la página y el gestor de contenidos de una distribuidora mayorista de maderas.",
        "Desarrollé el panel de administración, que quita el fondo de las fotos de producto con IA.",
        "Implementé ISR con Supabase para manejar contenido dinámico.",
      ],
      en: [
        "Built the landing page and CMS for a wholesale wood distributor.",
        "Developed the admin dashboard with AI background removal for product images.",
        "Implemented ISR with Supabase for dynamic content management.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
  },
  {
    company: "Freelance",
    period: { es: "2024", en: "2024" },
    role: { es: "Desarrollador blockchain", en: "Blockchain Developer" },
    items: {
      es: [
        "Personalicé una billetera caliente de Bitcoin (AQUA).",
        "Trabajé el frontend en Flutter y el núcleo en Rust.",
      ],
      en: ["Customized a Bitcoin hot wallet (AQUA).", "Worked on the Flutter frontend and the Rust core."],
    },
    stack: ["Flutter", "Dart", "Rust"],
  },
];

export const SKILLS: { title: Text; skills: Record<Lang, string[]> }[] = [
  {
    title: { es: "Lenguajes", en: "Languages" },
    skills: both("Python", "TypeScript", "Rust", "SQL", "Java", "C#", "PHP", "Dart", "OpenGL"),
  },
  {
    title: { es: "Backend y arquitectura", en: "Backend and architecture" },
    skills: {
      es: ["Desarrollo backend", "APIs REST", "Autenticación", "Arquitecturas escalables"],
      en: ["Backend development", "REST APIs", "Authentication", "Scalable architectures"],
    },
  },
  {
    title: { es: "Inteligencia artificial", en: "AI and machine learning" },
    skills: {
      es: ["Chatbots", "Prompt engineering", "Fine-tuning", "NLP", "Generación de imágenes", "ComfyUI", "scikit-learn", "PyTorch"],
      en: ["Chatbots", "Prompt engineering", "Fine-tuning", "NLP", "Image generation", "ComfyUI", "scikit-learn", "PyTorch"],
    },
  },
  {
    title: { es: "Automatización y datos", en: "Automation and data" },
    skills: {
      es: ["RPA", "n8n", "Orquestación de flujos", "Selenium", "Web scraping", "Extracción de datos"],
      en: ["RPA", "n8n", "Workflow orchestration", "Selenium", "Web scraping", "Data extraction"],
    },
  },
  { title: { es: "Frontend", en: "Frontend" }, skills: both("React", "Next.js", "Zustand", "Flutter") },
  {
    title: { es: "Nube y herramientas", en: "Cloud and tools" },
    skills: both("PostgreSQL", "Supabase", "Redis", "Vercel", "Linux", "VPS", "Git"),
  },
  {
    title: { es: "Liderazgo y producto", en: "Leadership and product" },
    skills: {
      es: ["Gestión de equipos", "Capacitación técnica", "Desarrollo de producto", "Diseño y pruebas de UX", "Jira"],
      en: ["Team management", "Technical training", "Product development", "UX design and testing", "Jira"],
    },
  },
];

export const EDUCATION: { period: string; text: Text }[] = [
  {
    period: "2022–2026",
    text: {
      es: "Licenciatura en Ciencias de la Computación (equivale a B.Sc. + M.Sc.), UBA",
      en: "Licentiate (B.Sc. + M.Sc.) in Computer Science, University of Buenos Aires (UBA)",
    },
  },
  {
    period: "2018–2022",
    text: {
      es: "B.Sc. en Ciencia de Datos, UBA",
      en: "B.Sc. in Data Science, University of Buenos Aires (UBA)",
    },
  },
];

export const SPOKEN: Text = {
  es: "Español (nativo) e inglés (C1)",
  en: "Spanish (native) and English (C1)",
};

export const HARDWARE: Text = {
  es: "4 NVIDIA RTX 3090 (96 GB de VRAM) para correr modelos de IA localmente",
  en: "4 NVIDIA RTX 3090 GPUs (96 GB of VRAM) to run AI models locally",
};

function both(...skills: string[]): Record<Lang, string[]> {
  return { es: skills, en: skills };
}

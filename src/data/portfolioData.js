// data/portfolioData.js
export const portfolioData = {
  personal: {
    name: "Santiago Icasuriaga",
    title: "Front-end Developer",
    tagline:
      "Diseño y desarrollo interfaces web modernas, responsive y centradas en la experiencia del usuario.",
    location: "Uruguay",
    email: "icasuriagadeveloper@gmail.com",
    github: "https://github.com/Snt1ago",
    linkedin: "https://www.linkedin.com/in/santiago-icasuriaga-762360325/",
    avatar: "/images/1756351964366.png",
  },

  skills: {
    herramientas: [
      {
        category: "Lenguajes y Frameworks",
        items: [
          "JavaScript (ES6+)",
          "React 19",
          "Next.js 16+",
          "HTML5 / CSS3",
          "Tailwind CSS v4",
          "Node.js",
        ],
      },
      {
        category: "Ecosistema y Librerías",
        items: [
          "Zustand",
          "Prisma ORM",
          "NextAuth.js",
          "PayPal API",
          "Git / GitHub",
          "Figma",
          "VS Code",
        ],
      },
    ],
    habilidades: [
      {
        category: "Conceptos Core",
        items: [
          "Responsive Design",
          "UX/UI Design",
          "SEO",
          "Performance Optimization",
        ],
      },
      {
        category: "Metodologías y Extras",
        items: [
          "Metodología Scrumban",
          "Metodologías Ágiles",
          "E-commerce Architecture",
          "AI Integration",
        ],
      },
    ],
  },

  projects: [
    {
      id: 1,
      slug: "duoshorts-ecommerce",
      title: "DuoShorts - E-commerce de Alto Rendimiento",
      shortTitle: "DuoShorts E-commerce",
      description:
        "Plataforma de comercio electrónico robusta, escalable y orientada al rendimiento, enfocada en una experiencia de usuario fluida.",
      tech: ["Next.js 16+", "React 19", "Tailwind CSS v4", "Prisma", "Zustand"],
      demo: "#",
      github: "https://github.com/Snt1ago/E-commerce",
      image: "/images/logo.svg",
      metrics: "Diseño responsive • UX optimizado",
      period: "Ene 2026 - Feb 2026",
      methodology: "Scrumban",
      fullDescription:
        "Desarrollé una plataforma de comercio electrónico robusta, escalable y orientada al rendimiento, enfocada en una experiencia de usuario fluida. El proyecto incluye catálogo dinámico de productos, carrito de compras, panel de administración completo y una integración de pagos segura.",
      solution:
        "Resuelve el conflicto entre dinamismo y visibilidad. El uso de SSR/SSG soluciona los problemas de indexación en buscadores (SEO) que tienen las aplicaciones tradicionales.",
      value:
        "En un mercado donde se prevé que la IA aporte 31 mil millones de dólares al e-commerce, integrar recomendaciones con IA responde a la tendencia de hiperpersonalización necesaria para aumentar la tasa de conversión.",
      stack: [
        { label: "Framework", value: "Next.js 16+ (App Router) con React 19" },
        {
          label: "Estilos",
          value: "Tailwind CSS v4 (diseño moderno y ultra-rápido)",
        },
        {
          label: "Gestión de Estado",
          value: "Zustand para manejo eficiente del carrito y preferencias",
        },
        { label: "Base de Datos & ORM", value: "Prisma ORM + SQLite" },
        {
          label: "Autenticación",
          value: "NextAuth.js v5 (Beta) con roles (Admin / User)",
        },
        {
          label: "Pagos",
          value: "Integración con PayPal mediante Server Actions",
        },
      ],
      features: [
        "Catálogo Dinámico: Filtros avanzados por marca, deporte y género",
        "Panel de Administración: CRUD completo para productos e inventario",
        "UX/UI: Diseño responsivo, optimización de imágenes con next/image y animaciones fluidas",
        "Seguridad: Rutas protegidas y autenticación mediante middleware",
      ],
      challenges: [
        {
          problem: "SEO en aplicaciones dinámicas",
          solution: "Metadatos dinámicos y sitemap.ts nativo de Next.js",
        },
        {
          problem: "Gestión de estado complejo (carrito)",
          solution:
            "Zustand con persistencia para mantener la sesión tras recargas",
        },
      ],
    },
  ],

  experience: [
    {
      company: "Freelance",
      position: "Front-end Developer",
      period: "2024 - Presente",
      description: [
        "Desarrollo de interfaces web modernas para proyectos reales",
        "Diseño UI/UX centrado en la experiencia del usuario",
        "Implementación de diseños responsive y optimizados para SEO",
      ],
      tech: ["React", "Tailwind CSS", "JavaScript", "Figma"],
    },
    {
      company: "Formación autodidacta",
      position: "Estudiante de Desarrollo Web",
      period: "2023 - 2024",
      description: [
        "Completé múltiples proyectos prácticos de JavaScript y CSS",
        "Aprendí frameworks modernos como React y Tailwind CSS",
        "Contribuí a proyectos open source en GitHub",
      ],
      tech: ["HTML", "CSS", "JavaScript", "Git"],
    },
  ],
};

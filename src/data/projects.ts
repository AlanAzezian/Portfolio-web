import type { Language } from "@/lib/translations";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface TechDecision {
  name: string;
  reason: LocalizedText;
}

export interface GalleryItem {
  badge: LocalizedText;
  viewport: string;
  title: LocalizedText;
  description: LocalizedText;
  image?: string;
}

export interface Project {
  slug: string;
  featured: boolean;
  year: string;
  domainLabel: string;
  liveUrl?: string;
  githubUrl?: string;
  coverImage?: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  heroSubtitle: LocalizedText;
  role: LocalizedText;
  type: LocalizedText;
  stack: string[];
  highlightMetric?: LocalizedText;
  challenge: {
    summary: LocalizedText;
    points: {
      es: string[];
      en: string[];
    };
  };
  solution: {
    summary: LocalizedText;
    points: {
      es: string[];
      en: string[];
    };
  };
  techDecisions: TechDecision[];
  gallery: {
    desktop: GalleryItem;
    mobile: GalleryItem;
  };
  nextSlug: string;
}

export const projects: Project[] = [
  {
    slug: "perfumar",
    featured: true,
    year: "2026",
    domainLabel: "perfum-art-web.vercel.app",
    liveUrl: "https://perfum-art-web.vercel.app",
    githubUrl: "https://github.com/AlanAzezian/PerfumArt-Web",
    coverImage: "/projects/perfumar/cover.png",
    title: {
      es: "PerfumArt",
      en: "PerfumArt",
    },
    shortDesc: {
      es: "Aplicación web full-stack para gestión integral de laboratorio de perfumería de autor: control de materias primas, biblioteca de fórmulas y acordes, simulador olfativo interactivo, calculadora de lotes y seguimiento de maceración.",
      en: "Full-stack web application for artisanal perfumery lab management: raw materials inventory, formula and accord library, interactive olfactory simulator, batch calculator, and maceration tracking.",
    },
    heroSubtitle: {
      es: "Plataforma web full-stack de gestión de laboratorio de perfumería, formulación, lotes y maceración en producción.",
      en: "Production full-stack web platform for perfumery lab management, formulation, batch calculation, and maceration tracking.",
    },
    role: {
      es: "Desarrollador Full-Stack",
      en: "Full-Stack Developer",
    },
    type: {
      es: "Aplicación Web Full-Stack",
      en: "Full-Stack Web App",
    },
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Recharts"],
    highlightMetric: {
      es: "Next.js App Router · Supabase Auth & PostgreSQL · Recharts",
      en: "Next.js App Router · Supabase Auth & PostgreSQL · Recharts",
    },
    challenge: {
      summary: {
        es: "Formular perfumes artesanales en planillas sueltas genera errores de dilución, falta de trazabilidad entre lotes en maceración y pérdida de control sobre el stock de materias primas.",
        en: "Formulating artisanal fragrances in disconnected spreadsheets leads to dilution errors, lack of batch traceability during maceration, and poor visibility over raw material stock.",
      },
      points: {
        es: [
          "Modelar relaciones complejas entre materias primas, acordes reutilizables, fórmulas completas y lotes en maceración.",
          "Validar concentraciones, porcentajes y escalado de volúmenes sin margen de error en la calculadora de producción.",
          "Ofrecer autenticación segura por usuario y visualización clara del perfil olfativo en escritorio y móvil.",
        ],
        en: [
          "Model complex relationships across raw materials, reusable accords, full formulas, and macerating batches.",
          "Validate concentrations, percentages, and volume scaling accurately in the production batch calculator.",
          "Deliver secure per-user authentication and clear olfactory profile visualization on desktop and mobile.",
        ],
      },
    },
    solution: {
      summary: {
        es: "Diseñé y construí una aplicación full-stack con Next.js 16 (App Router + Server Actions), TypeScript estricto y Supabase, integrando módulos de inventario, formulación, simulador olfativo y dashboard de lotes.",
        en: "Designed and built a full-stack app with Next.js 16 (App Router + Server Actions), strict TypeScript, and Supabase, unifying inventory, formulation, olfactory simulation, and a batch tracking dashboard.",
      },
      points: {
        es: [
          "Dashboard de Lotes y Maceración con KPIs en tiempo real, estado de reposo y alertas de disponibilidad.",
          "Biblioteca de Fórmulas y Acordes con alta legibilidad, acceso directo por tipo y validaciones de esquemas con Zod.",
          "Simulador olfativo interactivo con gráficos Recharts y preferencias de accesibilidad (tema, contraste y escala tipográfica).",
        ],
        en: [
          "Batches & Maceration dashboard with real-time KPIs, aging status, and readiness indicators.",
          "High-readability Formula & Accord library with direct type access and Zod schema validation.",
          "Interactive olfactory simulator powered by Recharts plus built-in accessibility controls (theme, contrast, and text scaling).",
        ],
      },
    },
    techDecisions: [
      {
        name: "Next.js 16",
        reason: {
          es: "App Router, Server Actions y rutas protegidas con SSR",
          en: "App Router, Server Actions, and SSR-protected routes",
        },
      },
      {
        name: "Supabase",
        reason: {
          es: "Autenticación SSR (@supabase/ssr) y base de datos PostgreSQL",
          en: "SSR authentication (@supabase/ssr) and PostgreSQL database",
        },
      },
      {
        name: "TypeScript & Zod",
        reason: {
          es: "Tipado estricto y validación en tiempo de ejecución para cálculos de fórmulas",
          en: "Strict typing and runtime validation for formula calculations",
        },
      },
      {
        name: "Recharts",
        reason: {
          es: "Visualización de pirámides olfativas, KPIs y métricas de lotes",
          en: "Visualization of olfactory pyramids, KPIs, and batch metrics",
        },
      },
      {
        name: "Tailwind CSS v4",
        reason: {
          es: "Sistema de diseño adaptable con modos de contraste y escala",
          en: "Adaptive design system with contrast and scaling modes",
        },
      },
    ],
    gallery: {
      desktop: {
        badge: {
          es: "ESCRITORIO · LABORATORIO",
          en: "DESKTOP · LAB WORKSPACE",
        },
        viewport: "1280px",
        title: {
          es: "Interfaz principal y gestión de laboratorio",
          en: "Main interface & lab management",
        },
        description: {
          es: "Acceso centralizado a inventario, biblioteca de fórmulas, simulador olfativo y calculadora de lotes.",
          en: "Centralized access to inventory, formula library, olfactory simulator, and batch calculator.",
        },
        image: "/projects/perfumar/desktop.png",
      },
      mobile: {
        badge: {
          es: "MÓVIL · RESPONSIVE",
          en: "MOBILE · RESPONSIVE",
        },
        viewport: "390px",
        title: {
          es: "Consulta ágil en dispositivos móviles",
          en: "Fast mobile access on the go",
        },
        description: {
          es: "Diseño responsive preparado para consultar fórmulas, proporciones y lotes desde el celular en el taller.",
          en: "Responsive layout tailored to check formulas, ratios, and batches directly from a phone in the studio.",
        },
        image: "/projects/perfumar/mobile.png",
      },
    },
    nextSlug: "web-agustin",
  },
  {
    slug: "web-agustin",
    featured: false,
    year: "2026",
    domainLabel: "agustin-fabrizio.vercel.app",
    liveUrl: "https://agustin-fabrizio.vercel.app/",
    githubUrl: "https://github.com/AlanAzezian/web-portfolio-agustin",
    coverImage: "/projects/web-agustin/cover.png",
    title: {
      es: "Agustín Fabrizio — Arquitectura",
      en: "Agustín Fabrizio — Architecture",
    },
    shortDesc: {
      es: "Portfolio editorial y CMS a medida para arquitecto (FADU, UBA), con animaciones GSAP, scroll suave, editor rich-text TipTap y reordenamiento drag-and-drop respaldado por Supabase.",
      en: "Editorial portfolio and custom CMS for an architect (FADU, UBA), featuring GSAP animations, smooth scrolling, a TipTap rich-text editor, and drag-and-drop sorting backed by Supabase.",
    },
    heroSubtitle: {
      es: "Portfolio profesional autoadministrable de arquitectura, modelado BIM y visualización hiperrealista.",
      en: "Self-managed professional portfolio for contemporary architecture, BIM modeling, and photorealistic visualization.",
    },
    role: {
      es: "Desarrollador Full-Stack",
      en: "Full-Stack Developer",
    },
    type: {
      es: "Proyecto Cliente",
      en: "Client Project",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "GSAP", "TipTap"],
    challenge: {
      summary: {
        es: "Un estudio de arquitectura y visualización 3D necesita una estética editorial minimalista de alto impacto visual sin sacrificar autonomía para publicar, editar y reordenar obras sin tocar código.",
        en: "An architecture and 3D visualization practice needs a high-impact minimalist editorial aesthetic while retaining full autonomy to publish, edit, and reorder projects without touching code.",
      },
      points: {
        es: [
          "Presentar renders arquitectónicos de alta resolución con transiciones fluidas y tiempos de carga rápidos.",
          "Construir un panel de administración propio (/admin) para gestionar textos enriquecidos, galerías y el orden visual de los proyectos.",
          "Cuidar el SEO técnico, metadatos Open Graph dinámicos y la legibilidad tipográfica en cualquier pantalla.",
        ],
        en: [
          "Showcase high-resolution architectural renders with fluid transitions and fast load times.",
          "Build a custom admin panel (/admin) to manage rich-text descriptions, galleries, and project display order.",
          "Ensure strong technical SEO, dynamic Open Graph images, and refined typography across all devices.",
        ],
      },
    },
    solution: {
      summary: {
        es: "Desarrollé un sitio en Next.js 16 con estética editorial, animaciones orquestadas con GSAP, Framer Motion y Lenis, conectado a un CMS privado en Supabase con TipTap y DnD Kit.",
        en: "Built a Next.js 16 editorial website with animations orchestrated via GSAP, Framer Motion, and Lenis, powered by a private Supabase CMS with TipTap and DnD Kit.",
      },
      points: {
        es: [
          "Panel /admin integrado con editor rich-text TipTap y ordenamiento drag-and-drop (@dnd-kit/sortable) sincronizado con Supabase.",
          "Secciones dedicadas para Proyectos, Servicios y Bio con scroll suave (Lenis) y overlay editorial animado.",
          "Generación dinámica de íconos y Open Graph images con App Router y despliegue continuo en Vercel.",
        ],
        en: [
          "Integrated /admin panel featuring a TipTap rich-text editor and drag-and-drop reordering (@dnd-kit/sortable) synced to Supabase.",
          "Dedicated Projects, Services, and Bio pages enhanced with Lenis smooth scroll and an animated editorial overlay.",
          "Dynamic icon and Open Graph image generation via Next.js App Router with continuous deployment on Vercel.",
        ],
      },
    },
    techDecisions: [
      {
        name: "Next.js 16 & React 19",
        reason: {
          es: "App Router, rutas API, optimización de renders y SEO técnico",
          en: "App Router, API routes, render image optimization, and technical SEO",
        },
      },
      {
        name: "Supabase",
        reason: {
          es: "Persistencia de obras, contenido editorial y almacenamiento multimedia",
          en: "Project persistence, editorial content, and media storage",
        },
      },
      {
        name: "TipTap & DnD Kit",
        reason: {
          es: "CMS a medida con edición rich-text y reordenamiento drag-and-drop",
          en: "Custom CMS with rich-text editing and drag-and-drop sorting",
        },
      },
      {
        name: "GSAP, Framer Motion & Lenis",
        reason: {
          es: "Coreografía de animaciones editoriales y desplazamiento suave",
          en: "Editorial motion choreography and smooth scrolling",
        },
      },
    ],
    gallery: {
      desktop: {
        badge: {
          es: "ESCRITORIO · PROYECTOS",
          en: "DESKTOP · PROJECTS",
        },
        viewport: "1280px",
        title: {
          es: "Catálogo editorial de obras y visualización",
          en: "Editorial catalog of architectural works",
        },
        description: {
          es: "Grilla limpia centrada en fotografía arquitectónica, modelado BIM y renders de alta resolución.",
          en: "Clean grid centered on architectural photography, BIM modeling, and high-res renders.",
        },
        image: "/projects/web-agustin/desktop.png",
      },
      mobile: {
        badge: {
          es: "MÓVIL · PORTADA",
          en: "MOBILE · LANDING",
        },
        viewport: "390px",
        title: {
          es: "Experiencia editorial responsive",
          en: "Responsive editorial experience",
        },
        description: {
          es: "Navegación adaptada a dispositivos móviles manteniendo la identidad minimalista del estudio.",
          en: "Mobile-adapted navigation preserving the studio's minimalist visual identity.",
        },
        image: "/projects/web-agustin/mobile.png",
      },
    },
    nextSlug: "proyecto-personal",
  },
  {
    slug: "proyecto-personal",
    featured: false,
    year: "2026",
    domainLabel: "aixa-nails.vercel.app",
    liveUrl: "https://aixa-nails.vercel.app",
    githubUrl: "https://github.com/AlanAzezian/aixa-nails",
    coverImage: "/projects/proyecto-personal/cover.png",
    title: {
      es: "Aixa Nails",
      en: "Aixa Nails",
    },
    shortDesc: {
      es: "Sitio web y sistema de reserva de turnos online para manicurista profesional a domicilio en Zona Norte, con galería real de trabajos, catálogo de servicios y panel de administración en Supabase.",
      en: "Website and online booking system for a mobile nail artist in Zona Norte, featuring a real-work gallery, service catalog, and a Supabase-powered admin dashboard.",
    },
    heroSubtitle: {
      es: "Plataforma web de marca personal, catálogo de servicios y reserva de turnos online con panel de gestión.",
      en: "Personal brand web platform, services catalog, and online appointment booking with an admin dashboard.",
    },
    role: {
      es: "Diseño UI & Desarrollo Full-Stack",
      en: "UI Design & Full-Stack Development",
    },
    type: {
      es: "Proyecto Cliente",
      en: "Client Project",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Framer Motion"],
    challenge: {
      summary: {
        es: "Coordinar turnos, precios y referencias de diseños únicamente por mensajes directos consumía demasiado tiempo y dificultaba mostrar el catálogo real de trabajos de forma profesional.",
        en: "Coordinating appointments, pricing, and design references exclusively through DMs was time-consuming and made it hard to showcase real work professionally.",
      },
      points: {
        es: [
          "Transmitir una identidad visual elegante y cálida que refleje el estilo artesanal de la marca.",
          "Permitir que las clientas exploren servicios, vean trabajos reales y reserven turnos online desde el celular.",
          "Brindar un panel privado para administrar disponibilidad, servicios y reservas sin depender de terceros.",
        ],
        en: [
          "Convey an elegant, warm visual identity that matches the brand's artisanal style.",
          "Let clients browse services, inspect real nail art work, and book appointments directly from mobile.",
          "Provide a private admin dashboard to manage availability, services, and bookings independently.",
        ],
      },
    },
    solution: {
      summary: {
        es: "Construí una web full-stack con Next.js 16 y Supabase que une una landing editorial con galería de fotos reales (/trabajos), servicios (/servicios), flujo de reservas (/reservar) y panel /admin.",
        en: "Built a full-stack Next.js 16 and Supabase web app combining an editorial landing with a real photo gallery (/trabajos), services (/servicios), online booking (/reservar), and an /admin panel.",
      },
      points: {
        es: [
          "Sistema de reservas interactivo conectado a Supabase con confirmación visual y gestión centralizada.",
          "Panel de administración protegido (/admin/login y /admin/dashboard) con autenticación SSR (@supabase/ssr).",
          "Animaciones sutiles con Framer Motion y scroll suave con Lenis, priorizando carga rápida y fotos reales.",
        ],
        en: [
          "Interactive booking flow backed by Supabase with visual confirmation and centralized management.",
          "Protected admin panel (/admin/login and /admin/dashboard) secured with SSR authentication (@supabase/ssr).",
          "Subtle Framer Motion animations and Lenis smooth scrolling, prioritizing fast loads and real photography.",
        ],
      },
    },
    techDecisions: [
      {
        name: "Next.js 16 & React 19",
        reason: {
          es: "Renderizado rápido, rutas dedicadas y SEO local para Zona Norte",
          en: "Fast rendering, dedicated routes, and local SEO optimization",
        },
      },
      {
        name: "Supabase",
        reason: {
          es: "Base de datos de turnos, servicios y autenticación del panel admin",
          en: "Appointments and services database plus admin authentication",
        },
      },
      {
        name: "Tailwind CSS v4",
        reason: {
          es: "Paleta editorial a medida y experiencia mobile-first",
          en: "Bespoke editorial palette and mobile-first responsiveness",
        },
      },
      {
        name: "Framer Motion & Lenis",
        reason: {
          es: "Micro-interacciones fluidas y navegación suave en galería",
          en: "Fluid micro-interactions and smooth gallery navigation",
        },
      },
    ],
    gallery: {
      desktop: {
        badge: {
          es: "ESCRITORIO · GALERÍA DE TRABAJOS",
          en: "DESKTOP · WORK GALLERY",
        },
        viewport: "1280px",
        title: {
          es: "Galería editorial con fotografías reales",
          en: "Editorial gallery with real photography",
        },
        description: {
          es: "Exhibición cuidada de diseños en esmaltado semipermanente, polygel y soft gel.",
          en: "Curated showcase of semi-permanent polish, polygel, and soft gel designs.",
        },
        image: "/projects/proyecto-personal/desktop.png",
      },
      mobile: {
        badge: {
          es: "MÓVIL · RESERVA DE TURNOS",
          en: "MOBILE · ONLINE BOOKING",
        },
        viewport: "390px",
        title: {
          es: "Flujo móvil de reserva directa",
          en: "Mobile-first booking flow",
        },
        description: {
          es: "Pensado para clientas que llegan desde Instagram y reservan su turno en pocos pasos.",
          en: "Designed for clients arriving from Instagram to book their appointment in a few taps.",
        },
        image: "/projects/proyecto-personal/mobile.png",
      },
    },
    nextSlug: "app-peliculas",
  },
  {
    slug: "app-peliculas",
    featured: false,
    year: "2026",
    domainLabel: "queveohoy.app (Desktop · Tauri)",
    liveUrl: undefined,
    githubUrl: undefined,
    coverImage: undefined,
    title: {
      es: "QuéVeoHoy",
      en: "QuéVeoHoy",
    },
    shortDesc: {
      es: "Aplicación de escritorio nativa (Tauri 2 + React + Rust) y backend cloud en Rust (Axum + PostgreSQL RLS) que elimina la indecisión diaria al elegir películas, series y anime con TMDB y Jikan.",
      en: "Native desktop app (Tauri 2 + React + Rust) and Rust cloud backend (Axum + PostgreSQL RLS) that removes daily choice paralysis for movies, TV shows, and anime using TMDB and Jikan.",
    },
    heroSubtitle: {
      es: "Recomendador diario inteligente y gestor de películas, series y anime con motor de estados, SQLite local y arquitectura cloud en Rust.",
      en: "Smart daily recommender and tracker for movies, series, and anime with a state-machine engine, local SQLite, and a Rust cloud backend.",
    },
    role: {
      es: "Arquitectura & Desarrollo Full-Stack",
      en: "Architecture & Full-Stack Development",
    },
    type: {
      es: "App de Escritorio & Backend Rust",
      en: "Desktop App & Rust Backend",
    },
    stack: ["React 19", "TypeScript", "Tauri 2", "Rust", "SQLite / PostgreSQL"],
    challenge: {
      summary: {
        es: "Elegir qué ver entre múltiples plataformas genera parálisis por análisis, y llevar el seguimiento episódico de series y anime suele quedar fragmentado entre distintas apps y listas.",
        en: "Choosing what to watch across streaming platforms causes choice paralysis, while tracking episodes across TV series and anime often ends up fragmented across multiple lists.",
      },
      points: {
        es: [
          "Diseñar un motor de recomendación diario persistente que priorice series en progreso sin repetir títulos descartados.",
          "Unificar metadatos heterogéneos de películas/series (TMDB API) y anime (Jikan / MyAnimeList API) bajo un mismo dominio.",
          "Evolucionar desde un prototipo local hacia una arquitectura moderna con cliente nativo liviano (Tauri 2) y API cloud segura en Rust.",
        ],
        en: [
          "Design a persistent daily recommendation engine that prioritizes in-progress series without repeating skipped titles.",
          "Unify heterogeneous metadata from movies/TV (TMDB API) and anime (Jikan / MyAnimeList API) under a single domain model.",
          "Evolve from a local prototype into a lightweight native desktop client (Tauri 2) backed by a secure Rust cloud API.",
        ],
      },
    },
    solution: {
      summary: {
        es: "Construí QuéVeoHoy 2.0 con frontend en React 19, TypeScript, Vite y Tailwind CSS v4 empaquetado en Tauri 2, junto a un workspace backend en Rust (Axum + SQLx) con PostgreSQL y Row-Level Security (RLS).",
        en: "Built QuéVeoHoy 2.0 with a React 19, TypeScript, Vite, and Tailwind CSS v4 frontend packaged with Tauri 2, paired with a Rust backend workspace (Axum + SQLx) on PostgreSQL with Row-Level Security (RLS).",
      },
      points: {
        es: [
          "Motor de reglas con máquina de estados estricta (pendiente, en progreso, pausada, abandonada, terminada) y límite anti-saturación de series simultáneas.",
          "Integración dual con TMDB y Jikan, caché local en SQLite e historial cronológico de interacciones para ajustar recomendaciones futuras.",
          "Backend cloud en Rust (queveohoy-core + queveohoy-api) con separación de roles PostgreSQL, políticas RLS por usuario y migraciones versionadas.",
        ],
        en: [
          "Rule engine with a strict state machine (pending, in-progress, paused, dropped, completed) and an anti-burnout cap on concurrent series.",
          "Dual TMDB + Jikan integration, local SQLite caching, and chronological interaction history to tune future recommendations.",
          "Rust cloud backend (queveohoy-core + queveohoy-api) featuring least-privilege PostgreSQL roles, per-user RLS policies, and versioned SQL migrations.",
        ],
      },
    },
    techDecisions: [
      {
        name: "Tauri 2 & React 19",
        reason: {
          es: "Aplicación de escritorio nativa liviana con UI moderna en TypeScript y Tailwind v4",
          en: "Lightweight native desktop app with a modern TypeScript & Tailwind v4 UI",
        },
      },
      {
        name: "Rust (Axum + SQLx)",
        reason: {
          es: "Dominio puro desacoplado (queveohoy-core) y API cloud de alto rendimiento",
          en: "Decoupled pure domain crate (queveohoy-core) and high-performance cloud API",
        },
      },
      {
        name: "SQLite & PostgreSQL RLS",
        reason: {
          es: "Persistencia local instantánea y aislamiento estricto multi-usuario en la nube",
          en: "Instant local persistence paired with strict multi-tenant cloud isolation",
        },
      },
      {
        name: "TMDB & Jikan APIs",
        reason: {
          es: "Proveedores desacoplados para cine, series y catálogo especializado de anime",
          en: "Decoupled content providers for movies, TV shows, and specialized anime data",
        },
      },
    ],
    gallery: {
      desktop: {
        badge: {
          es: "ESCRITORIO · MOTOR DIARIO",
          en: "DESKTOP · DAILY ENGINE",
        },
        viewport: "Tauri Desktop",
        title: {
          es: "Recomendación diaria y seguimiento episódico",
          en: "Daily recommendation & episode tracking",
        },
        description: {
          es: "Vista principal enfocada en una decisión a la vez con acciones rápidas y control de progreso por temporada.",
          en: "Main view focused on one decision at a time with quick actions and per-season progress tracking.",
        },
        image: undefined,
      },
      mobile: {
        badge: {
          es: "ARQUITECTURA · RUST + RLS",
          en: "ARCHITECTURE · RUST + RLS",
        },
        viewport: "Cloud API",
        title: {
          es: "Biblioteca filtrable y sincronización segura",
          en: "Filterable library & secure sync",
        },
        description: {
          es: "Filtrado combinado por tipo/estado, historial de decisiones y backend cloud en Rust con políticas RLS.",
          en: "Combined type/status filtering, decision history, and a Rust cloud backend enforcing PostgreSQL RLS.",
        },
        image: undefined,
      },
    },
    nextSlug: "perfumar",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject(): Project {
  return projects.find((project) => project.featured) ?? projects[0];
}

export function getSecondaryProjects(): Project[] {
  const featured = getFeaturedProject();
  return projects.filter((project) => project.slug !== featured.slug);
}

export function localize(text: LocalizedText, language: Language): string {
  return text[language];
}

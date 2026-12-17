export type Language = "es" | "en";

export const translations = {
  es: {
    nav: {
      projects: "Proyectos",
      experience: "Experiencia",
      stack: "Stack",
      about: "Sobre mí",
      contact: "Contacto",
      toggleTheme: "Cambiar entre modo oscuro y claro",
      languageSelector: "Selector de idioma",
      mainNav: "Navegación principal",
    },
    hero: {
      statusBadge: "Disponible para nuevos desafíos · Buenos Aires, AR",
      role: "Desarrollador Web Full-Stack",
      description:
        "Construyo aplicaciones web modernas, rápidas y escalables enfocadas en resolver problemas reales.",
      viewProjects: "Ver proyectos",
      downloadCv: "Descargar CV",
      githubAria: "GitHub de Alan Azezian",
      linkedinAria: "LinkedIn de Alan Azezian",
    },
    projects: {
      title: "Proyectos seleccionados",
      subtitle:
        "Soluciones reales diseñadas y desarrolladas en producción, priorizando rendimiento, mantenibilidad y experiencia de usuario.",
      featuredBadge: "PROYECTO DESTACADO",
      viewCaseStudy: "Ver caso de estudio",
      visitSite: "Visitar sitio",
      livePending: "Demo próximamente",
    },
    experience: {
      title: "Experiencia y Formación",
      subtitle:
        "Recorrido práctico en desarrollo web y base académica en ingeniería de software.",
      items: [
        {
          period: "Actualidad",
          active: true,
          title: "Desarrollo Web Freelance & Proyectos Reales",
          description:
            "Diseño y desarrollo de sitios y aplicaciones web a medida en producción, priorizando rendimiento, SEO técnico y experiencia móvil.",
        },
        {
          period: "En curso",
          active: false,
          title: "Tecnicatura Universitaria en Programación — UTN General Pacheco",
          description:
            "Formación sólida en arquitectura de software, bases de datos relacionales, estructuras de datos y programación orientada a objetos.",
        },
      ],
    },
    stack: {
      title: "Stack Tecnológico",
      subtitle:
        "Tecnologías y herramientas con las que diseño, construyo y despliego software en producción.",
      categories: {
        frontend: "Frontend",
        backend: "Backend & Datos",
        tools: "Herramientas & Deploy",
      },
    },
    about: {
      title: "Sobre mí",
      p1: "Soy desarrollador web Full-Stack radicado en Buenos Aires, enfocado en construir productos digitales claros, rápidos y bien estructurados. Combino el desarrollo de proyectos reales en producción con mi formación continua en la Tecnicatura Universitaria en Programación en la UTN General Pacheco.",
      p2: "Me interesa cuidar tanto la arquitectura de datos y la lógica del servidor como los detalles de interfaz, accesibilidad y rendimiento que hacen que un producto sea confiable para usuarios y equipos.",
      photoAlt: "Retrato de Alan Azezian",
      photoPlaceholder: "Foto de perfil",
    },
    contact: {
      title: "¿Tenés un proyecto o una oportunidad laboral?",
      subtitle:
        "Escribime directamente y conversemos sobre cómo puedo aportar valor a tu equipo o producto.",
      copyEmail: "Copiar correo",
      emailCopied: "¡Correo copiado!",
      sendEmail: "Enviar email",
      downloadCv: "Descargar CV",
      rights: "Alan Azezian. Todos los derechos reservados.",
      location: "Buenos Aires, Argentina",
    },
    caseStudy: {
      backToProjects: "Volver a proyectos",
      roleLabel: "Rol",
      yearLabel: "Año",
      typeLabel: "Tipo",
      viewLive: "Ver sitio en vivo",
      viewCode: "Ver código en GitHub",
      livePending: "Sitio en vivo (próximamente)",
      codePending: "Repositorio privado / próximamente",
      productionBadge: "Producción · SSL",
      challengeTitle: "El Desafío",
      solutionTitle: "La Solución",
      architectureTitle: "Arquitectura y Stack Técnico",
      architectureSubtitle:
        "Decisiones tecnológicas orientadas a estabilidad, SEO y velocidad de iteración.",
      galleryTitle: "Galería Visual",
      gallerySubtitle:
        "Vistas clave de escritorio y móvil diseñadas para ofrecer una experiencia clara y sin fricción.",
      continueExploring: "CONTINUAR EXPLORANDO",
      nextProjectPrefix: "Siguiente proyecto",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      stack: "Stack",
      about: "About",
      contact: "Contact",
      toggleTheme: "Switch between dark and light mode",
      languageSelector: "Language selector",
      mainNav: "Main navigation",
    },
    hero: {
      statusBadge: "Available for new opportunities · Buenos Aires, AR",
      role: "Full-Stack Web Developer",
      description:
        "I build modern, fast, and scalable web applications focused on solving real-world problems.",
      viewProjects: "View projects",
      downloadCv: "Download CV",
      githubAria: "Alan Azezian's GitHub",
      linkedinAria: "Alan Azezian's LinkedIn",
    },
    projects: {
      title: "Selected Projects",
      subtitle:
        "Real-world solutions designed and shipped to production, prioritizing performance, maintainability, and user experience.",
      featuredBadge: "FEATURED PROJECT",
      viewCaseStudy: "View case study",
      visitSite: "Visit site",
      livePending: "Live demo soon",
    },
    experience: {
      title: "Experience & Education",
      subtitle:
        "Hands-on web development experience backed by formal software engineering education.",
      items: [
        {
          period: "Present",
          active: true,
          title: "Freelance Web Development & Real-World Projects",
          description:
            "Designing and building custom production websites and web apps, focusing on speed, technical SEO, and mobile-first UX.",
        },
        {
          period: "In progress",
          active: false,
          title: "University Technical Degree in Programming — UTN General Pacheco",
          description:
            "Strong foundation in software architecture, relational databases, data structures, and object-oriented programming.",
        },
      ],
    },
    stack: {
      title: "Tech Stack",
      subtitle:
        "Technologies and tools I use to design, build, and deploy production software.",
      categories: {
        frontend: "Frontend",
        backend: "Backend & Data",
        tools: "Tools & Deploy",
      },
    },
    about: {
      title: "About me",
      p1: "I am a Full-Stack Web Developer based in Buenos Aires, focused on building clear, fast, and well-structured digital products. I combine shipping real-world production projects with my ongoing Programming degree at UTN General Pacheco.",
      p2: "I care equally about data architecture and server logic as I do about interface craft, accessibility, and performance that make a product reliable for both users and teams.",
      photoAlt: "Portrait of Alan Azezian",
      photoPlaceholder: "Profile photo",
    },
    contact: {
      title: "Have a project or a job opportunity?",
      subtitle:
        "Reach out directly and let's talk about how I can add value to your team or product.",
      copyEmail: "Copy email",
      emailCopied: "Email copied!",
      sendEmail: "Send email",
      downloadCv: "Download CV",
      rights: "Alan Azezian. All rights reserved.",
      location: "Buenos Aires, Argentina",
    },
    caseStudy: {
      backToProjects: "Back to projects",
      roleLabel: "Role",
      yearLabel: "Year",
      typeLabel: "Type",
      viewLive: "View live site",
      viewCode: "View code on GitHub",
      livePending: "Live site (coming soon)",
      codePending: "Private repo / coming soon",
      productionBadge: "Production · SSL",
      challengeTitle: "The Challenge",
      solutionTitle: "The Solution",
      architectureTitle: "Architecture & Tech Stack",
      architectureSubtitle:
        "Technical decisions focused on stability, SEO, and iteration speed.",
      galleryTitle: "Visual Gallery",
      gallerySubtitle:
        "Key desktop and mobile views crafted for a clear, frictionless user experience.",
      continueExploring: "CONTINUE EXPLORING",
      nextProjectPrefix: "Next project",
    },
  },
} as const;

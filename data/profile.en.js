/* English content — merged over data/profile.js (same order and indexes).
   Only texts live here: links, images, dates of creation and URLs come from profile.js.
   Months ("mai 2026"), "hoje" and common tags are translated automatically below. */
(() => {
  const PT = window.PROFILE;
  if (!PT) return;

  const MONTHS = { jan: "Jan", fev: "Feb", mar: "Mar", abr: "Apr", mai: "May", jun: "Jun", jul: "Jul", ago: "Aug", set: "Sep", out: "Oct", nov: "Nov", dez: "Dec" };
  const date = (s) => s && s.replace(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b/g, (m) => MONTHS[m]).replace(/\bhoje\b/, "present");
  const TAGS = {
    "Embarcados": "Embedded", "Atendimento": "Customer service", "Resiliência": "Resilience", "Organização": "Organization",
    "Arquitetura": "Architecture", "Inovação": "Innovation", "Gestão Ágil": "Agile management",
    "Inteligência Artificial": "Artificial Intelligence", "IA": "AI", "IA Generativa": "Generative AI",
    "Desenvolvimento de apps": "App development", "Análise de dados": "Data analysis", "Pesquisa": "Research",
    "Planejamento": "Planning", "Criação de conteúdo": "Content creation", "Comunicação": "Communication",
    "Metodologias Agile": "Agile methodologies", "Aprendizado contínuo": "Lifelong learning",
    "Custos em cloud": "Cloud costs", "Cibersegurança": "Cybersecurity",
  };
  const tags = (arr) => arr && arr.map((t) => TAGS[t] || t);

  // arrays of objects merge by index; strings and arrays of strings are replaced
  const merge = (base, over) => {
    if (over === undefined) return base;
    if (Array.isArray(over)) {
      if (!Array.isArray(base) || typeof over[0] !== "object") return over;
      return base.map((b, i) => merge(b, over[i]));
    }
    if (over && typeof over === "object" && base && typeof base === "object") {
      const out = { ...base };
      for (const k in over) out[k] = merge(base[k], over[k]);
      return out;
    }
    return over;
  };

  const EN = {
    role: "Full Stack Dev",
    headline:
      "Computer Engineer and full stack developer — C#/.NET, React, TypeScript, Python and generative AI, from requirements to cloud deployment.",
    location: "São Paulo, Brazil",
    links: { cv: "assets/Resume-Lucas-Cassidori.pdf" },

    about: [
      "I'm a Computer Engineer with an MBA in Software Engineering and a postgraduate degree in AI Engineering, and I work across the whole application lifecycle: requirements, architecture, implementation, testing, CI/CD and deployment on AWS and Azure.",
      "My foundation is C#/.NET, ASP.NET Core, Entity Framework, React, TypeScript and Next.js — plus Python, generative AI, LLMs, AI Agents, LangChain and the OpenAI API. I apply Clean Architecture, SOLID, DDD and Design Patterns to build systems that are scalable, secure and easy to maintain.",
      "I believe technology is made by people for people: communication and teamwork are part of how I deliver.",
    ],
    offCode: [
      { title: "Family", text: "I'm a Christian and go to church often; I also like going to the mall and the movies, and playing Uno, truco, dominoes..." },
      { title: "Jiu-Jitsu", text: "Not a black belt yet, but I'll get there soon." },
      { title: "Geek", text: "I enjoy movies, series and anime, and playing video games." },
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Intermediate · B2" },
    ],

    experience: [
      {
        title: "Full Stack Developer",
        place: "São Paulo · On-site",
        points: [
          "Systems and automations focused on performance, scalability and process optimization in C#, VB.NET, ASP.NET MVC, WebForms and Windows Forms.",
          "Front-ends in React, TypeScript, jQuery and Bootstrap with a focus on UX and responsiveness.",
          "SQL Server/T-SQL, REST APIs, DDD, Design Patterns and CI/CD with Azure DevOps, using AI in the development workflow.",
        ],
      },
      {
        title: "Software Engineer",
        place: "São Paulo · On-site",
        points: [
          "Software for embedded systems, robotics and web applications.",
          "Telemetry for remote device monitoring in C, C++ and JavaScript.",
          "Corporate websites and interactive web platforms in React, alongside hardware and product teams.",
        ],
        highlight: {
          title: "Telemetry Project · SET Expo 2025",
          text: "Embedded web telemetry prototype integrating an RF transmitter with real-time monitoring in the browser, using ARM SoMs and a responsive web interface, presented at Latin America's largest broadcast event.",
        },
      },
      {
        title: "Full Stack Developer",
        place: "Remote",
        points: [
          "Scalable web applications with .NET, C#, ASP.NET, Java and Spring Boot.",
          "Interfaces in AngularJS, React and TypeScript; Entity Framework with SQL Server.",
          "Agile teams with Scrum/Kanban, GitLab, GitHub and DevOps practices.",
        ],
      },
      {
        title: "Developer Trainee",
        place: "Remote",
        points: [
          "Full development cycle (SDLC), from requirements analysis to production.",
          "Building, maintaining and optimizing .NET applications with Git and continuous integration.",
        ],
      },
      {
        title: "Software Development Intern",
        place: "Remote",
        points: ["Responsive front-end components in HTML5, CSS3 and JavaScript, bug fixing and agile sprints."],
      },
      {
        title: "Driver Partner",
        place: "São Paulo",
        points: ["Over 2,000 riders served with a 5-star average while transitioning into tech."],
      },
      {
        title: "Administrative Apprentice",
        place: "São Paulo",
        points: ["Managed patient records with confidentiality and compliance (LGPD, Brazil's data protection law) and supported scheduling."],
      },
    ],

    education: [
      {
        degree: "Postgraduate Degree",
        title: "AI Engineering",
        points: [
          { h: "AI Engineering & Machine Learning", t: "Deep Learning, Reinforcement Learning, Machine Learning, Computer Vision and NLP applied to intelligent solutions." },
          { h: "Generative AI & LLMs", t: "Generative text and image models, LLMs, Prompt Engineering, feature engineering and recommender systems." },
          { h: "MLOps & LLMOps", t: "Development, deployment, monitoring and scaling of AI solutions." },
          { h: "AI + Software & Cloud", t: "AI integrated into software, Cloud Computing, clean architecture, DevOps, containers and vector databases." },
          { h: "Innovation & Data-Driven", t: "AI, Data Science and Software Engineering to turn complex problems into practical, scalable solutions." },
        ],
      },
      {
        title: "Software Engineering",
        points: [
          { h: "Software Architecture", t: "Design Patterns, SOLID, Clean Code and scalable, robust solutions." },
          { h: "Development & APIs", t: "Java, Python, JavaScript, Go and C#, with RESTful APIs, service integration and Microservices." },
          { h: "Cloud & DevOps", t: "AWS, Azure, Docker, Kubernetes, CI/CD, DevOps and DevSecOps." },
          { h: "Quality & Agility", t: "Scrum, Kanban, Lean, XP, TDD and automated testing." },
          { h: "Technical Leadership", t: "Project management and architectural decisions focused on innovation, security and performance." },
        ],
      },
      {
        title: "Digital Innovation",
        points: [
          { h: "Technology & AI", t: "IT technologies and solutions, Artificial Intelligence and Machine Learning applied to innovation." },
          { h: "Data & Cloud", t: "Business Intelligence, Big Data and Cloud Computing to support decision-making." },
          { h: "Agile Management", t: "Agile project management, planning and collaboration in multidisciplinary teams." },
          { h: "Innovation Ecosystems", t: "Innovation management, digital transformation and emerging technologies." },
          { h: "Processes & Digitization", t: "Process reengineering, automation and continuous improvement." },
        ],
      },
      {
        degree: "Postgraduate Degree",
        title: "Robotics Engineering",
        points: [
          { h: "Automation & Robotics", t: "Industrial automation, control systems, robotics and programmable logic." },
          { h: "Embedded Systems", t: "C, Assembly, microcontrollers, hardware/software integration and digital systems." },
          { h: "AI & Machine Learning", t: "ML and AI applied to automation, control and industrial process optimization." },
          { h: "Cyber-Physical & Industry 4.0", t: "Smart manufacturing, cyber-physical systems and digital transformation." },
          { h: "Engineering & Safety", t: "Electrical systems, technological materials and system protection." },
        ],
      },
      {
        degree: "Bachelor of Engineering",
        title: "Computer Engineering",
        points: [
          { h: "Programming & Development", t: "C, Python, Java, development and modeling of complex systems." },
          { h: "AI & Data", t: "Data analysis, Machine Learning, AI, mathematical modeling and simulation." },
          { h: "Embedded & IoT", t: "Arduino, ARM and PIC microcontrollers in automation projects." },
          { h: "Engineering & Technology", t: "Digital electronics, applied physics, materials and digital systems." },
          { h: "Management & Innovation", t: "Project, operations and quality management." },
        ],
      },
    ],

    skillGroups: [
      { name: "Languages" }, { name: "Front-end" }, { name: "Back-end" }, { name: "Databases" },
      { name: "Cloud & DevOps" }, { name: "AI & Automation" }, { name: "Architecture" }, { name: "Tools" },
    ],

    // same order as profile.js: fluxokanban, comunidadedejesus, mrfcrossfit, akatsukibjj, robtattoo, universo3d, duhbikepoint
    projects: [
      {
        kind: "Web app · SaaS",
        text: "Collaborative Kanban for teams: projects with columns and cards, members, due dates, files, comments and real-time updates. Installable as an app (PWA), in Portuguese and English.",
        shots: [
          "Login", "Project Kanban board", "Project list", "Card details", "New card", "Search and filters",
          "Moving a card", "Project overview", "Teams", "Members and invites", "Notifications", "Dark theme",
          "Appearance and language", "My account", "Sign up", "New project", "Kanban and card on mobile",
        ],
      },
      {
        kind: "Website · Church",
        text: "Website for Comunidade de Jesus church in São Paulo: 3D opening with a cross of light over mountains, a 3D lantern, a countdown to the next service, Pix donations with QR code and the CJ Podcast player.",
        shots: ["3D opening", "About us with 3D lantern", "Services with countdown", "Tithes and offerings via Pix", "CJ Podcast", "Mobile app"],
      },
      {
        name: "MRF CrossFit",
        kind: "Landing page · CrossFit coach",
        text: "Landing page for Coach Marcio Rancan Filho (CrossFit, HYROX and personal training): hero with looping videos, light and dark themes, a pure-CSS iPhone mockup and SEO with structured data.",
        shots: ["Hero in dark theme", "Hero in light theme", "About the coach", "Training programs", "Prepare Seu Corpo app", "Contact"],
      },
      {
        kind: "Landing page · Jiu-Jitsu academy",
        text: "Landing page for an Akatsuki-inspired Jiu-Jitsu academy: a 3D Sharingan that follows the cursor, Amaterasu as a WebGL shader, a crow transition, belt cards with 3D tilt and a recruitment form.",
        shots: ["Hero with 3D Sharingan", "Amaterasu and Mangekyō", "Organization", "Belt ranks", "Jutsus", "Plans"],
      },
      {
        kind: "Landing page · Tattoo studio",
        text: "Black-and-gold landing page for a tattoo artist: procedural panther-fur background, a 3D-modeled tattoo machine, a filterable carousel gallery and booking straight through WhatsApp.",
        shots: ["Home", "About the artist", "3D tattoo machine", "Work gallery", "Styles"],
      },
      {
        name: "Universo da Imaginação 3D",
        kind: "Website · 3D printing store",
        text: "Website for a 3D printing store with interactive Three.js objects: a printer that prints as you scroll, pieces to spin, a glow-in-the-dark mode and a custom keychain with live preview.",
        shots: ["Home", "3D printer animated by scroll", "3D creations to spin", "Glow-in-the-dark section", "Custom keychain"],
      },
      {
        kind: "Landing page · Bike repair shop",
        text: "Landing page for a bike shop in São Paulo: logo as a 3D coin inside a wheel, a carbon road bike that assembles piece by piece as you scroll, a 3D carousel gallery and a hidden Supabase CMS to edit all content.",
        shots: ["Hero with 3D wheel", "3D bike assembling", "3D bike assembled", "Services", "Bike types", "Carousel gallery"],
      },
    ],
  };

  const out = merge(PT, EN);
  out.experience = out.experience.map((e) => ({ ...e, period: date(e.period), tags: tags(e.tags) }));
  out.education = out.education.map((e) => ({ ...e, period: date(e.period), tags: tags(e.tags) }));
  out.certificates = out.certificates.map((c) => ({ ...c, issued: date(c.issued), expires: date(c.expires), skills: tags(c.skills) }));
  out.projects = out.projects.map((p) => ({ ...p, tags: tags(p.tags) }));
  window.PROFILE_EN = out;
})();

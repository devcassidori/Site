/* English content, merged over data/profile.js (same order and indexes).
   Only texts live here: links, images, dates of creation and URLs come from profile.js.
   Months ("mai 2026") and common tags are translated automatically below. */
(() => {
  const PT = window.PROFILE;
  if (!PT) return;

  const MONTHS = { jan: "Jan", fev: "Feb", mar: "Mar", abr: "Apr", mai: "May", jun: "Jun", jul: "Jul", ago: "Aug", set: "Sep", out: "Oct", nov: "Nov", dez: "Dec" };
  const date = (s) => s && s.replace(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b/g, (m) => MONTHS[m]).replace(/^desde /, "since ").replace(" a ", " to ");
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
    role: "Full Stack Developer",
    headline:
      "I'm Lucas Cassidori, a computer engineer. I build software from start to finish: the part you see, the part working behind it, and the artificial intelligence that takes repetitive tasks off your desk.",
    location: "São Paulo, Brazil",
    links: { cv: "assets/Resume-Lucas-Cassidori.pdf" },

    about: [
      "I'm a computer engineer with an MBA in Software Engineering and a postgraduate degree in AI Engineering. I handle the whole project: understanding what you need, planning, coding, testing and putting it online on Amazon (AWS) or Microsoft (Azure) servers.",
      "Day to day I use C#/.NET, ASP.NET Core and Entity Framework for the part visitors don't see, and React, TypeScript and Next.js for the part they do. For artificial intelligence I work with Python, LangChain, the OpenAI API and LLMs, the language models behind tools like ChatGPT. I also follow practices that keep code organized (Clean Architecture, SOLID, DDD and Design Patterns), because a tidy system is safer, grows better and costs less to change later.",
      "To me, technology is made by people, for people. So I talk a lot, explain what I'm doing and enjoy working in a team.",
    ],
    services: [
      { title: "Websites and landing pages", cta: "I want a website",
        text: "A website that presents your business, or a landing page, which is a single page made to get visitors to contact you. It works well on phones, comes ready to show up on Google (that's what SEO means) and has a button straight to your WhatsApp." },
      { title: "Custom web systems", cta: "I want a system",
        text: "A program that opens in the browser with nothing to install. It can be a control panel, a client area or a tool for your team, with a login and a database, which is where the information is stored. I use React, Next.js and C#/.NET." },
      { title: "Interactive 3D websites", cta: "I want a 3D website",
        text: "Your product or logo in three dimensions, turning and reacting as people scroll or touch the screen. It opens in the browser like any other site." },
      { title: "AI agents and automation", cta: "I want an AI agent",
        text: "An AI agent is a program that understands what people write and does the task: it answers questions, looks things up, fills in spreadsheets. I connect it to the tools you already use, with OpenAI (makers of ChatGPT), Anthropic (makers of Claude), LangChain and n8n." },
    ],
    process: [
      { title: "Conversation", text: "You tell me what you need, who it's for and what you already have. Use your own words, no tech terms needed." },
      { title: "Proposal", text: "You get in writing what will be done, how long it takes and how much it costs." },
      { title: "Development", text: "I build it and send you a preview link, so you can watch it take shape and ask for changes along the way." },
      { title: "Launch", text: "The project goes live on your domain (the site's address, like yourcompany.com), tested on phone and computer." },
    ],
    faq: [
      { q: "What is an AI agent?", a: "It's a program that uses artificial intelligence to understand a request in everyday language and act on it. A bot with canned replies only repeats what was typed in. An agent can check a calendar or a spreadsheet, for example, and answer based on what it finds." },
      { q: "What's the difference between a website and a system?", a: "A website presents: it shows who you are, what you sell and how to reach you. A system does work: it has a login, stores information and helps run the day, like an order tracker. You can have both together." },
      { q: "What does a software engineer do?", a: "Plans, builds and tests programs. Think of a construction job: there's a blueprint before the walls go up, and maintenance afterwards. Software engineering is that same care applied to websites, systems and apps." },
      { q: "Do I need to understand technology to hire you?", a: "No. You explain the problem and I translate it into the technical part. If a strange term comes up along the way, just ask." },
      { q: "How much does a project cost?", a: "It depends on the size and on what it has to do. Tell me your idea through the form or on WhatsApp and I'll reply with a written proposal, including deadline and price." },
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
          "I build systems and automations that speed up the company's processes and hold up as usage grows, in C#, VB.NET, ASP.NET MVC, WebForms and Windows Forms.",
          "I develop the screens in React, TypeScript, jQuery and Bootstrap, thinking about the people who use them (UX) and about working well on any screen size.",
          "I look after the SQL Server/T-SQL database and the REST APIs, which are the bridges between one system and another. I apply DDD and Design Patterns, ship with CI/CD on Azure DevOps (automatic tests and updates) and use AI to support my coding.",
        ],
      },
      {
        title: "Software Engineer",
        place: "São Paulo · On-site",
        points: [
          "I programmed embedded systems, the software that runs inside equipment, along with applications for robots and the web.",
          "I built telemetry in C, C++ and JavaScript: the equipment sends its data and the team follows everything remotely.",
          "I created company websites and interactive platforms in React, together with the hardware and product teams.",
        ],
        highlight: {
          title: "Telemetry project at SET Expo 2025",
          text: "A prototype that shows in the browser, in real time, how a radio and TV (RF) transmitter is doing. It runs on small computers built into the equipment (ARM SoMs), adjusts to any screen and was presented at Latin America's largest broadcast event.",
        },
      },
      {
        title: "Full Stack Developer",
        place: "Remote",
        points: [
          "I developed web applications ready for many users, with .NET, C#, ASP.NET, Java and Spring Boot.",
          "I built screens in AngularJS, React and TypeScript, connected to a SQL Server database through Entity Framework.",
          "I worked in agile teams, with short and frequent deliveries (Scrum and Kanban), using GitLab, GitHub and DevOps practices, which bring the people who write the code closer to the people who keep it running.",
        ],
      },
      {
        title: "Developer Trainee",
        place: "Remote",
        points: [
          "I went through every stage of a software project (the SDLC), from understanding the request to putting it into use.",
          "I created, fixed and sped up .NET applications, with Git (the history of every change in the code) and continuous integration, which tests everything at each change.",
        ],
      },
      {
        title: "Software Development Intern",
        place: "Remote",
        points: [
          "I built parts of screens that adjust to phone and computer, in HTML5, CSS3 and JavaScript. I also fixed bugs and took part in sprints, the team's short work cycles.",
        ],
      },
      {
        title: "Driver Partner",
        place: "São Paulo",
        points: [
          "I served over 2,000 riders with a 5-star average while moving into tech.",
        ],
      },
      {
        title: "Administrative Apprentice",
        place: "São Paulo",
        points: [
          "I looked after patient records with confidentiality, following the LGPD (Brazil's data protection law), and helped with scheduling.",
        ],
      },
    ],

    education: [
      {
        degree: "Postgraduate Degree",
        title: "AI Engineering",
        points: [
          { h: "AI engineering and machine learning", t: "Machine learning means teaching the computer with examples. This also covers neural networks (deep learning), learning by trial and error (reinforcement learning), computer vision, which reads images, and NLP, which reads text." },
          { h: "Generative AI and LLMs", t: "Models that create text and images, like the LLMs that power ChatGPT. It includes prompt engineering (knowing how to ask), data preparation and recommendation systems." },
          { h: "MLOps and LLMOps", t: "The work of taking AI out of testing and into use: publishing it, checking that it answers well and handling more people." },
          { h: "AI, software and cloud", t: "AI inside systems that run in the cloud, meaning on servers over the internet. It covers clean architecture, DevOps, containers and vector databases, which search by meaning and not only by word." },
          { h: "Innovation with data", t: "Data science and software engineering together to solve complicated problems in a practical way." },
        ],
      },
      {
        title: "Software Engineering",
        points: [
          { h: "Software architecture", t: "The system's blueprint: Design Patterns, SOLID and Clean Code so it can grow without turning into a mess." },
          { h: "Development and APIs", t: "Java, Python, JavaScript, Go and C#. It includes RESTful APIs, which let one system talk to another, and microservices, which split a large system into smaller parts." },
          { h: "Cloud and DevOps", t: "AWS, Azure, Docker, Kubernetes and CI/CD: tools to publish and update systems without stopping everything, with security from the start (DevSecOps)." },
          { h: "Quality and agile methods", t: "Scrum, Kanban, Lean and XP to organize the work, and TDD with automated tests to find the bug before the client does." },
          { h: "Technical leadership", t: "Project management and technology choices, weighing innovation, security and performance." },
        ],
      },
      {
        title: "Digital Innovation",
        points: [
          { h: "Technology and AI", t: "How to use technology, artificial intelligence and machine learning to create something new in a company." },
          { h: "Data and cloud", t: "Business Intelligence, which turns numbers into reports, Big Data and cloud computing to make decisions based on data." },
          { h: "Agile management", t: "Planning and teamwork with people from different fields, in short stages." },
          { h: "Innovation environments", t: "Innovation management, digital transformation and new technologies." },
          { h: "Digital processes", t: "Reviewing how work is done, automating what repeats and continuing to improve." },
        ],
      },
      {
        degree: "Postgraduate Degree",
        title: "Robotics Engineering",
        points: [
          { h: "Automation and robotics", t: "Industrial automation, control systems, robotics and programmable logic, which is how factory machines are programmed." },
          { h: "Embedded systems", t: "C, Assembly and microcontrollers, the small chips that run devices, and the link between the physical part and the program." },
          { h: "AI and machine learning", t: "AI applied to automation, control and better industrial processes." },
          { h: "Industry 4.0", t: "Connected factories where machine and software work together (cyber-physical systems), and digital transformation." },
          { h: "Engineering and safety", t: "Electrical systems, technological materials and system protection." },
        ],
      },
      {
        degree: "Bachelor of Engineering",
        title: "Computer Engineering",
        points: [
          { h: "Programming and development", t: "C, Python and Java, from the first program to the design of complex systems." },
          { h: "AI and data", t: "Data analysis, machine learning, AI, mathematical modeling and simulation." },
          { h: "Embedded and IoT", t: "Arduino, ARM and PIC microcontrollers in automation projects. IoT is the internet of things: devices connected to the network." },
          { h: "Engineering and technology", t: "Digital electronics, applied physics, materials and digital systems." },
          { h: "Management and innovation", t: "Project, operations and quality management." },
        ],
      },
    ],

    skillGroups: [

      { name: "Languages", desc: "The languages I write programs in." },
      { name: "Front-end", desc: "The part you see and touch on the screen." },
      { name: "Back-end", desc: "What works behind the screen." },
      { name: "Databases", desc: "Where the information is stored." },

      { name: "Cloud and DevOps", desc: "To put things online and keep them running." },
      { name: "AI and automation", desc: "To build agents and clear away repetitive tasks." },
      { name: "Architecture", desc: "Ways of organizing code so it lasts." },
      { name: "Tools", desc: "What I use to design, test and plan." },
    ],

    // same order as profile.js: comunidadedejesus, mrfcrossfit, akatsukibjj, robtattoo, universo3d, duhbikepoint
    projects: [
      {
        kind: "Website for a church",
        text: "Website for the Comunidade de Jesus church in São Paulo. It opens with a 3D cross of light over the mountains, counts down to the next service, takes offerings by Pix (Brazil's instant payment) with a QR code and plays the CJ Podcast on the page. There's even a 3D lantern.",
        shots: ["3D opening", "About us, with 3D lantern", "Services with countdown", "Tithes and offerings by Pix", "CJ Podcast", "Mobile app"],
      },
      {
        name: "MRF CrossFit",
        kind: "Landing page for a CrossFit coach",
        text: "Page for coach Marcio Rancan Filho (CrossFit, HYROX and personal training). It has videos in the opening, light and dark versions, an iPhone drawn only with code and SEO with structured data, which are labels that help Google understand what the page is about.",
        shots: ["Opening in dark theme", "Opening in light theme", "About the coach", "Training programs", "Prepare Seu Corpo app", "Contact"],
      },
      {
        kind: "Landing page for a Jiu-Jitsu academy",
        text: "Page for a Jiu-Jitsu academy inspired by the Akatsuki, from the anime Naruto. The 3D Sharingan eye follows the cursor, the black flames (Amaterasu) are drawn live by the graphics card, with WebGL, and crows handle the screen change. It has belt cards that tilt and a form for new students.",
        shots: ["Opening with 3D Sharingan", "Amaterasu and Mangekyō", "Organization", "Belt ranks", "Jutsus", "Plans"],
      },
      {
        kind: "Landing page for a tattoo studio",
        text: "Black and gold page for a tattoo artist. The panther-fur background is generated by code, the tattoo machine was modeled in 3D, the gallery filters by style and clients book straight on WhatsApp.",
        shots: ["Home", "About the artist", "3D tattoo machine", "Work gallery", "Styles"],
      },
      {
        name: "Universo da Imaginação 3D",
        kind: "Website for a 3D printing store",
        text: "Website for a 3D printing store where you can play with the products: the printer prints as you scroll, the pieces spin, there's a glow-in-the-dark mode and the custom keychain appears finished while you choose.",
        shots: ["Home", "3D printer that moves as you scroll", "3D creations to spin", "Glow-in-the-dark section", "Custom keychain"],
      },
      {
        kind: "Landing page for a bike shop",
        text: "Page for a bike shop in São Paulo. The logo is a 3D coin inside a wheel, and a carbon bike assembles itself piece by piece as you scroll. The gallery turns in 3D and there's a private panel (a CMS, built with Supabase) to edit all the content without touching code.",
        shots: ["Opening with 3D wheel", "3D bike assembling", "3D bike assembled", "Services", "Bike types", "Rotating gallery"],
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

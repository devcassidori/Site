/* Idioma (pt / en): escolhe o conteúdo, traduz os textos fixos da página e faz a
   transição com glitch ao trocar. Carregado depois de data/profile*.js e antes de main.js. */
(() => {
  const KEY = "lang", FLAG = "lang-glitch";
  const store = {
    get: (s, k) => { try { return s.getItem(k); } catch { return null; } },
    set: (s, k, v) => { try { v == null ? s.removeItem(k) : s.setItem(k, v); } catch {} },
  };
  const qs = new URLSearchParams(location.search).get("lang");
  const LANG = qs === "en" || qs === "pt" ? qs : store.get(localStorage, KEY) === "en" ? "en" : "pt";
  if (qs) store.set(localStorage, KEY, LANG);

  if (LANG === "en" && window.PROFILE_EN) window.PROFILE = window.PROFILE_EN;
  document.documentElement.lang = LANG === "en" ? "en" : "pt-BR";

  /* ---------- textos ---------- */
  const STR = {
    pt: {
      nav: ["Projetos", "Serviços", "Sobre", "Experiência", "Formação", "Tecnologias", "Certificados", "Perguntas", "Contato"],
      marquee: ["Desenvolvimento de software", "Agentes de IA", "Sites", "Engenharia de software", "Automação", "Sistemas web", "Inteligência artificial", "C# e .NET", "React", "Python"],
      privateRepo: "repositório privado", preview: "Visitar o site ↗", repo: "Ver o código ↗", privateNote: "Repositório privado · somente prints",
      gallery: "galeria", screensOf: "Telas do projeto", prevShot: "Tela anterior", nextShot: "Próxima tela", seeShot: "Ver tela",
      prevPage: "Página anterior", nextPage: "Próxima página", page: "Página", of: "de",
      eduOpen: "ver o que estudei", eduClose: "recolher",
      issued: "emitido em", credential: "Conferir certificado", certLess: "Mostrar menos ↑", expMore: (n) => `Ver mais ${n} experiências ↓`, eduMore: (n) => `Ver mais ${n} formações ↓`, certMore: (n) => `Ver mais ${n} certificados ↓`,
      boot: [
        "> inicializando cassidori.os v6.0 ...",
        "> carregando módulos: [.net] [react] [ai] <span class=ok>OK</span>",
        "> sincronizando linkedin + github ... <span class=ok>OK</span>",
        "> compilando café ☕ ................ <span class=ok>OK</span>",
        "> renderizando grid holográfico ..... <span class=ok>OK</span>",
        "> bem-vindo.",
      ],
      openMenu: "Abrir menu", closeMenu: "Fechar menu",
      waHello: "Olá, Lucas! Vi seu site e quero conversar sobre um projeto.", waAsk: "Olá, Lucas! Vi seu site e tenho uma dúvida.",
      otherType: "Outro / ainda não sei", hello: "Olá, Lucas!", iam: "Meu nome é", want: "Tipo de projeto:", subject: "Pedido de orçamento",
      msg: "Mande uma mensagem", cv: "Currículo", cvSub: "Baixar PDF",
      degrees: ["Eng. Computação", "MBA Eng. Software", "Pós Eng. de IA"], build: "seu próximo projeto", codeComment: "// quem sou eu, em TypeScript",
      switching: "trocando idioma", switchTo: "Mudar para inglês",
    },
    en: {
      nav: ["Projects", "Services", "About", "Experience", "Education", "Technologies", "Certificates", "Questions", "Contact"],
      marquee: ["Software development", "AI agents", "Websites", "Software engineering", "Automation", "Web systems", "Artificial intelligence", "C# and .NET", "React", "Python"],
      privateRepo: "private repository", preview: "Visit the site ↗", repo: "See the code ↗", privateNote: "Private repository · screenshots only",
      gallery: "gallery", screensOf: "Screens of project", prevShot: "Previous screen", nextShot: "Next screen", seeShot: "See screen",
      prevPage: "Previous page", nextPage: "Next page", page: "Page", of: "of",
      eduOpen: "see what I studied", eduClose: "collapse",
      issued: "issued", credential: "Check certificate", certLess: "Show less ↑", expMore: (n) => `Show ${n} more jobs ↓`, eduMore: (n) => `Show ${n} more courses ↓`, certMore: (n) => `Show ${n} more certificates ↓`,
      boot: [
        "> booting cassidori.os v6.0 ...",
        "> loading modules: [.net] [react] [ai] <span class=ok>OK</span>",
        "> syncing linkedin + github ....... <span class=ok>OK</span>",
        "> compiling coffee ☕ .............. <span class=ok>OK</span>",
        "> rendering holographic grid ...... <span class=ok>OK</span>",
        "> welcome.",
      ],
      openMenu: "Open menu", closeMenu: "Close menu",
      waHello: "Hi, Lucas! I saw your website and want to talk about a project.", waAsk: "Hi, Lucas! I saw your website and have a question.",
      otherType: "Other / not sure yet", hello: "Hi, Lucas!", iam: "My name is", want: "Project type:", subject: "Quote request",
      msg: "Send me a message", cv: "Résumé", cvSub: "Download PDF",
      degrees: ["B.Eng. Computer Eng.", "MBA Software Eng.", "Postgrad AI Eng."], build: "your next project", codeComment: "// who I am, in TypeScript",
      switching: "switching language", switchTo: "Switch to Portuguese",
    },
  };

  // textos fixos do index.html (o português já está no HTML)
  const HTML_EN = {
    eyebrow: "Available for freelance projects and open to jobs",
    quote: "Get a quote", seeWork: "See projects",
    heroHi: "Welcome!", heroTitle: "Websites, systems and AI agents that make your business leaner and smarter",
    heroAlt: "Illustration of Lucas Cassidori coding with coffee in a neon setup with AI holograms",
    projTitle: "See some of my projects already online",
    projSub: "Hover or swipe each window to see more screens. The arrows work too.",
    sortLabel: "Sort:", sortNew: "Newest", sortOld: "Oldest",
    servTitle: "What I can do for you", servSub: "From first draft to launch, you talk directly to me, the person building it.",
    procTitle: "How it works, step by step",
    aboutTitle: "Who is Lucas Cassidori", cvDown: "Download résumé (PDF)",
    offTitle: "Outside work", langsTitle: "Languages",
    expTitle: "Where I've worked",
    expSub: "From my first job to software engineering and artificial intelligence. Scroll to follow along.",
    eduTitle: "What I studied",
    eduSub: "Bachelor's in Computer Engineering and four specializations: AI, software, innovation and robotics. Open each course to see its topics in plain language.",
    skillsTitle: "Technologies I use", skillsSub: "These are my working tools. You don't need to know any of them: picking the right one is part of my job. Drag the sphere to spin it.",
    certTitle: "Certificates",
    certSub: "Click \"Check certificate\" to see the confirmation on the issuer's own site.",
    channel: "Other ways to reach me", contactTitle: "Tell me your idea",
    contactFree: "Write it your way, no tech terms needed. The message opens ready in WhatsApp and you check it before sending.",
    fName: "Your name", fType: "Project type", fMsg: "What do you want to solve?", sendWa: "Send on WhatsApp", sendMail: "Send by email",
    contactLead: "I'm also open to jobs in software engineering, full stack, back-end and AI engineering.",
    cvMenu: "Résumé", sortAz: "A to Z",
    headAlt: "Holographic head representing an artificial intelligence, moving and blinking",
    ctaProjT: "Want a website like these for your business?", ctaProjP: "Tell me what you sell or do. I'll reply with a written proposal.", waProj: "Chat on WhatsApp",
    ctaProcT: "The first step is just a conversation", ctaProcP: "Still deciding? Tell me the idea anyway and we'll work out together what makes sense.", ctaIdea: "Share my idea",
    ctaJobT: "Hiring for your team?", ctaJobP: "I'm also happy to talk about jobs in software engineering, full stack, back-end and AI engineering.", ctaLinkedin: "Message me on LinkedIn",
    faqTitle: "Common questions", faqSub: "Have another question? Ask me directly.", waFaq: "Ask on WhatsApp",
    // atributos
    home: "Home", techs: "Technologies", sections: "Sections", openMenu: "Open menu", sortProjects: "Sort projects", projPages: "Project pages",
  };

  const S = STR[LANG];
  window.I18N = { lang: LANG, t: (k, ...a) => (typeof S[k] === "function" ? S[k](...a) : S[k]) };

  if (LANG === "en") {
    document.title = "Cassidori | Software development and AI agents";
    const meta = (sel, attr, v) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, v); };
    meta('meta[name="description"]', "content", "Lucas Cassidori, software engineer in São Paulo, builds websites, systems and AI agents (programs that answer customers and do tasks for you). Get a quote.");
    meta('link[rel="canonical"]', "href", "https://devcassidori.github.io/Site/?lang=en");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = HTML_EN[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
      if (el.hasAttribute("data-text") && v != null) el.setAttribute("data-text", el.textContent);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, k] = pair.split(":");
        if (HTML_EN[k] != null) el.setAttribute(attr, HTML_EN[k]);
      });
    });
  }

  /* ---------- botão PT / EN ---------- */
  document.querySelectorAll("[data-lang-switch]").forEach((b) => {
    b.innerHTML = `<span${LANG === "pt" ? ' class="is-on"' : ""}>PT</span><i>/</i><span${LANG === "en" ? ' class="is-on"' : ""}>EN</span>`;
    b.setAttribute("aria-label", S.switchTo);
    b.setAttribute("lang", LANG === "en" ? "en" : "pt-BR");
    b.addEventListener("click", () => switchLang(LANG === "en" ? "pt" : "en"));
  });

  /* ---------- motor do glitch da troca de idioma ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  let fx = null, fxd = null, bars1 = [], bars2 = [], raf = 0, last = 0;
  function overlay() {
    if (fx) return fx;
    fx = document.createElement("div");
    fx.className = "lx";
    fx.setAttribute("aria-hidden", "true");
    fx.innerHTML = `<div class="lx__fade"></div><div class="lx__bars">${'<i class="lx__bar"></i>'.repeat(9)}</div><div class="lx__noise"></div><p class="lx__msg"></p>`;
    // camada separada: mistura "difference" com a página de verdade (inverte as cores embaixo)
    fxd = document.createElement("div");
    fxd.className = "lx-diff";
    fxd.setAttribute("aria-hidden", "true");
    fxd.innerHTML = '<i class="lx__bar"></i>'.repeat(4);
    document.body.append(fxd, fx);
    bars1 = [...fx.querySelectorAll(".lx__bar")];
    bars2 = [...fxd.children];
    return fx;
  }
  // a cada ~50 ms reposiciona as faixas só com transform (sem recriar elementos)
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (t - last < 50) return;
    last = t;
    const vh = innerHeight, R = Math.random;
    const place = (el, k, h, show) => {
      el.className = "lx__bar lx__bar--" + k;
      el.style.transform = `translate3d(${((R() - 0.5) * 30).toFixed(1)}%,${(R() * vh) | 0}px,0) scaleY(${show ? h.toFixed(1) : 0})`;
    };
    for (const el of bars1) {
      const big = R() < 0.15;
      place(el, big ? "d" : ["c", "m", "w"][(R() * 3) | 0], big ? vh * (0.03 + R() * 0.1) : 1 + R() * vh * 0.02, R() < 0.85);
    }
    for (const el of bars2) { const r = R(); place(el, r < 0.5 ? "h" : r < 0.85 ? "p" : "i", vh * (0.012 + R() * 0.06), R() < 0.75); }
    root.style.setProperty("--lx-x", ((Math.random() - 0.5) * 14).toFixed(1) + "px");
  }
  function bars(on) {
    cancelAnimationFrame(raf);
    if (on) { last = 0; raf = requestAnimationFrame(frame); }
    else for (const el of bars1.concat(bars2)) el.style.transform = "scaleY(0)"; // nada fica "congelado" para a próxima vez
  }
  // links do menu: escurece → (com a tela escura) salta e monta a seção → glitch enquanto clareia.
  // Encadeado pelo fim real do fade (transitionend), com tempo-limite de segurança.
  let navId = 0;
  const fadeEnd = (el, ms) => new Promise((res) => {
    const done = () => { clearTimeout(t); el.removeEventListener("transitionend", done); res(); };
    const t = setTimeout(done, ms);
    el.addEventListener("transitionend", done);
  });
  function nav(jump) {
    if (reduce || root.classList.contains("is-lx-out")) return jump();
    const o = overlay(), fade = o.querySelector(".lx__fade"), id = ++navId;
    const glitch = (on) => {
      bars(on);
      fxd.classList.toggle("is-on", on);
      root.classList.toggle("is-lx", on);
    };
    glitch(false);
    o.classList.add("is-on", "is-burst");
    void fade.offsetWidth; // aplica o estado inicial antes de escurecer
    o.classList.add("is-dark");
    fadeEnd(fade, 180)
      .then(() => {
        if (id !== navId) return;
        jump();
        glitch(true);
        return new Promise((r) => setTimeout(r, 90));
      })
      .then(() => {
        if (id !== navId) return;
        o.classList.remove("is-dark");
        return fadeEnd(fade, 340);
      })
      .then(() => {
        if (id !== navId) return;
        glitch(false);
        o.classList.remove("is-on", "is-burst");
      });
  }
  window.GLX = { nav };
  // texto que embaralha até virar a mensagem final
  function scramble(el, text, ms) {
    const chars = "!<>-_\\/[]{}=+*^?#01";
    const t0 = performance.now();
    (function f() {
      const p = Math.min(1, (performance.now() - t0) / ms);
      const k = Math.floor(text.length * p);
      let tail = "";
      for (let i = k; i < text.length; i++) tail += text[i] === " " ? " " : chars[(Math.random() * chars.length) | 0];
      el.textContent = text.slice(0, k) + tail;
      if (p < 1) requestAnimationFrame(f);
    })();
  }

  // em qual seção está o ponto de leitura (35% da altura da tela) e quanto dela já passou
  const READ = 0.35;
  function where() {
    const ref = innerHeight * READ;
    for (const sec of document.querySelectorAll("main > section[id]")) {
      const r = sec.getBoundingClientRect();
      if (r.top <= ref && r.bottom > ref) return { sec: sec.id, frac: (ref - r.top) / (r.height || 1) };
    }
    return {};
  }
  window.I18N.READ = READ;
  function switchLang(to) {
    store.set(localStorage, KEY, to);
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    url.hash = "";
    // mesmo endereço (ou só a âncora diferente) não recarrega: força o reload
    const go = () => (url.href === location.href.split("#")[0] ? location.reload() : location.replace(url));
    if (reduce) return go();
    store.set(sessionStorage, FLAG, JSON.stringify({ ...where(), y: scrollY, to }));
    const o = overlay();
    const from = LANG === "en" ? "en-US" : "pt-BR", dest = to === "en" ? "en-US" : "pt-BR";
    scramble(o.querySelector(".lx__msg"), `> ${STR[to].switching}: ${from} → ${dest}`, 180);
    navId++;
    root.classList.add("is-lx", "is-lx-out");
    o.classList.remove("is-burst");
    o.classList.add("is-on");
    fxd.classList.add("is-on");
    bars(true);
    setTimeout(() => o.classList.add("is-dark"), 70);
    setTimeout(go, 270);
  }

  // chegada depois da troca: começa escuro e "sintoniza" o novo idioma
  const arrived = store.get(sessionStorage, FLAG);
  store.set(sessionStorage, FLAG, null);
  window.I18N.arrival = null;
  if (arrived && !reduce) {
    let info = {};
    try { info = JSON.parse(arrived) || {}; } catch {}
    window.I18N.arrival = info;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const o = overlay();
    o.classList.add("is-on", "is-dark");
    fxd.classList.add("is-on");
    o.querySelector(".lx__msg").textContent = `> ${S.switching}: ${LANG === "en" ? "en-US" : "pt-BR"} ✓`;
    root.classList.add("is-lx");
    bars(true);
    window.I18N.reveal = () => {
      requestAnimationFrame(() => o.classList.remove("is-dark"));
      setTimeout(() => { bars(false); fxd.classList.remove("is-on"); root.classList.remove("is-lx"); }, 200);
      setTimeout(() => o.classList.remove("is-on"), 340);
      
    };
  }
})();

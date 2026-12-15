/* Idioma (pt / en) — escolhe o conteúdo, traduz os textos fixos da página e faz a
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
      nav: ["Sobre", "Experiência", "Projetos", "Formação", "Skills", "Certificados", "Contato"],
      marquee: ["Full Stack", "C# .NET", "React", "TypeScript", "Python", "IA Generativa", "Azure", "AWS", "Clean Architecture", "Next.js"],
      privateRepo: "repositório privado", preview: "Ver preview ↗", repo: "Repositório ↗", privateNote: "🔒 Repositório privado · somente prints",
      gallery: "galeria", screensOf: "Telas do projeto", prevShot: "Tela anterior", nextShot: "Próxima tela", seeShot: "Ver tela",
      prevPage: "Página anterior", nextPage: "Próxima página", page: "Página", of: "de",
      eduOpen: "ver grade do curso", eduClose: "recolher",
      issued: "emitido em", credential: "Exibir credencial", certLess: "Mostrar menos ↑", certMore: (n) => `Ver mais ${n} certificados ↓`,
      msg: "Mande uma mensagem", cv: "Currículo", cvSub: "Baixar PDF",
      boot: [
        "> inicializando cassidori.os v6.0 ...",
        "> carregando módulos: [.net] [react] [ai] <span class=ok>OK</span>",
        "> sincronizando linkedin + github ... <span class=ok>OK</span>",
        "> compilando café ☕ ................ <span class=ok>OK</span>",
        "> renderizando grid holográfico ..... <span class=ok>OK</span>",
        "> bem-vindo.",
      ],
      degrees: ["Eng. Computação", "MBA Eng. Software", "Pós Eng. de IA"], build: "seu próximo projeto", codeComment: "// quem sou eu, em TypeScript",
      switching: "trocando idioma", switchTo: "Mudar para inglês",
    },
    en: {
      nav: ["About", "Experience", "Projects", "Education", "Skills", "Certificates", "Contact"],
      marquee: ["Full Stack", "C# .NET", "React", "TypeScript", "Python", "Generative AI", "Azure", "AWS", "Clean Architecture", "Next.js"],
      privateRepo: "private repository", preview: "Live preview ↗", repo: "Repository ↗", privateNote: "🔒 Private repository · screenshots only",
      gallery: "gallery", screensOf: "Screens of project", prevShot: "Previous screen", nextShot: "Next screen", seeShot: "See screen",
      prevPage: "Previous page", nextPage: "Next page", page: "Page", of: "of",
      eduOpen: "see curriculum", eduClose: "collapse",
      issued: "issued", credential: "Show credential", certLess: "Show less ↑", certMore: (n) => `Show ${n} more certificates ↓`,
      msg: "Send me a message", cv: "Résumé", cvSub: "Download PDF (PT)",
      boot: [
        "> booting cassidori.os v6.0 ...",
        "> loading modules: [.net] [react] [ai] <span class=ok>OK</span>",
        "> syncing linkedin + github ....... <span class=ok>OK</span>",
        "> compiling coffee ☕ .............. <span class=ok>OK</span>",
        "> rendering holographic grid ...... <span class=ok>OK</span>",
        "> welcome.",
      ],
      degrees: ["B.Eng. Computer Eng.", "MBA Software Eng.", "Postgrad AI Eng."], build: "your next project", codeComment: "// who I am, in TypeScript",
      switching: "switching language", switchTo: "Switch to Portuguese",
    },
  };

  // textos fixos do index.html (o português já está no HTML)
  const HTML_EN = {
    eyebrow: "system online · open to opportunities",
    badge: "FULL STACK DEV",
    explore: "Explore profile", talk: "Let's talk",
    heroAlt: "Illustration of Lucas Cassidori coding with coffee in a neon setup with AI holograms",
    aboutTitle: "Who's behind<br /><em>the code</em>",
    offTitle: "// off the code", langsTitle: "// languages",
    expTitle: "Professional<br /><em>experience</em>",
    expSub: "From my first job to embedded systems and AI — scroll through the timeline.",
    projTitle: "Featured<br /><em>projects</em>",
    projSub: "Hover (or focus with the keyboard) a window to see more screens, or use the arrows.",
    sortLabel: "Sort:", sortNew: "Newest", sortOld: "Oldest",
    eduTitle: "Academic<br /><em>background</em>",
    eduSub: "Bachelor's in Computer Engineering and four specializations: AI, software, innovation and robotics.",
    skillsTitle: "Stack &amp;<br /><em>tools</em>", skillsSub: "Drag the sphere to spin it.",
    certTitle: "Licenses &amp;<br /><em>certifications</em>",
    certSub: "Verifiable credentials: click \"Show credential\" to check them on the issuer's platform.",
    channel: "channel open", contactTitle: "LET'S BUILD?",
    contactLead: "Open to opportunities in Software Engineering, Full Stack, Backend and AI Engineering.",
    cvMenu: "Résumé",
    // atributos
    home: "Home", sections: "Sections", openMenu: "Open menu", sortProjects: "Sort projects", projPages: "Project pages",
  };

  const S = STR[LANG];
  window.I18N = { lang: LANG, t: (k, ...a) => (typeof S[k] === "function" ? S[k](...a) : S[k]) };

  if (LANG === "en") {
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

  /* ---------- transição glitch ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let fx = null;
  function overlay() {
    if (fx) return fx;
    fx = document.createElement("div");
    fx.className = "lx";
    fx.setAttribute("aria-hidden", "true");
    fx.innerHTML = `<div class="lx__bars"></div><div class="lx__noise"></div><p class="lx__msg"></p>`;
    document.body.appendChild(fx);
    return fx;
  }
  // faixas horizontais que pulam de lugar a cada quadro
  function bars(on) {
    const host = fx.querySelector(".lx__bars");
    clearInterval(bars.t);
    if (!on) { host.innerHTML = ""; return; }
    const draw = () => {
      let h = "";
      const n = 9 + Math.floor(Math.random() * 8);
      for (let i = 0; i < n; i++) {
        const big = Math.random() < 0.3;
        const top = Math.random() * 100, hgt = big ? 4 + Math.random() * 16 : 0.4 + Math.random() * 3;
        const x = (Math.random() - 0.5) * 40;
        const c = big ? ["i", "h", "i", "d"][Math.floor(Math.random() * 4)] : ["c", "m", "w"][Math.floor(Math.random() * 3)];
        h += `<i class="lx__bar lx__bar--${c}" style="top:${top}%;height:${hgt}%;transform:translateX(${x}%)"></i>`;
      }
      host.innerHTML = h;
      document.documentElement.style.setProperty("--lx-x", ((Math.random() - 0.5) * 18).toFixed(1) + "px");
      document.documentElement.style.setProperty("--lx-sk", ((Math.random() - 0.5) * 6).toFixed(1) + "deg");
      document.documentElement.style.setProperty("--lx-cut", (Math.random() * 70).toFixed(0) + "%");
    };
    draw();
    bars.t = setInterval(draw, 55);
  }
  // texto que embaralha até virar a mensagem final
  function scramble(el, text, ms) {
    const chars = "!<>-_\\/[]{}=+*^?#01";
    const t0 = performance.now();
    (function f() {
      const p = Math.min(1, (performance.now() - t0) / ms);
      const k = Math.floor(text.length * p);
      el.textContent = text.slice(0, k) + [...text.slice(k)].map((c) => (c === " " ? " " : chars[Math.floor(Math.random() * chars.length)])).join("");
      if (p < 1) requestAnimationFrame(f);
    })();
  }

  function switchLang(to) {
    store.set(localStorage, KEY, to);
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    if (reduce) return location.replace(url);
    store.set(sessionStorage, FLAG, JSON.stringify({ y: scrollY, to }));
    const o = overlay();
    const from = LANG === "en" ? "en-US" : "pt-BR", dest = to === "en" ? "en-US" : "pt-BR";
    scramble(o.querySelector(".lx__msg"), `> ${STR[to].switching}: ${from} → ${dest}`, 260);
    document.documentElement.classList.add("is-lx", "is-lx-out");
    o.classList.add("is-on");
    bars(true);
    setTimeout(() => o.classList.add("is-dark"), 260);
    setTimeout(() => location.replace(url), 420);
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
    o.querySelector(".lx__msg").textContent = `> ${S.switching}: ${LANG === "en" ? "en-US" : "pt-BR"} ✓`;
    document.documentElement.classList.add("is-lx");
    bars(true);
    window.I18N.reveal = () => {
      setTimeout(() => o.classList.remove("is-dark"), 80);
      setTimeout(() => { bars(false); o.classList.remove("is-on"); document.documentElement.classList.remove("is-lx"); }, 480);
      setTimeout(() => { o.remove(); fx = null; }, 650);
    };
  }
})();

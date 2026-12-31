/* Landing page — interações, efeitos 3D e animações de scroll. */
(() => {
  const P = window.PROFILE;
  const I18N = window.I18N || { lang: "pt", t: (k) => k };
  const T = I18N.t, LOCALE = I18N.lang === "en" ? "en" : "pt-BR";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const animate = hasGsap && !reduce;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tagsHTML = (arr = []) => (arr.length ? `<div class="tags">${arr.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : "");
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  let lenis = null;

  const SECTIONS = ["projetos", "servicos", "sobre", "experiencia", "formacao", "skills", "certificados", "perguntas", "contato"]
    .map((id, i) => ({ id, label: T("nav")[i] }));

  /* =================== RENDER =================== */
  $$("[data-link]").forEach((a) => (a.href = P.links[a.dataset.link]));
  $("[data-headline]").textContent = P.headline;
  $("#year").textContent = new Date().getFullYear();

  const link = (s) => `<a href="#${s.id}" data-nav="${s.id}" data-magnetic>${s.label}</a>`;
  $("#navLinks").innerHTML = SECTIONS.filter((s) => s.id !== "contato").map(link).join(""); // contato = botão de orçamento
  $("#menuLinks").innerHTML = SECTIONS.map(link).join("");

  // Prints dos projetos (640 px para celular, 1280 px para telas maiores)
  const shot = (slug, i) => `assets/projetos/${slug}/${String(i + 1).padStart(2, "0")}.webp`;
  const shotSet = (slug, i, pre = "") => `${pre}srcset="${shot(slug, i).replace(".webp", "-640.webp")} 640w, ${shot(slug, i)} 1280w"`;
  // faixa contínua: metades idênticas (cada uma repete a lista para cobrir telas largas)
  const mqHalf = T("marquee").map((w) => `<span>${esc(w)}</span><i></i>`).join("").repeat(3);
  $("#marquee").innerHTML = mqHalf + mqHalf;

  // Serviços e processo
  $("#serviceList").innerHTML = P.services
    .map(
      (s, i) => `
      <article class="svc" data-light>
        <h3 class="svc__title">${esc(s.title)}</h3>
        <div class="svc__body">
          <p>${esc(s.text)}</p>
        </div>
        <a class="svc__ask" href="#contato" data-service="${i}">${esc(s.cta)}</a>
      </article>`
    )
    .join("");
  $("#processList").innerHTML = P.process.map((s) => `<li><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></li>`).join("");

  // Sobre
  $("#aboutText").innerHTML = P.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#offCode").innerHTML = P.offCode
    .map((o) => `<div class="off" data-anim><span class="off__icon" aria-hidden="true">${o.icon}</span><h4>${esc(o.title)}</h4><p>${esc(o.text)}</p></div>`)
    .join("");
  $("#langs").innerHTML = P.languages
    .map((l) => `<div class="lang" data-anim><div class="lang__top">${esc(l.name)}<span>${esc(l.level)}</span></div><div class="lang__bar"><i style="--w:${l.pct}%"></i></div></div>`)
    .join("");

  // Experiência
  const FIRST = 3; // experiência, formação e certificados: quantos aparecem antes do "ver mais"
  $("#expList").innerHTML = P.experience
    .map(
      (e, i) => `
      <li class="tl__item${i >= FIRST ? " is-extra" : ""}">
        <div class="tl__date">${esc(e.period)}</div>
        <div class="tl__node"></div>
        <article class="tl__card" data-light>
          <span class="tl__place">${esc(e.place)}</span>
          <h3 class="tl__title">${esc(e.title)}</h3>
          <p class="tl__org">${esc(e.org)}</p>
          <ul class="tl__points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          ${e.highlight ? `<div class="tl__hl"><b>${esc(e.highlight.title)}</b><p>${esc(e.highlight.text)}</p></div>` : ""}
          ${tagsHTML(e.tags)}
        </article>
      </li>`
    )
    .join("");

  // Projetos — janelas estilo Windows com galeria de prints (1º print = capa)
  const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
  $("#projList").innerHTML = P.projects
    .map((p, pi) => {
      const src = (i) => shot(p.slug, i);
      const addr = p.preview ? host(p.preview) : p.repo ? host(p.repo) : T("privateRepo");
      return `
      <article class="proj" data-anim>
        <div class="win" tabindex="0" role="group" aria-roledescription="${T("gallery")}" aria-label="${T("screensOf")} ${esc(p.name)}" data-proj="${pi}">
          <div class="win__bar">
            <span class="win__icon" aria-hidden="true">${esc(p.name[0])}</span>
            <span class="win__title">${esc(p.name)}: ${esc(p.shots[0])}</span>
            <span class="win__caps" aria-hidden="true"><i class="win__min"></i><i class="win__max"></i><i class="win__close"></i></span>
          </div>
          <div class="win__addr" aria-hidden="true">
            <span class="win__nav">‹ › ⟳</span>
            <span class="win__url">${esc(addr)}</span>
          </div>
          <div class="win__view">
            ${p.shots
              .map((alt, i) => `<img ${i ? `data-src="${src(i)}" ${shotSet(p.slug, i, "data-")}` : `src="${src(i)}" ${shotSet(p.slug, i)} class="is-on" loading="lazy"`} sizes="(max-width: 860px) 92vw, 590px" alt="${esc(p.name)}: ${esc(alt)}" width="1280" height="800" decoding="async"${i ? ' aria-hidden="true"' : ""} />`)
              .join("")}
            <button class="win__arrow win__arrow--prev" type="button" aria-label="${T("prevShot")}">‹</button>
            <button class="win__arrow win__arrow--next" type="button" aria-label="${T("nextShot")}">›</button>
            <div class="win__dots${p.shots.length > 8 ? " win__dots--many" : ""}">${p.shots.map((alt, i) => `<button type="button" aria-label="${T("seeShot")} ${i + 1}: ${esc(alt)}"${i ? "" : ' aria-current="true"'}></button>`).join("")}</div>
          </div>
        </div>
        <div class="proj__info">
          <span class="proj__kind">${esc(p.kind)}</span>
          <h3 class="proj__name">${esc(p.name)}</h3>
          <p class="proj__text">${esc(p.text)}</p>
          ${tagsHTML(p.tags)}
          <div class="proj__links">
            ${p.preview ? `<a class="btn btn--primary btn--sm" href="${esc(p.preview)}" target="_blank" rel="noopener">${T("preview")}</a>` : ""}
            ${p.repo ? `<a class="btn btn--ghost btn--sm" href="${esc(p.repo)}" target="_blank" rel="noopener">${T("repo")}</a>` : ""}
            ${p.private ? `<span class="proj__lock">${T("privateNote")}</span>` : ""}
          </div>
        </div>
      </article>`;
    })
    .join("");

  $$(".win").forEach((win) => {
    const imgs = $$(".win__view img", win), dots = $$(".win__dots button", win), title = $(".win__title", win);
    const p = P.projects[+win.dataset.proj];
    let cur = 0, timer = 0;
    const show = (n) => {
      cur = (n + imgs.length) % imgs.length;
      imgs.forEach((im, i) => {
        im.classList.toggle("is-on", i === cur);
        i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true");
      });
      dots.forEach((d, i) => (i === cur ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
      title.textContent = `${p.name}: ${p.shots[cur]}`;
    };
    // só a capa carrega com a página; as outras telas, quando a pessoa interage com a janela
    const preload = () => imgs.forEach((im) => {
      if (!im.dataset.src) return;
      im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src;
    });
    ["pointerenter", "focusin", "touchstart"].forEach((ev) => win.addEventListener(ev, preload, { once: true, passive: true }));
    const play = () => { if (reduce || timer) return; timer = setInterval(() => show(cur + 1), 1800); };
    const stop = (reset) => { clearInterval(timer); timer = 0; if (reset) show(0); };
    $(".win__arrow--prev", win).addEventListener("click", () => { stop(); show(cur - 1); });
    $(".win__arrow--next", win).addEventListener("click", () => { stop(); show(cur + 1); });
    dots.forEach((d, i) => d.addEventListener("click", () => { stop(); show(i); }));
    // hover (mouse) e foco (teclado) passam as telas sozinhos; ao sair volta para a capa
    win.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && play());
    win.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && stop(true));
    win.addEventListener("focus", () => play());
    win.addEventListener("focusout", (e) => !win.contains(e.relatedTarget) && stop(true));
    win.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { stop(); show(cur + (e.key === "ArrowRight" ? 1 : -1)); e.preventDefault(); }
    });
    // swipe no touch
    let sx = null;
    win.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
    win.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) > 40) { stop(); show(cur + (dx < 0 ? 1 : -1)); }
    });
  });

  // Projetos — paginação (4 por página)
  const PROJ_PER_PAGE = 4;
  let projCards = $$("#projList .proj");
  const projPager = $("#projPager");
  const projPages = Math.ceil(projCards.length / PROJ_PER_PAGE);
  let projPage = 0;
  const setProjPage = (n, user) => {
    projPage = Math.max(0, Math.min(projPages - 1, n));
    const shown = [];
    projCards.forEach((c, i) => {
      const on = Math.floor(i / PROJ_PER_PAGE) === projPage;
      c.hidden = !on;
      if (on) shown.push(c);
    });
    $$("button", projPager).forEach((b) => {
      const k = b.dataset.page;
      if (k === "prev") b.disabled = projPage === 0;
      else if (k === "next") b.disabled = projPage === projPages - 1;
      else k == projPage ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current");
    });
    $(".pager__status", projPager).textContent = `${T("page")} ${projPage + 1} ${T("of")} ${projPages}`;
    if (hasGsap) ScrollTrigger.refresh();
    if (!user) return;
    const top = $("#projetos").getBoundingClientRect().top;
    if (top < 0) {
      const y = scrollY + top - 80;
      if (lenis) lenis.scrollTo(y, { duration: 0.9 }); else scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    }
    if (animate) gsap.fromTo(shown, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.08, clearProps: "transform,opacity" });
  };
  if (projPages > 1) {
    projPager.hidden = false;
    projPager.innerHTML = `
      <button class="pager__btn" type="button" data-page="prev" aria-label="${T("prevPage")}">‹</button>
      ${Array.from({ length: projPages }, (_, i) => `<button class="pager__btn" type="button" data-page="${i}" aria-label="${T("page")} ${i + 1}">${i + 1}</button>`).join("")}
      <button class="pager__btn" type="button" data-page="next" aria-label="${T("nextPage")}">›</button>
      <span class="pager__status visually-hidden" aria-live="polite"></span>`;
    projPager.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const k = b.dataset.page;
      setProjPage(k === "prev" ? projPage - 1 : k === "next" ? projPage + 1 : +k, true);
    });
    setProjPage(0);
  }

  // Projetos — ordem (mais recentes, mais antigos, A–Z)
  const projSort = $("#projSort");
  const byDate = (a, b) => (P.projects[+a.querySelector(".win").dataset.proj].created || "").localeCompare(P.projects[+b.querySelector(".win").dataset.proj].created || "");
  const byName = (a, b) => P.projects[+a.querySelector(".win").dataset.proj].name.localeCompare(P.projects[+b.querySelector(".win").dataset.proj].name, LOCALE, { sensitivity: "base" });
  const sorters = { new: (a, b) => byDate(b, a), old: byDate, az: byName };
  const setProjSort = (key, user) => {
    projCards = [...projCards].sort(sorters[key]);
    const list = $("#projList");
    projCards.forEach((c) => list.appendChild(c));
    $$("button", projSort).forEach((b) => b.setAttribute("aria-pressed", b.dataset.sort === key));
    if (projPages > 1) setProjPage(0, user);
  };
  projSort.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-sort]");
    if (b && b.getAttribute("aria-pressed") !== "true") setProjSort(b.dataset.sort, true);
  });
  setProjSort("new");

  // Formação
  $("#eduList").innerHTML = P.education
    .map(
      (e, i) => `
      <article class="edu-card${i >= FIRST ? " is-extra" : ""}" data-anim>
        <div class="edu-card__inner card">
          <header class="edu-card__head">
            <span class="edu-card__abbr" aria-hidden="true">${esc(e.abbr)}</span>
            <div class="edu-card__meta">
              <span class="edu-card__degree">${esc(e.degree)}</span>
              <h3 class="edu-card__title">${esc(e.title)}</h3>
              <p class="edu-card__org">${esc(e.org)}</p>
            </div>
            <div class="edu-card__side">
              <span class="edu-card__period">${esc(e.period)}</span>
            </div>
          </header>
          <div class="edu-card__body" id="edu-body-${i}">
            <ul class="edu-card__points">
              ${e.points.map((p) => `<li><b>${esc(p.h)}</b><span>${esc(p.t)}</span></li>`).join("")}
            </ul>
            ${tagsHTML(e.tags)}
          </div>
          <button class="edu-card__toggle" type="button" aria-expanded="false" aria-controls="edu-body-${i}">
            <span>${T("eduOpen")}</span><i aria-hidden="true">＋</i>
          </button>
        </div>
      </article>`
    )
    .join("");
  function setEdu(card, open, anim = true) {
    const body = $(".edu-card__body", card), btn = $(".edu-card__toggle", card);
    btn.setAttribute("aria-expanded", open);
    $("span", btn).textContent = open ? T("eduClose") : T("eduOpen");
    card.classList.toggle("is-open", open);
    if (!animate || !anim) { body.style.height = open ? "auto" : "0px"; if (hasGsap) ScrollTrigger.refresh(); return; }
    gsap.fromTo(body, { height: body.offsetHeight }, { height: open ? "auto" : 0, duration: 0.6, ease: "expo.out", onComplete: () => ScrollTrigger.refresh() });
    if (open) gsap.from($$("li", body), { opacity: 0, x: -20, duration: 0.6, stagger: 0.05, ease: "expo.out", clearProps: "transform,opacity" });
  }
  // grade curricular começa recolhida em todas as telas
  $$(".edu-card").forEach((c) => setEdu(c, false, false));
  $$(".edu-card__toggle").forEach((b) => b.addEventListener("click", () => {
    const card = b.closest(".edu-card");
    setEdu(card, !card.classList.contains("is-open"));
  }));

  // Skills
  $("#skillGroups").innerHTML = P.skillGroups
    .map((g) => `<div class="sg" data-anim><h3>${esc(g.name)}</h3><p>${esc(g.desc)}</p>${tagsHTML(g.items)}</div>`)
    .join("");

  // Certificados
  const orgMark = { Google: "G", Oracle: "O", Certiprof: "CP", AWS: "AWS", Cisco: "C" };
  $("#certList").innerHTML = P.certificates
    .map(
      (c, i) => `
      <article class="cert${i >= FIRST ? " is-extra" : ""}" data-tilt>
        <div class="cert__shine" aria-hidden="true"></div>
        <div class="cert__top">
          <span class="cert__seal" aria-hidden="true"><span>${esc(orgMark[c.org] || c.org[0])}</span></span>
          <div class="cert__issuer"><b>${esc(c.org)}</b><span>${T("issued")} ${esc(c.issued)}</span></div>
        </div>
        <h3 class="cert__title">${esc(c.title)}</h3>
        ${tagsHTML(c.skills)}
        ${c.url ? `<a class="cert__link" href="${esc(c.url)}" target="_blank" rel="noopener">${T("credential")} <span aria-hidden="true">↗</span></a>` : ""}
      </article>`
    )
    .join("");

  // "Ver mais": mostra o restante de uma lista e, ao recolher, mantém o botão no mesmo ponto da tela
  function setupMore(list, btn, label) {
    const extra = $$(".is-extra", list);
    if (!extra.length) return;
    const set = (open) => {
      list.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? T("certLess") : T(label, extra.length);
      if (lenis) lenis.resize();
      if (hasGsap) ScrollTrigger.refresh();
    };
    btn.hidden = false;
    set(false);
    btn.addEventListener("click", () => {
      const open = !list.classList.contains("is-open"), before = btn.getBoundingClientRect().top;
      set(open);
      if (open) { extra[0].tabIndex = -1; return extra[0].focus({ preventScroll: true }); }
      const y = scrollY + btn.getBoundingClientRect().top - before;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y);
    });
  }

  // Contato
  const L = P.links;
  const contacts = [
    { ico: "in", t: "LinkedIn", s: "in/lucascassidori", href: L.linkedin },
    { ico: "gh", t: "GitHub", s: "devcassidori", href: L.github },
    { ico: "@", t: "E-mail", s: L.email, href: "mailto:" + L.email },
    { ico: "wa", t: "WhatsApp", s: T("msg"), href: L.whatsapp },
    { ico: "ig", t: "Instagram", s: "@lucassidori", href: L.instagram },
    { ico: "cv", t: T("cv"), s: T("cvSub"), href: L.cv },
  ];
  $("#contactGrid").innerHTML = contacts
    .map(
      (c) => `
      <a class="cl" data-light href="${esc(c.href)}" ${c.href.startsWith("mailto") ? "" : 'target="_blank" rel="noopener"'}>
        <span class="cl__ico" aria-hidden="true">${c.ico}</span>
        <span class="cl__txt"><b>${c.t}</b><span>${esc(c.s)}</span></span>
        <span class="cl__arrow" aria-hidden="true">↗</span>
      </a>`
    )
    .join("");
  // Perguntas comuns
  $("#faqList").innerHTML = P.faq.map((f, i) => `<details${i ? "" : " open"}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  // Atalhos de WhatsApp, com a primeira frase já escrita
  $$("[data-wa]").forEach((a) => (a.href = `${L.whatsapp}?text=${encodeURIComponent(T(a.dataset.wa === "waFaq" ? "waAsk" : "waHello"))}`));
  // Botão fixo: aparece depois da abertura e some onde o formulário já está na tela
  {
    const seen = new Map([[$("#hero"), true], [$("#contato"), false]]);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      $("#waFloat").classList.toggle("is-on", ![...seen.values()].some(Boolean));
    });
    seen.forEach((_, el) => io.observe(el));
  }
  // Pedido de orçamento: monta a mensagem e atualiza os links (WhatsApp / e-mail)
  const bName = $("#briefName"), bType = $("#briefType"), bMsg = $("#briefMsg");
  bType.innerHTML = [...P.services.map((s) => s.title), T("otherType")].map((t) => `<option>${esc(t)}</option>`).join("");
  function updateBrief() {
    const name = bName.value.trim(), msg = bMsg.value.trim();
    const text = [T("hello") + (name ? ` ${T("iam")} ${name}.` : ""), `${T("want")} ${bType.value}`, msg].filter(Boolean).join("\n");
    $("#briefWa").href = `${L.whatsapp}?text=${encodeURIComponent(text)}`;
    $("#briefMail").href = `mailto:${L.email}?subject=${encodeURIComponent(`${T("subject")}: ${bType.value}`)}&body=${encodeURIComponent(text)}`;
  }
  $("#brief").addEventListener("input", updateBrief);
  $("#brief").addEventListener("submit", (e) => e.preventDefault());
  updateBrief();

  /* =================== SCROLL BASE =================== */
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.14, smoothWheel: true });
    if (hasGsap) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
  }
  setupMore($("#expList"), $("#expMore"), "expMore");
  setupMore($("#eduList"), $("#eduMore"), "eduMore");
  setupMore($("#certList"), $("#certMore"), "certMore");

  const nav = $("#nav"), bar = $("#progressBar");
  const navOffset = () => -(nav.offsetHeight + 8);
  function goTo(target, immediate = false) {
    const el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: el.id === "top" ? 0 : navOffset(), immediate, duration: 1.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + (el.id === "top" ? 0 : navOffset()), behavior: reduce || immediate ? "auto" : "smooth" });
  }

  // depois de um salto (tela escura), conclui as animações de entrada da seção de destino,
  // para ela já aparecer montada quando a tela clareia
  function settleIn(sec) {
    if (!hasGsap) return;
    ScrollTrigger.update();
    const vh = innerHeight;
    const inView = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < vh; };
    // 1) o que ainda nem começou a animar: estado final direto
    pendingVis.forEach((v, el) => {
      if (!sec.contains(el) || !inView(el)) return;
      pendingVis.delete(el);
      v.io.unobserve(el);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: v.clear });
      v.cb && v.cb(el);
    });
    // 2) o que já está animando: pula para o fim
    gsap.globalTimeline.getChildren(true, true, false).forEach((t) => {
      if (t.progress() >= 1 || t.repeat() !== 0) return;
      const st = t.scrollTrigger || (t.parent && t.parent.scrollTrigger);
      if (st && st.vars && st.vars.scrub) return;
      if (t.targets().some((x) => x instanceof Element && sec.contains(x))) t.progress(1);
    });
  }

  let max = 1;
  const measure = () => { max = document.documentElement.scrollHeight - innerHeight; };
  new ResizeObserver(measure).observe(document.body);
  measure();
  const onScroll = () => {
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("is-scrolled", scrollY > 40);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =================== MENU MOBILE =================== */
  const burger = $("#burger"), menu = $("#menu");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", T(open ? "closeMenu" : "openMenu"));
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
    document.body.classList.toggle("menu-open", open);
    // com o menu aberto, teclado e leitor de tela ficam só nele
    [$("main"), $(".footer"), $("#waFloat"), $(".nav__logo")].forEach((el) => (el.inert = open));
    if (lenis) open ? lenis.stop() : lenis.start();
  }
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    setMenu(open);
    if (open) menu.scrollTop = 0;
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  matchMedia("(min-width: 1181px)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* =================== NAVEGAÇÃO (âncoras + scroll-spy) =================== */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const el = id === "#top" ? $("#top") : $(id);
    if (!el) return;
    e.preventDefault();
    const wasOpen = menu.classList.contains("is-open");
    // escurece, salta com a tela escura e revela a seção com glitch
    window.GLX.nav(() => {
      if (wasOpen) {
        menu.classList.add("is-instant");
        setMenu(false);
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.remove("is-instant")));
      }
      if (a.dataset.service) { bType.selectedIndex = +a.dataset.service; updateBrief(); }
      goTo(el, true);
      settleIn(el);
    });
    setUrl(id === "#top" ? null : id.slice(1));
  });

  // a URL acompanha a seção visível (#projetos...); no hero volta para o endereço padrão
  let urlId;
  function setUrl(id) {
    if (id === urlId) return;
    urlId = id;
    const url = location.pathname + location.search + (id ? "#" + id : "");
    if (url !== location.pathname + location.search + location.hash) history.replaceState(history.state, "", url);
  }
  function setActive(id) {
    setUrl(id);
    $$("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === id;
      a.classList.toggle("is-active", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  }
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => spy.observe($("#" + s.id)));
    new IntersectionObserver((en) => en[0].isIntersecting && setActive(null), { rootMargin: "-45% 0px -50% 0px" }).observe($("#hero"));
  }

  /* =================== EFEITOS =================== */
  // junta os movimentos do mouse: uma leitura de posição e uma atualização por quadro
  const follow = (el, fn) => {
    let ev = null, raf = 0;
    el.addEventListener("pointermove", (e) => {
      ev = e;
      raf ||= requestAnimationFrame(() => { raf = 0; const r = el.getBoundingClientRect(); fn(ev.clientX - r.left, ev.clientY - r.top, r); });
    }, { passive: true });
    el.addEventListener("pointerleave", () => { cancelAnimationFrame(raf); raf = 0; });
  };
  const cur = $("#cursor");
  if (fine && animate) {
    const x = gsap.quickTo(cur, "x", { duration: 0.22, ease: "power3.out" }), y = gsap.quickTo(cur, "y", { duration: 0.22, ease: "power3.out" });
    let seen = false;
    addEventListener("pointermove", (e) => {
      if (!seen) { seen = true; cur.classList.add("is-on"); gsap.set(cur, { x: e.clientX, y: e.clientY }); }
      x(e.clientX); y(e.clientY);
    }, { passive: true });
    document.addEventListener("pointerover", (e) => cur.classList.toggle("is-hover", !!e.target.closest("a, button, summary, [data-tilt]")));

    $$("[data-magnetic]").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" }), my = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
      follow(el, (px, py, r) => { mx((px - r.width / 2) * 0.18); my((py - r.height / 2) * 0.26); });
      el.addEventListener("pointerleave", () => { mx(0); my(0); });
    });

    // Tilt 3D com reflexo que segue o mouse
    $$("[data-tilt]").forEach((el) => {
      const deg = el.classList.contains("holo-frame") ? 11 : 7;
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.45, ease: "power3.out" }), ry = gsap.quickTo(el, "rotationY", { duration: 0.45, ease: "power3.out" });
      gsap.set(el, { transformPerspective: 1000 });
      follow(el, (x, y, r) => {
        const px = x / r.width, py = y / r.height;
        ry((px - 0.5) * deg * 2); rx((0.5 - py) * deg * 2);
        el.style.setProperty("--mx", px * 100 + "%");
        el.style.setProperty("--my", py * 100 + "%");
      });
      el.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });
  } else cur.remove();

  // Luz que segue o mouse (serviços, experiência e contato)
  if (fine) $$("[data-light]").forEach((el) => follow(el, (x, y) => { el.style.setProperty("--x", x + "px"); el.style.setProperty("--y", y + "px"); }));

  // Onda no ponto do clique/toque dos botões
  if (!reduce) document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".btn");
    if (!b) return;
    const r = b.getBoundingClientRect(), w = document.createElement("i");
    w.className = "ripple";
    w.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px`;
    b.appendChild(w);
    setTimeout(() => w.remove(), 650);
  });

  // Glitch periódico, só com o título visível
  if (!reduce) $$(".glitch, .wa-float").forEach((g) => {
    let on = false;
    new IntersectionObserver(([en]) => (on = en.isIntersecting)).observe(g);
    (function fire() {
      if (on && !document.hidden) { g.classList.add("is-glitching"); setTimeout(() => g.classList.remove("is-glitching"), 360); }
      setTimeout(fire, 3200 + Math.random() * 3200);
    })();
  });

  // Esfera 3D de skills (só anima quando visível)
  const sphere = $("#sphere"), stage = $("#sphereStage");
  const tagEls = P.sphereSkills.map((s) => {
    const t = document.createElement("span");
    t.className = "tag"; t.textContent = s; sphere.appendChild(t); return t;
  });
  const N = tagEls.length;
  const pts = tagEls.map((_, i) => {
    const phi = Math.acos(-1 + (2 * i + 1) / N), theta = Math.sqrt(N * Math.PI) * phi;
    return [Math.cos(theta) * Math.sin(phi), Math.sin(theta) * Math.sin(phi), Math.cos(phi)];
  });
  let ax = 0.3, ay = 0, vx = 0.0025, vy = 0.004, dragging = false, lx = 0, ly = 0, sphereOn = false, sphereRaf = 0;
  stage.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    vy = (e.clientX - lx) * 0.0008; vx = (e.clientY - ly) * -0.0008; lx = e.clientX; ly = e.clientY;
  });
  ["pointerup", "pointercancel"].forEach((ev) => stage.addEventListener(ev, () => (dragging = false)));
  let R = stage.clientWidth * 0.4;
  new ResizeObserver(() => { R = stage.clientWidth * 0.4; if (!sphereRaf) sphereLoop(); }).observe(stage);
  function sphereLoop() {
    cancelAnimationFrame(sphereRaf); sphereRaf = 0;
    ax += vx; ay += vy;
    if (!dragging) { vx += (0.0015 - vx) * 0.02; vy += (0.004 - vy) * 0.02; }
    const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
    for (let i = 0; i < N; i++) {
      const [x, y, z] = pts[i];
      const y1 = y * ca - z * sa, z1 = y * sa + z * ca;
      const x2 = x * cb + z1 * sb, z2 = -x * sb + z1 * cb;
      const s = (z2 + 2) / 3;
      tagEls[i].style.transform = `translate(-50%, -50%) translate3d(${x2 * R}px, ${y1 * R}px, ${z2 * R}px)`;
      tagEls[i].style.opacity = 0.2 + s * 0.8;
    }
    if (sphereOn && !reduce) sphereRaf = requestAnimationFrame(sphereLoop);
  }
  sphereLoop();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { sphereOn = en.isIntersecting; if (sphereOn) sphereLoop(); }).observe(stage);
  }

  // Typewriter
  const code = [
    ["c", `${T("codeComment")}\n`],
    ["k", "const "], ["p", "lucas"], ["", " = {\n"],
    ["", "  role: "], ["s", `"${P.role}"`], ["", ",\n"],
    ["", "  base: "], ["s", `"${P.location}"`], ["", ",\n"],
    ["", "  degrees: ["], ["s", `"${T("degrees")[0]}"`], ["", ", "], ["s", `"${T("degrees")[1]}"`], ["", ", "], ["s", `"${T("degrees")[2]}"`], ["", "],\n"],
    ["", "  back: ["], ["s", '"C#"'], ["", ", "], ["s", '".NET"'], ["", ", "], ["s", '"Python"'], ["", "],\n"],
    ["", "  front: ["], ["s", '"React"'], ["", ", "], ["s", '"Next.js"'], ["", ", "], ["s", '"TS"'], ["", "],\n"],
    ["", "  ai: ["], ["s", '"LLMs"'], ["", ", "], ["s", '"Agents"'], ["", ", "], ["s", '"MCP"'], ["", "],\n"],
    ["", "  hobbies: ["], ["s", '"jiu-jitsu 🥋"'], ["", ", "], ["s", '"games 🎮"'], ["", "],\n"],
    ["", "};\n\n"],
    ["k", "await "], ["p", "lucas"], ["", ".build("], ["s", `"${T("build")}"`], ["", ");"],
  ];
  let typed = false;
  function typeCode() {
    if (typed) return;
    typed = true;
    const out = $("#typeCode");
    const full = code.map(([c, t]) => (c ? `<span class="${c}">${esc(t)}</span>` : esc(t))).join("");
    if (reduce) return (out.innerHTML = full);
    // reserva a altura final (o card não "cresce" linha a linha) e monta os nós de texto vazios uma vez
    out.innerHTML = full;
    out.style.minHeight = out.offsetHeight + "px";
    out.textContent = "";
    const nodes = code.map(([c, t]) => {
      const tn = document.createTextNode("");
      if (c) { const sp = document.createElement("span"); sp.className = c; sp.appendChild(tn); out.appendChild(sp); }
      else out.appendChild(tn);
      return [tn, t];
    });
    // digitação por tempo (~105 caracteres/s), só acrescentando texto ao nó atual
    const CPS = 105;
    let seg = 0, ch = 0, t0 = 0, done = 0;
    (function step(now) {
      if (!t0) t0 = now;
      let budget = Math.floor(((now - t0) / 1000) * CPS) - done;
      while (budget > 0 && seg < nodes.length) {
        const [tn, t] = nodes[seg];
        const take = Math.min(budget, t.length - ch);
        tn.data += t.slice(ch, ch + take);
        ch += take; budget -= take; done += take;
        if (ch >= t.length) { seg++; ch = 0; }
      }
      if (seg < nodes.length) requestAnimationFrame(step);
      else out.style.minHeight = "";
    })(performance.now());
  }

  /* =================== ANIMAÇÕES DE ENTRADA =================== */
  // IntersectionObserver: robusto quando a altura da página muda (cards expansíveis)
  // elementos aguardando a animação de entrada (para o salto do menu poder concluí-los na hora)
  const pendingVis = new Map();
  function onVisible(els, from, to, cb) {
    if (!els.length) return;
    if (!animate || !("IntersectionObserver" in window)) { cb && els.forEach(cb); return; }
    gsap.set(els, from);
    const clear = [...new Set(["transform", "opacity", ...Object.keys(from)])].join(",");
    let queue = [], timer = 0;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { queue.push(e.target); io.unobserve(e.target); } });
      clearTimeout(timer);
      timer = setTimeout(() => {
        const batch = queue.filter((el) => pendingVis.delete(el)); queue = [];
        if (!batch.length) return;
        gsap.to(batch, { ...to, stagger: 0.05, overwrite: "auto", clearProps: "transform,opacity" });
        cb && batch.forEach(cb);
      }, 40);
    }, { rootMargin: "0px 0px -4% 0px", threshold: 0.01 });
    els.forEach((el) => { pendingVis.set(el, { io, clear, cb }); io.observe(el); });
  }
  const once = (el, fn, margin = "0px 0px -10% 0px") => {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: margin });
    io.observe(el);
  };


  once($(".terminal"), () => setTimeout(typeCode, 120));

  // Títulos: cada palavra sobe girando de trás de uma máscara
  if (animate) $$(".section__title").forEach((t) => {
    t.setAttribute("aria-label", t.textContent);
    t.innerHTML = t.textContent.split(" ").map((w) => `<span class="w" aria-hidden="true"><span>${esc(w)}</span></span>`).join(" ");
  });
  // observa o título (as palavras ficam fora da máscara e nunca "entrariam" na tela)
  if (animate) {
    gsap.set(".section__title .w > span", { yPercent: 115, rotateX: -70, transformPerspective: 700 });
    onVisible($$(".section__title"), {}, {}, (t) => gsap.to($$(".w > span", t), { yPercent: 0, rotateX: 0, duration: 0.7, stagger: 0.03, ease: "expo.out" }));
  }
  onVisible($$(".section__sub, .process__title, .about__text, .brief, .svc, .faq details, #perguntas .btn"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
  onVisible($$("[data-anim]"), { opacity: 0, y: 32, rotateX: 12, transformPerspective: 1000 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.65, ease: "power3.out" });
  onVisible($$(".cl"), { opacity: 0, x: 28 }, { opacity: 1, x: 0, duration: 0.6, ease: "expo.out" });
  // crachás viram ao aparecer
  onVisible($$(".cert"), { opacity: 0, rotateY: -65, transformPerspective: 1200, transformOrigin: "0% 50%" }, { opacity: 1, rotateY: 0, duration: 0.75, ease: "expo.out" });

  const tl = $("#tlExp"), fill = $(".tl__fill", tl), head = $(".tl__head", tl), steps = $("#processWrap");
  if (animate) {
    once($("#langs"), () => gsap.from(".lang__bar i", { scaleX: 0, duration: 1.4, ease: "expo.out", stagger: 0.15 }));
    gsap.from(".terminal", { rotateY: 24, rotateX: 8, opacity: 0, transformPerspective: 1200, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".terminal", start: "top 88%", once: true } });
    gsap.from(".about__visual", { rotateY: -28, scale: 0.9, opacity: 0, transformPerspective: 1200, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".about__visual", start: "top 88%", once: true } });
    gsap.from(".sphere-stage", { scale: 0.4, rotate: -90, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".stack__wrap", start: "top 80%", once: true } });

    // Processo: a linha avança e acende cada etapa
    const li = $$("li", steps);
    ScrollTrigger.create({ trigger: steps, start: "top 82%", end: "bottom 50%", scrub: true, onUpdate: (self) => {
      steps.style.setProperty("--p", self.progress);
      li.forEach((x, i) => x.classList.toggle("is-on", self.progress >= i / li.length + 0.02));
    } });

    // Experiência: o trilho se preenche e os cartões entram em 3D conforme a leitura
    let railH = 0;
    ScrollTrigger.create({ trigger: tl, start: "top 60%", end: "bottom 60%",
      onRefresh: () => (railH = tl.offsetHeight - 10),
      onUpdate: (self) => { fill.style.transform = `scaleY(${self.progress})`; head.style.transform = `translateY(${self.progress * railH}px)`; } });
    $$(".tl__item", tl).forEach((item) => ScrollTrigger.create({ trigger: item, start: "top 60%", onEnter: () => item.classList.add("is-active"), onLeaveBack: () => item.classList.remove("is-active") }));
    const wide = innerWidth > 860;
    onVisible($$(".tl__card", tl), { opacity: 0, rotateY: wide ? 32 : 12, x: wide ? 64 : 20, transformPerspective: 1200, transformOrigin: "0% 50%" }, { opacity: 1, rotateY: 0, x: 0, duration: 0.8, ease: "expo.out" });
    onVisible($$(".tl__date", tl), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" });

    // Hero sai em profundidade; chips flutuam em velocidades diferentes
    gsap.to(".hero__copy", { yPercent: -14, opacity: 0.1, ease: "none", scrollTrigger: { trigger: ".hero", start: innerWidth > 1024 ? "top top" : "center top", end: "bottom top", scrub: true } });
    gsap.to("#head3d", { yPercent: 12, scale: 0.92, ease: "none", scrollTrigger: { trigger: ".hero", start: innerWidth > 1024 ? "top top" : "center top", end: "bottom top", scrub: true } });
    $$("[data-depth]").forEach((el) => gsap.fromTo(el, { y: +el.dataset.depth }, { y: -el.dataset.depth, ease: "none", scrollTrigger: { trigger: ".about__visual", start: "top bottom", end: "bottom top", scrub: true } }));

    // Faixa de tecnologias: sempre andando, acelera e inclina com a rolagem
    const loop = gsap.to("#marquee", { xPercent: -50, duration: 60, ease: "none", repeat: -1 });
    const skew = gsap.quickTo("#marquee", "skewX", { duration: 0.5, ease: "power3.out" });
    const speed = gsap.quickTo(loop, "timeScale", { duration: 0.5, ease: "power2.out" });
    ScrollTrigger.create({ trigger: ".marquee", start: "top bottom", end: "bottom top",
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-1, 1, self.getVelocity() / 2500);
        skew(v * -12); speed(1 + Math.abs(v) * 6);
        clearTimeout(loop.t); loop.t = setTimeout(() => { skew(0); speed(1); }, 120);
      } });
  } else {
    steps.style.setProperty("--p", 1);
    $$("li", steps).forEach((x) => x.classList.add("is-on"));
    $$(".tl__item", tl).forEach((item) => item.classList.add("is-active"));
    fill.style.transform = "none";
  }

  /* =================== ENTRADA =================== */
  const arrival = I18N.arrival;
  if (arrival) {
    // volta para a mesma seção (e o mesmo ponto relativo dentro dela), já que a altura muda entre idiomas
    const sec = arrival.sec && document.getElementById(arrival.sec);
    const target = () => {
      if (!sec) return +arrival.y || 0;
      const r = sec.getBoundingClientRect();
      return Math.max(0, Math.round(scrollY + r.top + (+arrival.frac || 0) * r.height - innerHeight * (I18N.READ || 0.35)));
    };
    const place = () => {
      const y = target();
      if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y);
      if (hasGsap) ScrollTrigger.update();
    };
    place();
    settleIn($("main"));
    document.documentElement.classList.remove("is-lx-arrive");
    I18N.reveal && I18N.reveal();
    // fontes/imagens podem mudar a altura logo depois: corrige uma vez, se a pessoa ainda não rolou
    const y0 = scrollY;
    const fix = () => { if (Math.abs(scrollY - y0) < 4) { if (hasGsap) ScrollTrigger.refresh(); place(); } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(fix, 50));
  } else {
    const root = document.documentElement, h = location.hash && $(location.hash);
    const intro = () => {
      if (!animate) return;
      const title = $(".hero__text"), text = title.textContent;
      title.setAttribute("aria-label", text);
      title.innerHTML = text.split(" ").map((w) => `<span class="w" aria-hidden="true"><span>${esc(w)}</span></span>`).join(" ");
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(".hero__hi", { y: 24, opacity: 0, duration: 0.6, clearProps: "transform,opacity" })
        .from(".hero__text .w > span", { yPercent: 115, rotateX: -80, transformPerspective: 700, duration: 0.85, stagger: 0.03 }, 0.05)
        .from(".hero__lead, .hero__actions, .avail", { y: 28, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: "transform,opacity" }, 0.15)
        .from("#head3d", { opacity: 0, scale: 0.86, duration: 1.1, clearProps: "opacity" }, 0.1)
        .from(".nav > *", { y: -24, opacity: 0, duration: 0.7, stagger: 0.07, clearProps: "transform,opacity" }, 0.2)
        .add(() => { title.textContent = text; title.removeAttribute("aria-label"); });
    };
    if (h) requestAnimationFrame(() => { goTo(h, true); settleIn(h); });
    else if (root.classList.contains("is-booting") && animate) {
      lenis && lenis.stop();
      const lines = T("boot"), log = $("#bootLog"), bar = $("#bootBar");
      let i = 0;
      (function step() {
        log.innerHTML = lines.slice(0, ++i).join("\n");
        bar.style.transform = `scaleX(${i / lines.length})`;
        if (i < lines.length) return setTimeout(step, 60);
        gsap.to("#boot", { clipPath: "inset(0 0 100% 0)", duration: 0.5, delay: 0.05, ease: "power4.inOut", onComplete: () => root.classList.remove("is-booting") });
        setTimeout(() => { lenis && lenis.start(); intro(); }, 250);
      })();
    } else { root.classList.remove("is-booting"); intro(); }
  }
  if (hasGsap) ScrollTrigger.refresh();
})();

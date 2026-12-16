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

  const SECTIONS = ["sobre", "experiencia", "projetos", "formacao", "skills", "certificados", "contato"]
    .map((id, i) => ({ id, label: T("nav")[i] }));
  const num = (i) => String(i + 1).padStart(2, "0");

  /* =================== RENDER =================== */
  $$("[data-link]").forEach((a) => (a.href = P.links[a.dataset.link]));
  $("[data-headline]").textContent = P.headline;
  $("#year").textContent = new Date().getFullYear();

  $("#navLinks").innerHTML = SECTIONS.map((s, i) => `<a href="#${s.id}" data-nav="${s.id}" data-magnetic><span>${num(i)}</span>${s.label}</a>`).join("");
  $("#menuLinks").innerHTML = SECTIONS.map((s, i) => `<a href="#${s.id}" data-nav="${s.id}"><span>${num(i)}</span>${s.label}</a>`).join("");

  // Marquee
  const mq = T("marquee");
  const chunk = mq.map((w) => `<span>${esc(w)}</span><i>✦</i>`).join("");
  $("#marquee").innerHTML = chunk + chunk;

  // Sobre
  $("#aboutText").innerHTML = P.about.map((p) => `<p data-anim>${esc(p)}</p>`).join("");
  $("#offCode").innerHTML = P.offCode
    .map((o) => `<div class="off card" data-tilt data-anim><span class="off__icon" aria-hidden="true">${o.icon}</span><h4>${esc(o.title)}</h4><p>${esc(o.text)}</p></div>`)
    .join("");
  $("#langs").innerHTML = P.languages
    .map((l) => `<div class="lang" data-anim><div class="lang__top">${esc(l.name)}<span>${esc(l.level)}</span></div><div class="lang__bar"><i style="--w:${l.pct}%"></i></div></div>`)
    .join("");

  // Experiência
  $("#expList").innerHTML = P.experience
    .map(
      (e) => `
      <li class="tl__item">
        <div class="tl__node"><span>${e.highlight ? "⬢" : "◆"}</span></div>
        <div class="tl__date">${esc(e.period)}</div>
        <article class="tl__card card" data-tilt>
          <span class="tl__place">// ${esc(e.place)}</span>
          <h3 class="tl__title">${esc(e.title)}</h3>
          <p class="tl__org">${esc(e.org)}</p>
          <ul class="tl__points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          ${e.highlight ? `<div class="tl__hl"><b>★ ${esc(e.highlight.title)}</b><p>${esc(e.highlight.text)}</p></div>` : ""}
          ${tagsHTML(e.tags)}
        </article>
      </li>`
    )
    .join("");

  // Projetos — janelas estilo Windows com galeria de prints (1º print = capa)
  const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
  $("#projList").innerHTML = P.projects
    .map((p, pi) => {
      const src = (i) => `assets/projetos/${p.slug}/${String(i + 1).padStart(2, "0")}.webp`;
      const addr = p.preview ? host(p.preview) : p.repo ? host(p.repo) : T("privateRepo");
      return `
      <article class="proj" data-anim>
        <div class="win" tabindex="0" role="group" aria-roledescription="${T("gallery")}" aria-label="${T("screensOf")} ${esc(p.name)}" data-proj="${pi}">
          <div class="win__bar">
            <span class="win__icon" aria-hidden="true">${esc(p.name[0])}</span>
            <span class="win__title">${esc(p.name)} — ${esc(p.shots[0])}</span>
            <span class="win__caps" aria-hidden="true"><i class="win__min"></i><i class="win__max"></i><i class="win__close"></i></span>
          </div>
          <div class="win__addr" aria-hidden="true">
            <span class="win__nav">‹ › ⟳</span>
            <span class="win__url">${p.private ? "🔒 " : ""}${esc(addr)}</span>
          </div>
          <div class="win__view">
            ${p.shots
              .map((alt, i) => `<img src="${src(i)}" alt="${esc(p.name)}: ${esc(alt)}" width="1280" height="800" loading="${i ? "lazy" : "eager"}" decoding="async"${i ? ' aria-hidden="true"' : ' class="is-on"'} />`)
              .join("")}
            <button class="win__arrow win__arrow--prev" type="button" aria-label="${T("prevShot")}">‹</button>
            <button class="win__arrow win__arrow--next" type="button" aria-label="${T("nextShot")}">›</button>
            <div class="win__dots${p.shots.length > 8 ? " win__dots--many" : ""}">${p.shots.map((alt, i) => `<button type="button" aria-label="${T("seeShot")} ${i + 1}: ${esc(alt)}"${i ? "" : ' aria-current="true"'}></button>`).join("")}</div>
          </div>
        </div>
        <div class="proj__info">
          <span class="proj__kind">// ${esc(p.kind)}</span>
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
      title.textContent = `${p.name} — ${p.shots[cur]}`;
    };
    // com troca rápida (0,7s), carrega todas as telas da janela assim que o usuário interage
    const preload = () => imgs.forEach((im) => (im.loading = "eager"));
    ["pointerenter", "focusin", "touchstart"].forEach((ev) => win.addEventListener(ev, preload, { once: true, passive: true }));
    const play = () => { if (reduce || timer) return; show(cur + 1); timer = setInterval(() => show(cur + 1), 700); };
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
      ${Array.from({ length: projPages }, (_, i) => `<button class="pager__btn" type="button" data-page="${i}" aria-label="${T("page")} ${i + 1}">${String(i + 1).padStart(2, "0")}</button>`).join("")}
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
      <article class="edu-card" data-anim>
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
    .map((g) => `<div class="sg card" data-anim><h3><span>${g.icon}</span>${esc(g.name)}</h3>${tagsHTML(g.items)}</div>`)
    .join("");

  // Certificados
  const orgMark = { Google: "G", Oracle: "O", Certiprof: "CP", AWS: "AWS", Cisco: "C" };
  const CERT_LIMIT = 3; // quantos aparecem antes do "ver mais"
  $("#certList").innerHTML = P.certificates
    .map(
      (c, i) => `
      <article class="cert${i >= CERT_LIMIT ? " cert--extra" : ""}" data-tilt>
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
  const certMore = $("#certMore"), certList = $("#certList");
  const certExtra = P.certificates.length - CERT_LIMIT;
  const setCerts = (open) => {
    certList.classList.toggle("is-open", open);
    certMore.setAttribute("aria-expanded", open);
    certMore.textContent = open ? T("certLess") : T("certMore", certExtra);
    if (hasGsap) ScrollTrigger.refresh();
  };
  if (certExtra > 0) {
    certMore.hidden = false;
    setCerts(false);
    certMore.addEventListener("click", () => {
      const open = !certList.classList.contains("is-open");
      const before = certMore.getBoundingClientRect().top;
      setCerts(open);
      if (open) return $$(".cert--extra a", certList)[0]?.focus({ preventScroll: true });
      // ao recolher, mantém o botão no mesmo ponto da tela (sem "pular" para o rodapé)
      const y = scrollY + certMore.getBoundingClientRect().top - before;
      if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y);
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
      <a class="cl" href="${esc(c.href)}" ${c.href.startsWith("mailto") ? "" : 'target="_blank" rel="noopener"'} data-anim>
        <span class="cl__ico" aria-hidden="true">${c.ico}</span>
        <span class="cl__txt"><b>${c.t}</b><span>${esc(c.s)}</span></span>
        <span class="cl__arrow" aria-hidden="true">↗</span>
      </a>`
    )
    .join("");
  // Luz que segue o mouse dentro de cada contato
  $$(".cl").forEach((el) =>
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", e.clientX - r.left + "px");
      el.style.setProperty("--y", e.clientY - r.top + "px");
    })
  );

  // Split do nome em letras
  $$(".hero__line").forEach((line) => {
    line.innerHTML = [...line.textContent].map((c) => `<span class="ch">${c}</span>`).join("");
  });

  /* =================== BOOT =================== */
  const bootLines = T("boot");
  function boot() {
    return new Promise((resolve) => {
      if (reduce || I18N.arrival) return resolve();
      const log = $("#bootLog"), bar = $("#bootBar"), pct = $("#bootPct");
      let i = 0;
      (function step() {
        log.innerHTML = bootLines.slice(0, i + 1).join("\n");
        const p = Math.round(((i + 1) / bootLines.length) * 100);
        bar.style.width = p + "%";
        pct.textContent = p;
        i++;
        i < bootLines.length ? setTimeout(step, 210) : setTimeout(resolve, 340);
      })();
    });
  }

  /* =================== SCROLL BASE =================== */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.1, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) });
    if (hasGsap) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
    lenis.stop();
  }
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

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("is-scrolled", scrollY > 40);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =================== MENU MOBILE =================== */
  const burger = $("#burger"), menu = $("#menu");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
    document.body.classList.toggle("menu-open", open);
    if (lenis) open ? lenis.stop() : lenis.start();
  }
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  addEventListener("keydown", (e) => e.key === "Escape" && menu.classList.contains("is-open") && setMenu(false));
  matchMedia("(min-width: 1025px)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* =================== NAVEGAÇÃO (âncoras + scroll-spy) =================== */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const el = id === "#top" ? $("#top") : $(id);
    if (!el) return;
    e.preventDefault();
    const wasOpen = menu.classList.contains("is-open");
    if (window.GLX) {
      // escurece primeiro; com a tela escura fecha o menu (sem animação), salta e revela
      window.GLX.nav(() => {
        if (wasOpen) {
          menu.classList.add("is-instant");
          setMenu(false);
          void menu.offsetHeight;
          requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.remove("is-instant")));
        }
        goTo(el, true);
        settleIn(el);
      });
    } else {
      if (wasOpen) setMenu(false);
      setTimeout(() => goTo(el), wasOpen ? 250 : 0);
    }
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
  if (fine && !reduce) {
    const cur = $("#cursor");
    let cx = innerWidth / 2, cy = innerHeight / 2, x = cx, y = cy;
    addEventListener("pointermove", (e) => { cx = e.clientX; cy = e.clientY; });
    (function loop() { x += (cx - x) * 0.2; y += (cy - y) * 0.2; cur.style.transform = `translate(${x}px, ${y}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("pointerover", (e) => cur.classList.toggle("is-hover", !!e.target.closest("a, button, [data-tilt]")));
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        hasGsap ? gsap.to(el, { x: dx * 0.25, y: dy * 0.35, duration: 0.4, ease: "power3.out", overwrite: "auto" }) : (el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`);
      });
      el.addEventListener("pointerleave", () => (hasGsap ? gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)", overwrite: "auto" }) : (el.style.transform = "")));
    });
  } else {
    $("#cursor").style.display = "none";
  }

  // Tilt 3D (só com mouse)
  if (fine && !reduce) {
    $$("[data-tilt]").forEach((el) => {
      const isHero = el.classList.contains("holo-frame");
      const base = isHero ? { rotationY: -10, rotationX: 4, z: 0 } : { rotationY: 0, rotationX: 0, z: 0 };
      const max = isHero ? 12 : 8;
      const set = (v) =>
        hasGsap
          ? gsap.to(el, { ...v, transformPerspective: 1000, duration: 0.6, ease: "power3.out", overwrite: "auto" })
          : (el.style.transform = `perspective(1000px) rotateY(${v.rotationY}deg) rotateX(${v.rotationX}deg) translateZ(${v.z}px)`);
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        set({ rotationY: (px - 0.5) * max * 2, rotationX: (0.5 - py) * max * 2, z: isHero ? 30 : 10 });
        el.style.setProperty("--mx", px * 100 + "%");
        el.style.setProperty("--my", py * 100 + "%");
      });
      el.addEventListener("pointerleave", () => set(base));
    });
  }

  // Glitch periódico
  if (!reduce) {
    $$(".glitch").forEach((g) => {
      (function fire() {
        g.classList.add("is-glitching");
        setTimeout(() => g.classList.remove("is-glitching"), 360);
        setTimeout(fire, 2400 + Math.random() * 3200);
      })();
    });
  }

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
  function sphereLoop() {
    cancelAnimationFrame(sphereRaf);
    const R = stage.clientWidth * 0.4;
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
      tagEls[i].style.zIndex = Math.round(s * 100);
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
        gsap.to(batch, { ...to, stagger: 0.08, overwrite: "auto", clearProps: "transform,opacity" });
        cb && batch.forEach(cb);
      }, 40);
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
    els.forEach((el) => { pendingVis.set(el, { io, clear, cb }); io.observe(el); });
  }
  const once = (el, fn, margin = "0px 0px -10% 0px") => {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: margin });
    io.observe(el);
  };

  function setupSections() {
    // Títulos das seções giram em 3D ao entrar
    onVisible($$(".section__head > *:not(.section__idx)"),
      { opacity: 0, y: 50, rotateX: -60, transformPerspective: 800, transformOrigin: "50% 100%" },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: "expo.out" });

    // Conteúdo genérico
    onVisible($$("#sobre [data-anim], #projetos [data-anim], #skills [data-anim], #formacao [data-anim]"),
      { opacity: 0, y: 50, rotateX: 18, transformPerspective: 1000 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1, ease: "expo.out" });

    // Sobre: terminal + contadores + idiomas
    once($(".about__grid"), () => setTimeout(typeCode, 120));
    if (animate) {
      gsap.from(".terminal", { rotateY: 30, rotateX: 8, z: -260, opacity: 0, transformPerspective: 1200, duration: 1.3, ease: "expo.out",
        scrollTrigger: { trigger: ".about__grid", start: "top 85%", once: true } });
      once($("#langs"), () => gsap.from(".lang__bar i", { scaleX: 0, duration: 1.4, ease: "expo.out", stagger: 0.15 }));
    }

    // Certificados: entram virando
    onVisible($$(".cert"),
      { opacity: 0, rotateY: -70, z: -200, transformPerspective: 1200, transformOrigin: "0% 50%" },
      { opacity: 1, rotateY: 0, z: 0, duration: 1.2, ease: "expo.out" });

    // Contato
    onVisible($$(".cl"), { opacity: 0, y: 30, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" });

    // Skills
    if (animate) gsap.from(".sphere-stage", { scale: 0.4, rotate: -90, opacity: 0, duration: 1.5, ease: "expo.out",
      scrollTrigger: { trigger: ".stack__wrap", start: "top 80%", once: true } });

    // Experiência: trilho + cards 3D
    const tl = $("#tlExp"), fill = $(".tl__fill", tl), head = $(".tl__head", tl);
    if (!animate) { $$(".tl__item", tl).forEach((i) => i.classList.add("is-active")); fill.style.transform = "scaleY(1)"; return; }
    ScrollTrigger.create({
      trigger: tl, start: "top 60%", end: "bottom 60%", scrub: true,
      onUpdate: (self) => { gsap.set(fill, { scaleY: self.progress }); gsap.set(head, { top: self.progress * tl.offsetHeight }); },
    });
    ScrollTrigger.matchMedia({
      "(min-width: 861px)": () => expTimeline(false),
      "(max-width: 860px)": () => expTimeline(true),
    });
    function expTimeline(mobile) {
      $$(".tl__item", tl).forEach((item, i) => {
        const card = $(".tl__card", item), date = $(".tl__date", item), node = $(".tl__node", item);
        const dir = mobile ? 1 : i % 2 === 0 ? -1 : 1;
        gsap.timeline({
          scrollTrigger: {
            trigger: item, start: "top 88%", end: "top 45%", scrub: 0.8,
            onEnter: () => item.classList.add("is-active"),
            onLeaveBack: () => item.classList.remove("is-active"),
          },
        })
          .from(card, { rotateY: dir * (mobile ? 30 : 70), rotateX: 10, x: dir * (mobile ? 30 : 110), z: -220, opacity: 0, transformPerspective: 1200, ease: "power3.out" })
          .from(date, { x: (mobile ? 1 : -dir) * 60, opacity: 0, filter: "blur(8px)", ease: "power3.out" }, 0)
          .from(node, { scale: 0, rotate: 225, ease: "back.out(2)" }, 0);
      });
    }
  }

  /* =================== INTRO + SCROLL GLOBAL =================== */
  function intro() {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to("#boot", { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "power4.inOut" })
      .set("#boot", { display: "none" })
      .from(".hero__line .ch", { yPercent: 120, rotateX: -90, opacity: 0, duration: 1.3, stagger: 0.035 }, "-=0.35")
      .from(".badge-holo", { scaleX: 0, opacity: 0, duration: 0.9 }, "-=0.9")
      .from([".hero .eyebrow", ".hero__lead", ".hero__actions"], { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, "-=0.8")
      .from(".holo-frame", { rotateY: -70, rotateX: 25, z: -400, opacity: 0, duration: 1.6 }, "-=1.4")
      .from(".float-chip", { scale: 0, opacity: 0, duration: 0.8, stagger: 0.12, ease: "back.out(2)" }, "-=0.9")
      .from(".nav > *", { y: -30, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: "transform,opacity" }, "-=1");
    // Proteção: se o navegador pausar as animações, finaliza a intro
    setTimeout(() => tl.progress() < 1 && tl.progress(1), 6000);
  }

  function globalScroll() {
    gsap.to(".hero__copy", { yPercent: -25, opacity: 0, rotateX: 20, transformPerspective: 900, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__visual", { yPercent: 20, rotateY: 25, scale: 0.88, opacity: 0.2, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    $$("[data-depth]").forEach((el) =>
      gsap.to(el, { y: -+el.dataset.depth * 2.5, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
    );
    gsap.fromTo("#marquee", { xPercent: 0 }, { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 0.5 } });
    $$(".section__idx").forEach((n) =>
      gsap.fromTo(n, { yPercent: 30 }, { yPercent: -30, ease: "none", scrollTrigger: { trigger: n.parentElement, start: "top bottom", end: "bottom top", scrub: true } })
    );
  }

  setupSections();
  boot().then(() => {
    document.body.classList.remove("is-loading");
    lenis && lenis.start();
    const arrival = I18N.arrival;
    if (arrival) {
      // voltando de uma troca de idioma: sem boot/intro, mesma posição da página
      $("#boot").remove();
      if (animate) globalScroll();
      if (hasGsap) ScrollTrigger.refresh();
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
      return;
    }
    if (!animate) $("#boot").remove();
    else { intro(); globalScroll(); }
    const h = location.hash && $(location.hash);
    if (h) setTimeout(() => goTo(h), animate ? 1200 : 0);
    if (hasGsap) ScrollTrigger.refresh();
  });
})();

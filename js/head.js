/* Abertura: cabeça holográfica que representa uma IA. Ela se mexe e pisca sozinha,
   e olha de leve para o cursor quando há mouse. Formato em head-data.js.
   Só desenha enquanto está visível. */
import * as THREE from "three";

const canvas = document.getElementById("head3d"), data = window.HEAD_DATA;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(pointer: coarse)").matches;
try { start(); } catch (e) { canvas.hidden = true; } // sem WebGL: a abertura fica só com o texto

function buildHead() {
  const raw = new Uint16Array(Uint8Array.from(atob(data.d), (c) => c.charCodeAt(0)).buffer);
  const { cols, rows, max, center } = data, W = cols * 2 + 1;
  const pos = new Float32Array(W * (rows + 1) * 3), uv = new Float32Array(W * (rows + 1) * 2), idx = [];
  for (let j = 0; j <= rows; j++) {
    const th = (Math.PI * j) / rows;
    for (let i = 0; i < W; i++) {
      const s = i - cols, a = Math.abs(s), ph = Math.PI * Math.pow(a / cols, 1.45) * Math.sign(s || 1);
      const r = (raw[j * (cols + 1) + a] / 65535) * max, n = j * W + i;
      pos.set([Math.sin(th) * Math.sin(ph) * r, center + Math.cos(th) * r, Math.sin(th) * Math.cos(ph) * r], n * 3);
      uv.set([i, j], n * 2);
      if (i < W - 1 && j < rows) idx.push(n, n + W, n + 1, n + 1, n + W, n + W + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: false });
  let dpr = Math.min(devicePixelRatio, 1.5);
  renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  const U = { uTime: { value: 0 }, uLid: { value: 1 }, uGaze: { value: new THREE.Vector2() }, uGlitch: { value: 0 } };

  /* ---------- cabeça ---------- */
  const vertexShader = `
    varying vec3 vPos; varying vec3 vN; varying vec3 vView; varying vec2 vGrid;
    uniform float uTime, uGlitch;
    void main(){
      vPos = position; vGrid = uv;
      vec3 p = position;
      // interferência: fatias que escapam para o lado por um instante
      p.x += uGlitch * step(0.72, fract(sin(floor(position.y*9.0 + uTime*20.0)*12.98)*437.5)) * 0.16;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vN = normalize(normalMatrix * normal); vView = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`;
  const holo = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, vertexShader,
    fragmentShader: `
      varying vec3 vPos; varying vec3 vN; varying vec3 vView; varying vec2 vGrid;
      uniform float uTime, uLid; uniform vec2 uGaze;
      void main(){
        vec3 n = normalize(vN), v = normalize(vView);
        float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.2);
        float key = max(dot(n, normalize(vec3(-0.55, 0.6, 0.6))), 0.0);
        float side = max(dot(n, normalize(vec3(0.9, -0.1, 0.25))), 0.0);
        // malha fina, igual a um rosto escaneado
        vec2 g = abs(fract(vGrid * 0.5) - 0.5) / fwidth(vGrid * 0.5);
        float mesh = (1.0 - min(min(g.x, g.y), 1.0)) * smoothstep(1.2, 0.25, fwidth(vGrid.y));
        float scan = 0.88 + 0.12 * sin(vPos.y * 120.0 - uTime * 4.0);
        float band = smoothstep(0.10, 0.0, abs(vPos.y - (mod(uTime * 0.55, 4.2) - 1.9)));
        vec3 deep = vec3(0.04, 0.28, 0.37), cyan = vec3(0.24, 0.80, 0.90), ice = vec3(0.84, 0.98, 1.0), aqua = vec3(0.37, 0.88, 0.69);
        vec3 col = mix(deep, cyan, key * key * 0.85 + rim * 0.7);
        col = mix(col, aqua, side * side * 0.45);
        col += ice * (pow(key, 7.0) * 0.4 + rim * rim * 0.55 + band * 0.35) + cyan * mesh * 0.24;
        float a = 0.42 + key * 0.38 + rim * 0.5 + mesh * 0.2 + band * 0.25;
        // olhos: amêndoa de luz com íris; a pálpebra fecha ao piscar
        if (vPos.z > 0.4) {
          vec2 e = vec2((abs(vPos.x) - 0.28) / 0.14, (vPos.y - 0.09 - (abs(vPos.x) - 0.28) * 0.12) / 0.066);
          float open = 1.0 - e.x * e.x, edge = min(open * uLid * 0.78 - e.y, open * 0.9 + e.y) ;
          float inside = smoothstep(0.0, 0.18, edge) * step(abs(e.x), 1.0);
          vec2 q = vec2((vPos.x - sign(vPos.x) * 0.28 - uGaze.x * 0.045) / 0.062, (vPos.y - 0.09 - uGaze.y * 0.016) / 0.062);
          float r = length(q);
          vec3 eye = mix(vec3(0.10, 0.42, 0.52), vec3(0.45, 0.95, 1.0), smoothstep(1.1, 0.75, r));
          eye = mix(eye, ice * 1.25, smoothstep(0.7, 0.2, r));
          col = mix(col, eye, inside); a = mix(a, 1.0, inside);
          float lash = smoothstep(0.16, 0.0, abs(edge)) * step(abs(e.x), 1.0);
          col += ice * lash * 0.5; a += lash * 0.3;
        }
        // o pescoço se desfaz em faixas de luz
        float fade = smoothstep(-1.62, -0.95, vPos.y + sin(vPos.y * 42.0 + uTime * 1.5) * 0.09);
        gl_FragColor = vec4(col * scan, clamp(a, 0.0, 1.0) * fade * scan);
      }`,
  });
  const geo = buildHead(), head = new THREE.Group();
  // primeiro só a profundidade: a parte de trás não aparece através do rosto
  const mask = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: U, vertexShader, colorWrite: false, fragmentShader: "varying vec3 vPos; void main(){ if (vPos.y < -1.5) discard; gl_FragColor = vec4(0.0); }" }));
  mask.renderOrder = -1;
  head.add(mask, new THREE.Mesh(geo, holo));
  head.scale.setScalar(1.18);
  scene.add(head);

  /* ---------- pontos de dados que sobem em volta ---------- */
  const N = touch ? 90 : 180, pp = new Float32Array(N * 3), ps = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * 6.283, r = 0.5 + Math.random() * 1.15;
    pp.set([Math.cos(a) * r, Math.random() * 3.6, Math.sin(a) * r], i * 3);
    ps[i] = Math.random();
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
  pg.setAttribute("aSeed", new THREE.BufferAttribute(ps, 1));
  const px = { value: dpr };
  const dots = new THREE.Points(pg, new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uPx: px }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aSeed; uniform float uTime, uPx; varying float vA;
      void main(){ vec3 p = position; float h = mod(p.y + uTime * (0.12 + aSeed * 0.3), 3.6); p.y = h - 1.9;
        vA = smoothstep(0.0, 0.4, h) * smoothstep(3.6, 2.0, h) * (0.3 + aSeed * 0.7);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = (2.0 + aSeed * 3.0) * uPx * 7.0 / -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: "varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(0.45, 0.93, 1.0, smoothstep(0.5, 0.1, d) * vA); }",
  }));
  scene.add(dots);

  /* ---------- projetor: anéis e feixe de luz ---------- */
  const base = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec2 vP; uniform float uTime;
      void main(){ float r = length(vP), a = atan(vP.y, vP.x), w = fwidth(r) * 1.4;
        float l = smoothstep(w, 0.0, abs(r - 0.85)) + smoothstep(w, 0.0, abs(r - 1.25)) * step(0.0, sin(a * 3.0 + uTime * 0.8)) + smoothstep(w, 0.0, abs(r - 1.6)) * step(0.55, sin(a * 24.0 - uTime)) * 0.8;
        gl_FragColor = vec4(0.31, 0.85, 0.92, l * 0.9 + smoothstep(1.9, 0.0, r) * 0.28); }`,
  }));
  base.rotation.x = -Math.PI / 2;
  base.position.y = -1.95;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.85, 1.5, 48, 1, true), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "varying vec2 vUv; void main(){ gl_FragColor = vec4(0.31, 0.85, 0.92, pow(1.0 - vUv.y, 2.0) * 0.16); }",
  }));
  beam.position.y = -1.2;
  scene.add(base, beam);

  /* ---------- movimento ---------- */
  const m = { x: 0, y: 0, tx: 0, ty: 0 };
  if (!touch) addEventListener("pointermove", (e) => { m.tx = (e.clientX / innerWidth) * 2 - 1.3; m.ty = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  let t = 0, nextBlink = 1.6, blink = 0, nextGaze = 1, gx = 0, gy = 0, nextGlitch = 5, glitch = 0;
  function pose(dt) {
    t += dt;
    U.uTime.value = t;
    const k = 1 - Math.exp(-dt * 4);
    m.x += (m.tx - m.x) * k; m.y += (m.ty - m.y) * k;
    // soma de ondas lentas: nunca repete igual, parece alguém prestando atenção
    head.rotation.y = Math.sin(t * 0.52) * 0.34 + Math.sin(t * 1.13) * 0.09 + m.x * 0.22;
    head.rotation.x = Math.sin(t * 0.71 + 1) * 0.09 + Math.sin(t * 1.7) * 0.02 + m.y * 0.1;
    head.rotation.z = Math.sin(t * 0.43 + 2) * 0.06;
    head.position.y = 0.12 + Math.sin(t * 1.1) * 0.045;
    // piscar: às vezes duas vezes seguidas
    nextBlink -= dt;
    if (nextBlink <= 0) { blink = 0.22; nextBlink = Math.random() < 0.25 ? 0.34 : 2 + Math.random() * 2.6; }
    blink = Math.max(0, blink - dt);
    U.uLid.value = blink > 0 ? Math.abs(blink / 0.11 - 1) : 1;
    // o olhar pula de um ponto a outro
    nextGaze -= dt;
    if (nextGaze <= 0) { gx = Math.random() * 1.6 - 0.8; gy = Math.random() - 0.5; nextGaze = 0.9 + Math.random() * 2; }
    const g = 1 - Math.exp(-dt * 16);
    U.uGaze.value.x += (gx - U.uGaze.value.x) * g; U.uGaze.value.y += (gy - U.uGaze.value.y) * g;
    nextGlitch -= dt;
    if (nextGlitch <= 0) { glitch = 0.18; nextGlitch = 5 + Math.random() * 5; }
    glitch = Math.max(0, glitch - dt);
    U.uGlitch.value = glitch > 0 ? 1 : 0;
  }
  const paint = () => renderer.render(scene, camera);
  let raf = 0, last = 0, visible = true, slow = 0;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(14));
    camera.position.set(0, 0.35, Math.max(1.9 / tan, 1.65 / (tan * camera.aspect)) + 0.35);
    camera.lookAt(0, -0.3, 0);
    camera.updateProjectionMatrix();
    paint();
  }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = (now - last) / 1000;
    if (touch && dt < 0.03) return; // celular: 30 quadros por segundo poupam bateria
    last = now;
    // aparelho sem folga: baixa a resolução em vez de travar
    slow = dt > 0.045 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 25 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.75); px.value = dpr; renderer.setPixelRatio(dpr); resize(); slow = 0; }
    pose(Math.min(dt, 0.1));
    paint();
  }
  const run = () => {
    const on = visible && !document.hidden && !reduce;
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    if (!on) { cancelAnimationFrame(raf); raf = 0; }
  };
  pose(0.001);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
  document.addEventListener("visibilitychange", run);
}

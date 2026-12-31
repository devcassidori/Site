/* Cena 3D de fundo: grid infinito que acende sob o mouse, partículas de dados que
   aceleram com a rolagem e núcleo holográfico. A qualidade se ajusta ao aparelho.
   Reage ao mouse e ao scroll (a câmera "mergulha" na cena ao rolar a página). */
import * as THREE from "three";

const canvas = document.getElementById("bg3d");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const touch = window.matchMedia("(pointer: coarse)").matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, touch ? 1.25 : 1.5));
renderer.setClearColor(0x08141b, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x08141b, 0.045);

const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
camera.position.set(0, 2.2, 10);

const CYAN = new THREE.Color(0x3cc4d8);
const AQUA = new THREE.Color(0x5fe0b0);
const VIOLET = new THREE.Color(0x7b5cff);

/* ---------- Grid floor (shader com linhas que brilham) ---------- */
const gridMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: { uTime: { value: 0 }, uColor: { value: CYAN }, uAqua: { value: AQUA }, uMouse: { value: new THREE.Vector2(0, 0) } },
  vertexShader: `
    varying vec2 vUv; varying vec3 vPos;
    uniform float uTime;
    void main(){
      vUv = uv; vec3 p = position;
      // pequenas ondulações no terreno, mais altas nas laterais
      float side = smoothstep(4.0, 22.0, abs(p.x));
      p.z += sin(p.x*0.35 + uTime*0.6)*0.25*side + cos(p.y*0.25 + uTime*0.4)*1.6*side;
      vPos = p;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0);
    }`,
  fragmentShader: `
    varying vec2 vUv; varying vec3 vPos;
    uniform float uTime; uniform vec3 uColor; uniform vec3 uAqua; uniform vec2 uMouse;
    float line(float v, float w){ float f = abs(fract(v)-0.5); return smoothstep(w, 0.0, 0.5 - f); }
    void main(){
      vec2 g = vPos.xy * 0.5;
      g.y += uTime * 0.6;
      float l = max(line(g.x, 0.035), line(g.y, 0.035));
      float pulse = smoothstep(0.92, 1.0, sin(g.y*0.35 - uTime*1.8)*0.5+0.5);
      vec3 col = mix(uColor, uAqua, pulse);
      float fade = smoothstep(60.0, 4.0, length(vPos.xy));
      float near = smoothstep(7.0, 0.0, distance(vPos.xy, uMouse));
      col = mix(col, vec3(0.85, 0.97, 1.0), near * 0.5);
      float a = l * fade * (0.4 + pulse*0.45 + near*0.9);
      gl_FragColor = vec4(col, a);
    }`,
});
const grid = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 60, 60), gridMat);
grid.rotation.x = -Math.PI / 2;
grid.position.y = -2.4;
scene.add(grid);

/* ---------- Partículas de dados ---------- */
const COUNT = window.innerWidth < 700 ? 260 : 900;
const pos = new Float32Array(COUNT * 3);
const col = new Float32Array(COUNT * 3);
const seed = new Float32Array(COUNT);
for (let i = 0; i < COUNT; i++) {
  pos[i * 3] = (Math.random() - 0.5) * 60;
  pos[i * 3 + 1] = Math.random() * 18 - 2;
  pos[i * 3 + 2] = (Math.random() - 0.5) * 80 - 10;
  const c = Math.random() < 0.12 ? VIOLET : Math.random() < 0.5 ? AQUA : CYAN;
  col.set([c.r, c.g, c.b], i * 3);
  seed[i] = Math.random();
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
pGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
const pMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
  uniforms: { uTime: { value: 0 }, uWarp: { value: 0 }, uPx: { value: renderer.getPixelRatio() } },
  vertexShader: `
    attribute float aSeed; varying vec3 vColor; varying float vA;
    uniform float uTime; uniform float uPx; uniform float uWarp;
    void main(){
      vColor = color;
      vec3 p = position;
      p.y += mod(uTime*0.25*(0.3+aSeed) + aSeed*20.0, 20.0) - 6.0;
      p.x += sin(uTime*0.3 + aSeed*6.28)*0.4;
      vec4 mv = modelViewMatrix * vec4(p,1.0);
      gl_PointSize = (1.2 + aSeed*2.6 + uWarp*2.5) * uPx * (12.0 / -mv.z);
      vA = 0.35 + 0.65*abs(sin(uTime*1.5 + aSeed*40.0));
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    varying vec3 vColor; varying float vA;
    void main(){
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(vColor, a*vA);
    }`,
});
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

/* ---------- Núcleo holográfico ---------- */
const core = new THREE.Group();
core.position.set(4.5, 1.6, -4);
scene.add(core);

const ico = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.6, 1),
  new THREE.MeshBasicMaterial({ color: CYAN, wireframe: true, transparent: true, opacity: 0.55 })
);
core.add(ico);
const icoInner = new THREE.Mesh(
  new THREE.IcosahedronGeometry(0.9, 0),
  new THREE.MeshBasicMaterial({ color: AQUA, wireframe: true, transparent: true, opacity: 0.8 })
);
core.add(icoInner);
const rings = [];
for (let i = 0; i < 3; i++) {
  const r = new THREE.Mesh(
    new THREE.TorusGeometry(2.4 + i * 0.55, 0.012, 5, 96),
    new THREE.MeshBasicMaterial({ color: i === 1 ? AQUA : CYAN, transparent: true, opacity: 0.6 - i * 0.15 })
  );
  r.rotation.x = Math.PI / 2 + (i - 1) * 0.5;
  r.rotation.y = i * 0.7;
  core.add(r);
  rings.push(r);
}

/* Colunas de luz "cidade" ao fundo */
// todas as arestas em uma única malha: 1 desenho em vez de 40
const edges = [];
for (let i = 0; i < 40; i++) {
  const h = 2 + Math.random() * 12, side = Math.random() < 0.5 ? -1 : 1;
  const g = new THREE.EdgesGeometry(new THREE.BoxGeometry(1 + Math.random() * 2, h, 1 + Math.random() * 2));
  g.translate(side * (9 + Math.random() * 22), -2.4 + h / 2, -10 - Math.random() * 50);
  edges.push(...g.attributes.position.array);
  g.dispose();
}
const tGeo = new THREE.BufferGeometry();
tGeo.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));
scene.add(new THREE.LineSegments(tGeo, new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.2 })));

/* ---------- Interação ---------- */
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
window.addEventListener("pointermove", (e) => {
  mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
});

let scrollP = 0, max = 1;
new ResizeObserver(() => { max = document.documentElement.scrollHeight - window.innerHeight; readScroll(); }).observe(document.body);
function readScroll() {
  scrollP = max > 0 ? window.scrollY / max : 0;
}
window.addEventListener("scroll", readScroll, { passive: true });

let lastW = 0;
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  const small = w < 1025;
  core.position.x = small ? 2.2 : 5.2;
  core.position.z = small ? -9 : -5;
  // em telas menores o núcleo fica atrás do texto: bem mais discreto
  core.traverse((o) => { if (o.material) o.material.opacity = (o.userData.a ??= o.material.opacity) * (small ? 0.4 : 1); });
}
// no celular a barra do navegador muda a altura a cada rolagem: só refaz se a largura mudar
window.addEventListener("resize", () => { if (!touch || canvas.clientWidth !== lastW) { lastW = canvas.clientWidth; resize(); } });
resize();
readScroll();

const clock = new THREE.Clock();
const ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.4), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
let lastDraw = 0, sp = 0, t = 0, warp = 0, lastY = window.scrollY, slow = 0, dpr = renderer.getPixelRatio();
function tick() {
  if (!reduce) requestAnimationFrame(tick);
  if (document.hidden) return;
  // na abertura, fluido; depois dela o fundo é discreto e desenha bem menos quadros
  const now = performance.now(), inHero = window.scrollY < window.innerHeight;
  if (now - lastDraw < (inHero ? (touch ? 30 : 0) : 48)) return;
  lastDraw = now;
  const dt = Math.min(clock.getDelta(), 0.1);
  // aparelho sem folga: reduz a resolução do fundo aos poucos
  if (inHero) slow = dt > 0.045 ? slow + 1 : Math.max(0, slow - 1);
  if (slow > 25 && dpr > 0.6) { dpr = Math.max(0.6, dpr * 0.75); renderer.setPixelRatio(dpr); resize(); pMat.uniforms.uPx.value = dpr; slow = 0; }
  const v = Math.min(1, Math.abs(window.scrollY - lastY) / 90);
  lastY = window.scrollY;
  warp += (v - warp) * 0.12;
  t += dt * (1 + warp * 5);
  pMat.uniforms.uWarp.value = warp;
  mouse.x += (mouse.tx - mouse.x) * 0.05;
  mouse.y += (mouse.ty - mouse.y) * 0.05;
  sp += (scrollP - sp) * 0.06;

  gridMat.uniforms.uTime.value = t;
  pMat.uniforms.uTime.value = t;

  ico.rotation.x = t * 0.18; ico.rotation.y = t * 0.24;
  icoInner.rotation.x = -t * 0.4; icoInner.rotation.z = t * 0.3;
  rings.forEach((r, i) => (r.rotation.z = t * (0.15 + i * 0.08) * (i % 2 ? -1 : 1)));
  core.position.y = 1.6 + Math.sin(t * 0.8) * 0.25 - sp * 6;
  // cresce ao sair da abertura, para não disputar espaço com o agente 3D
  core.scale.setScalar(Math.max(0.001, Math.min(1, window.scrollY / window.innerHeight)) * (1 + sp * 0.8));

  // câmera mergulha e gira levemente conforme o scroll
  camera.position.x = mouse.x * 1.2 + Math.sin(sp * Math.PI * 2) * 2.5;
  camera.position.y = 2.2 - mouse.y * 0.6 + sp * 3;
  camera.position.z = 10 - sp * 26;
  camera.lookAt(0, 0.6 + sp * 1.5, camera.position.z - 12);
  camera.rotation.z += Math.sin(sp * Math.PI) * 0.05;

  // ponto do chão sob o mouse
  camera.updateMatrixWorld();
  ray.setFromCamera(ndc.set(mouse.x, -mouse.y), camera);
  if (ray.ray.intersectPlane(floor, hit)) gridMat.uniforms.uMouse.value.set(hit.x, -hit.z);

  renderer.render(scene, camera);
}
tick();
if (reduce) window.addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });

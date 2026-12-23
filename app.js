/* Datos del regalo: cambia aquí la fecha cuando sepas el día exacto. */
const REGALO = {
  nombre: "Daniel Castillo Gallardo",
  fecha: "Marzo de 2027",
  panel: ["ALICANTE", "GINEBRA", "MARZO 2027"], // máximo 10 letras por línea
};

const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
history.scrollRestoration = "manual";
scrollTo(0, 0);
$$("[data-f]").forEach(e => (e.textContent = REGALO[e.dataset.f]));

/* ---------- 1. El lazo que se convierte en cruz suiza ---------- */
const intro = $(".intro"), ribbon = $(".ribbon"), photo = $(".photo"), bow = $(".bow"), tag = $(".tag"), hello = $(".hello");
let W, H, s, opened = false;
const opening = () => intro.classList.contains("opening");
// Una cruz de 12 puntos: primero es la cinta del paquete, luego la cruz, luego la ventana a la foto.
const cross = o => {
  const h = o.w / 2, { x, y } = o;
  return "polygon(" + [[x-h,y-o.t],[x+h,y-o.t],[x+h,y-h],[x+o.r,y-h],[x+o.r,y+h],[x+h,y+h],[x+h,y+o.b],[x-h,y+o.b],[x-h,y+h],[x-o.l,y+h],[x-o.l,y-h],[x-h,y-h]]
    .map(p => p.map(n => n.toFixed(1) + "px").join(" ")).join(",") + ")";
};
const draw = () => { const c = cross(s); ribbon.style.clipPath = c; photo.style.clipPath = c; };
function wrapGift() {
  W = intro.clientWidth; H = intro.clientHeight;
  const narrow = W < 800, w = Math.max(44, Math.min(W * .062, 96));
  s = { x: W * (narrow ? .74 : .72), y: H * (narrow ? .25 : .36), w, l: W, r: W, t: H, b: H };
  draw();
  const bw = w * (narrow ? 3.9 : 4.3);
  gsap.set(bow, { width: bw, x: s.x - bw / 2, y: s.y - bw * .4 });
  gsap.set(tag, narrow ? { x: s.x - W * .66, y: s.y + w * .95 } : { x: s.x + w * .75, y: s.y + w * 1.9 });
  hello.style.width = s.x - w * (narrow ? .75 : 1.3) - hello.offsetLeft + "px";
}
function unlock() {
  opened = true;
  intro.classList.remove("opening"); intro.classList.add("opened");
  photo.style.clipPath = "none"; photo.style.opacity = 1;
  root.classList.remove("locked");
  ScrollTrigger.refresh();
}
function open() {
  if (opened || opening()) return;
  intro.classList.add("opening");
  if (calm) return unlock();
  const w = Math.min(W, H) * .17, arm = w * 5 / 3, big = Math.hypot(W, H) * 1.15;
  gsap.timeline({ onUpdate: draw, onComplete: unlock })
    .set(photo, { opacity: 0 }, 0)
    .to(hello, { x: -60, opacity: 0, duration: .4, ease: "power2.in" }, 0)
    .to(tag, { y: H + 200, rotation: 60, duration: .8, ease: "power2.in" }, 0)
    .to(".ll", { scale: 0, rotation: 40, svgOrigin: "0 0", duration: .5, ease: "back.in(2)" }, .05)
    .to(".lr", { scale: 0, rotation: -40, svgOrigin: "0 0", duration: .5, ease: "back.in(2)" }, .12)
    .to(".tl", { y: 700, rotation: -50, duration: .8, ease: "power2.in" }, .4)
    .to(".tr", { y: 700, rotation: 60, duration: .8, ease: "power2.in" }, .46)
    .to(bow, { autoAlpha: 0, duration: .3 }, .95)
    .to(".knot", { scale: 0, svgOrigin: "0 0", duration: .3 }, .5)
    .to(s, { l: arm, r: arm, t: arm, b: arm, w, x: W / 2, y: H / 2, duration: 1.25, ease: "expo.inOut" }, .55)
    .to(photo, { opacity: 1, duration: .6 }, 2.15)
    .fromTo(".photo img", { scale: 1.35 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 2.15)
    .to(s, { w: big, l: big, r: big, t: big, b: big, duration: 1.3, ease: "power3.in" }, 2.45)
    .from(".photo-text > *", { y: 80, opacity: 0, duration: .8, stagger: .15, ease: "power3.out" }, 3.6);
}
wrapGift();
addEventListener("resize", () => { if (!opened && !opening()) wrapGift(); });
bow.addEventListener("click", open);
$(".pull").addEventListener("click", open);
$(".again").addEventListener("click", () => { scrollTo(0, 0); location.reload(); });

/* nieve */
if (!calm) {
  const c = $(".snow"), x = c.getContext("2d");
  let on = true, fl = [];
  const size = () => {
    const d = Math.min(devicePixelRatio, 2);
    c.width = c.clientWidth * d; c.height = c.clientHeight * d; x.setTransform(d, 0, 0, d, 0, 0);
    fl = Array.from({ length: Math.min(130, c.clientWidth / 9) }, () => ({ x: Math.random() * c.clientWidth, y: Math.random() * c.clientHeight, r: 1 + Math.random() * 3.2, p: Math.random() * 7 }));
  };
  size(); addEventListener("resize", size);
  const tick = t => {
    if (!on) return;
    x.clearRect(0, 0, c.width, c.height); x.fillStyle = "#fff";
    for (const f of fl) {
      f.y += f.r * .32; f.x += Math.sin(t / 1500 + f.p) * .35;
      if (f.y > c.clientHeight + 5) { f.y = -5; f.x = Math.random() * c.clientWidth; }
      x.globalAlpha = .35 + f.r * .15; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
    }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(tick); }).observe(intro);
  requestAnimationFrame(tick);
}

/* ---------- 2. Movimiento ligado al scroll ---------- */
if (!calm) {
  gsap.to(".photo-text", { yPercent: -40, ease: "none", scrollTrigger: { trigger: intro, start: "top top", end: "bottom top", scrub: true } });

  // El tren: cinco paisajes separados por túneles
  const views = $$(".view img"), caps = $$(".caps li"), step = 1.45, total = step * (views.length - 1);
  let cur = 0;
  const ride = gsap.timeline({
    defaults: { ease: "none", duration: 1 },
    scrollTrigger: { trigger: ".train", start: "top top", end: "bottom bottom", scrub: .6 },
    onUpdate() {
      const p = ride.progress() * total;
      views.forEach((v, i) => { v.style.transform = `translateX(${gsap.utils.clamp(-1, 1, p - i * step) * 9.6}%)`; });
      const n = Math.round(p / step);
      if (n !== cur) { caps[cur].classList.remove("on"); caps[cur = n].classList.add("on"); }
    },
  });
  ride.to(".track", { xPercent: -100 * total }, 0).fromTo(".loco", { left: "0%" }, { left: "100%" }, 0);
  gsap.to(".window", { y: 2.5, duration: .22, repeat: -1, yoyo: true, ease: "sine.inOut" });

  // Neuchâtel: la panorámica avanza y el nombre se ensancha
  const pan = $(".pan img");
  gsap.timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { trigger: ".neu", start: "top top", end: "bottom bottom", scrub: .6, invalidateOnRefresh: true } })
    .fromTo(pan, { x: 0 }, { x: () => -Math.max(0, (pan.offsetHeight * 3840 / 1348 - innerWidth) * (innerWidth < 800 ? .88 : 1)) }, 0)
    .fromTo(".pan-text h2", { fontStretch: "62%" }, { fontStretch: "125%", duration: .7 }, 0);

  $$(".par").forEach(i => gsap.fromTo(i, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: i.parentNode, start: "top bottom", end: "bottom top", scrub: true } }));
  $$(".sign").forEach(e => gsap.timeline({ scrollTrigger: { trigger: e.parentNode, start: "bottom 98%" } })
    .from(e, { rotation: -80, duration: 1.5, ease: "elastic.out(1,.45)" }, 0).from(e, { autoAlpha: 0, duration: .15 }, 0));
  gsap.from(".bar", { rotation: 14, x: 120, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: ".choc", start: "top 80%" } });
}

/* ---------- 3. Cencerro, chocolate y reloj ---------- */
let ac;
function ring() {
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    [0, .28].forEach((d, k) => [[540, .3, .9], [811, .22, .6], [1290, .12, .35], [2140, .06, .18]].forEach(([f, g, l]) => {
      const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + d;
      o.type = "triangle"; o.frequency.value = f * (k ? .985 : 1);
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g * .5, t + .004); a.gain.exponentialRampToValueAtTime(.0001, t + l);
      o.connect(a).connect(ac.destination); o.start(t); o.stop(t + l + .05);
    }));
  } catch { /* sin sonido también funciona */ }
}
const moo = ["Te ha mirado. Es buena señal.", "Ahora sabe dónde vives.", "Dice que muuu bien.", "Ya sois amigos. Tráele algo.", "Vale, vale. Deja descansar a la vaca."];
let bells = 0;
$(".cowbtn").addEventListener("click", () => {
  ring(); $(".cow-msg").textContent = moo[Math.min(bells++, moo.length - 1)];
  if (calm) return;
  gsap.fromTo(".bell", { rotation: 26 }, { rotation: 0, duration: 1.8, ease: "elastic.out(1.2,.16)", overwrite: true });
  gsap.fromTo(".clap", { x: -16 }, { x: 0, duration: 1.8, ease: "elastic.out(1.2,.14)", overwrite: true });
  gsap.fromTo(".cowbtn img", { scale: 1.1 }, { scale: 1, duration: .9, ease: "elastic.out(1,.4)", overwrite: true });
});
const bar = $(".bar"), pieces = $$("button", bar);
bar.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return;
  b.disabled = true;
  const left = pieces.filter(p => !p.disabled).length, hide = () => b.classList.add("gone");
  if (calm) hide();
  else gsap.to(b, { y: -90, x: gsap.utils.random(-50, 50), rotation: gsap.utils.random(-70, 70), scale: .3, opacity: 0, zIndex: 3, duration: .5, ease: "power2.in", onComplete: hide });
  $(".choc-msg").textContent = left > 10 ? `Quedan ${left}. Nadie está mirando.` : left > 5 ? `Quedan ${left}. Se empieza a notar.` : left > 1 ? `Quedan ${left}. ¿Pensabas dejar alguna?` : left ? "Queda 1. La de la vergüenza." : "No queda ninguna. Bien hecho.";
  if (!left) bar.classList.add("done");
});
$(".ticks").innerHTML = Array.from({ length: 60 }, (_, i) => `<rect x="${i % 5 ? -1.4 : -3.2}" y="-88" width="${i % 5 ? 2.8 : 6.4}" height="${i % 5 ? 7 : 22}" transform="rotate(${i * 6})"/>`).join("");
const zone = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", hour: "numeric", minute: "numeric", hour12: false });
const hands = [$(".hh"), $(".mm"), $(".ss")];
const clock = () => {
  const n = new Date(), [h, m] = zone.format(n).split(":").map(Number), sec = n.getSeconds() + (calm ? 0 : n.getMilliseconds() / 1000);
  [h % 12 * 30 + m / 2, m * 6, Math.min(sec / 58.5, 1) * 360].forEach((a, i) => hands[i].setAttribute("transform", `rotate(${a})`));
};
clock();
let clockOn = false;
const run1 = () => { if (!clockOn) return; clock(); calm ? setTimeout(run1, 1000) : requestAnimationFrame(run1); };
new IntersectionObserver(([e]) => { const start = !clockOn && e.isIntersecting; clockOn = e.isIntersecting; if (start) run1(); }).observe($(".clock"));

/* ---------- 4. Panel de salidas y billetes ---------- */
const board = $(".board"), AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const rows = document.createElement("div"); rows.className = "rows"; board.append(rows);
const cells = REGALO.panel.flatMap((t, r) => {
  const row = document.createElement("div"); row.className = "row" + (r === 2 ? " y" : ""); rows.append(row);
  return [...t.padEnd(10).slice(0, 10)].map((ch, i) => {
    const e = document.createElement("div"); e.className = "cell";
    e.innerHTML = '<div class="half t"><span></span></div><div class="half b"><span></span></div>'; row.append(e);
    return { e, ch, r, i, now: " ", t: $(".t span", e), b: $(".b span", e) };
  });
});
board.setAttribute("aria-label", "Panel de salidas: " + REGALO.panel.join(", "));
async function flip(c, ch) {
  const old = c.now, half = (k, v) => { const d = document.createElement("div"); d.className = "half " + k; d.innerHTML = "<span></span>"; d.firstChild.textContent = v; c.e.append(d); return d; };
  const turn = (el, a, b) => el.animate([{ transform: `rotateX(${a}deg)` }, { transform: `rotateX(${b}deg)` }], { duration: 45, fill: "forwards" }).finished;
  c.now = ch; c.t.textContent = ch;
  const up = half("t", old), dn = half("b", ch); dn.style.transform = "rotateX(90deg)";
  await turn(up, 0, -90); await turn(dn, 90, 0);
  c.b.textContent = ch; up.remove(); dn.remove();
}
async function spin(c) {
  await new Promise(r => setTimeout(r, c.r * 380 + c.i * 60));
  for (let k = 9 + c.i + (Math.random() * 5 | 0); k--;) await flip(c, AB[Math.random() * AB.length | 0]);
  await flip(c, c.ch);
}
function party() {
  const c = $(".confetti"), x = c.getContext("2d"), w = c.width = c.clientWidth, h = c.height = c.clientHeight;
  const top = $(".tickets").offsetTop, col = ["#fff", "#fff", "#FFCB05", "#F3D88A"];
  const ps = Array.from({ length: 170 }, (_, i) => ({ x: i % 2 ? 0 : w, y: top + 300, vx: (i % 2 ? 1 : -1) * (3 + Math.random() * w / 85), vy: -6 - Math.random() * 15, a: Math.random() * 6, s: 5 + Math.random() * 9, c: col[i % 4] }));
  const t0 = performance.now();
  requestAnimationFrame(function f(t) {
    x.clearRect(0, 0, w, h); const age = Math.max(0, t - t0);
    if (age > 5500) return;
    for (const p of ps) {
      p.vy = Math.min(p.vy + .32, 3.4); p.vx *= .982; p.x += p.vx; p.y += p.vy; p.a += .05;
      x.save(); x.globalAlpha = Math.min(1, (5500 - age) / 900); x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, Math.cos(p.a * 2)); x.fillStyle = p.c;
      x.fillRect(-p.s, -p.s / 3, p.s * 2, p.s / 1.5); x.fillRect(-p.s / 3, -p.s, p.s / 1.5, p.s * 2); x.restore();
    }
    requestAnimationFrame(f);
  });
}
const place = (tk, p) => {
  const path = $(".arc-l", tk), L = path.getTotalLength(), at = v => path.getPointAtLength(Math.max(0, Math.min(L, v)));
  const a = at(L * p), b = at(L * p + 1), c = at(L * p - 1);
  $(".plane", tk).setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - c.y, b.x - c.x) * 57.3})`);
};
const box = $(".tickets"), tks = $$("[data-ticket]");
if (calm) {
  cells.forEach(c => (c.t.textContent = c.b.textContent = c.ch));
  tks.forEach(t => place(t, .5));
} else {
  let printed = false;
  const hide = () => { if (!printed) gsap.set(tks, { y: i => -(tks[i].offsetTop - box.offsetTop) - tks[i].offsetHeight - 40 }); };
  hide(); ScrollTrigger.addEventListener("refresh", hide);
  tks.forEach(t => place(t, 0));
  ScrollTrigger.create({ trigger: board, start: "top 72%", once: true, onEnter: () => cells.forEach(spin) });
  ScrollTrigger.create({ trigger: ".slot", start: "top 70%", once: true, onEnter() {
    printed = true;
    gsap.to(tks, { y: 0, duration: 2, ease: "steps(26)", stagger: { each: .9, from: "end" }, onComplete: party });
    const o = { p: 0 };
    gsap.to(o, { p: 1, duration: 3, delay: 2.4, ease: "power1.inOut", onUpdate: () => tks.forEach(t => place(t, o.p)) });
  } });
  if (matchMedia("(hover:hover)").matches) tks.forEach(t => {
    t.addEventListener("pointermove", e => { const r = t.getBoundingClientRect(); gsap.to(t, { rotationY: ((e.clientX - r.left) / r.width - .5) * 7, rotationX: -((e.clientY - r.top) / r.height - .5) * 7, transformPerspective: 1100, duration: .4 }); });
    t.addEventListener("pointerleave", () => gsap.to(t, { rotationX: 0, rotationY: 0, duration: .7 }));
  });
}
$(".print").addEventListener("click", () => print());
document.fonts.ready.then(() => { if (!opened && !opening()) wrapGift(); ScrollTrigger.refresh(); });

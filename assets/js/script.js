const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* EDIT PHOTOS HERE: use an Unsplash ID, or swap src() for paths such as assets/images/cake1.jpg */
const src = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75`;
const offerings = [
  [
    "Celebration Cakes",
    "A centrepiece for the moments worth gathering around.",
    "1535141192574-5d4897c12636",
  ],
  [
    "Birthday Cakes",
    "For candles, wishes and the first slice.",
    "1464349095431-e9a21285b5f3",
  ],
  [
    "Pastries",
    "A small treat for an ordinary afternoon.",
    "1555507036-ab1f4038808a",
  ],
  [
    "Bakery Treats",
    "Everyday bakes for whenever a craving calls.",
    "1509440159596-0249088772ff",
  ],
];
const gallery = [
  ["Layer cake", "1571115177098-24ec42ed204d", "3/4"],
  ["Sweet glaze", "1551024601-bec78aea704b", "1/1"],
  ["Celebration", "1464349095431-e9a21285b5f3", "4/5"],
  ["Cupcakes", "1486427944299-d1955d23e34d", "4/3"],
  ["Chocolate", "1578985545062-69928b1d9587", "2/3"],
  ["Fresh bakes", "1555507036-ab1f4038808a", "1/1"],
];
const why = [
  ["Cakes for celebrations", "M4 20h16M5 20v-8h14v8M12 12V8M12 4v1"],
  ["Everyday sweet treats", "M5 11h14l-2 9H7zM6 11a6 6 0 0 1 12 0"],
  [
    "Convenient location in Ahilyanagar",
    "M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 7v4",
  ],
  ["Open daily, 9 AM to 11 PM", "M12 3a9 9 0 1 0 .1 0M12 7v5l4 2"],
];

$("#cards").innerHTML = offerings
  .map(
    ([t, d, id], i) => `<div class="rv" style="--d:${
      i * 0.12
    }s"><article class="card">
  <div class="clip aspect-[3/4]"><img loading="lazy" src="${src(
    id,
    600
  )}" alt="${t}"></div>
  <h3 class="text-2xl mt-4 px-2">${t}</h3><p class="text-sm px-2 py-2">${d}</p></article></div>`
  )
  .join("");
$("#grid").innerHTML = gallery
  .map(
    ([t, id, r], i) =>
      `<button class="shot" style="aspect-ratio:${r}" data-i="${i}" aria-label="Enlarge: ${t}"><img loading="lazy" src="${src(
        id,
        700
      )}" alt="${t}"><span>${t}</span></button>`
  )
  .join("");
$("#why").innerHTML = why
  .map(
    ([t, p], i) =>
      `<div class="rv py-8 pr-6" style="--d:${
        i * 0.1
      }s"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#A65D54" stroke-width="1" aria-hidden="true"><path d="${p}"/></svg><h3 class="text-2xl mt-5">${t}</h3></div>`
  )
  .join("");

// Shared links, loader, year
const links = $("#links").innerHTML;
$("#menu").innerHTML = links;
$("#footlinks").innerHTML = links;
$("#year").textContent = new Date().getFullYear();
const loader = $("#loader");
const done = () => {
  loader.style.animation = "none";
  loader.classList.add("done");
};
addEventListener("load", () => setTimeout(done, 500));
setTimeout(done, 2000);

// Mobile menu
const toggle = (open) => {
  $("#nav").classList.toggle("open", open);
  $("#burger").setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
};
$("#burger").onclick = () => toggle(!$("#nav").classList.contains("open"));
let busy = false;
$("#menu").onclick = (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  e.preventDefault();
  if (busy) return;
  const go = () => {
    $(a.hash).scrollIntoView();
    history.pushState(null, "", a.hash);
  };
  if (still) {
    toggle(false);
    return go();
  }
  busy = true;
  const line = loader.querySelector("i");
  line.style.animation = "none";
  const menu = $("#menu");
  loader.style.transition = menu.style.transition = "none";
  loader.classList.remove("done"); // cover the screen at once
  toggle(false); // close the menu underneath
  void line.offsetWidth; // restarts the progress line
  line.style.animation = loader.style.transition = menu.style.transition = "";
  setTimeout(go, 100); // scroll behind the loader
  setTimeout(() => {
    done();
    busy = false;
  }, 1800); // then reveal the section
};
addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));
matchMedia("(min-width:1024px)").addEventListener("change", () =>
  toggle(false)
);

// Reveal and active section
const reveal = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }
    }),
  { threshold: 0.1 }
);
$$(".rv,.clip").forEach((el) => reveal.observe(el));
const spy = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        $$("#links a").forEach((a) =>
          a.classList.toggle("on", a.hash === "#" + e.target.id)
        );
    }),
  { rootMargin: "-45% 0px -54%" }
);
$$("section[id]").forEach((s) => spy.observe(s));

// Scroll effects
let waiting = false;
const onScroll = () => {
  $("#nav").classList.toggle("stuck", scrollY > 20);
  $("#top").classList.toggle("show", scrollY > 700);
  $$("[data-parallax]").forEach((el) => {
    if (still || innerWidth <= 768) return void (el.style.translate = "");
    const r = el.parentElement.getBoundingClientRect();
    const y = (r.top + r.height / 2 - innerHeight / 2) * -0.05,
      max = r.height * 0.06;
    el.style.translate = `0 ${Math.max(-max, Math.min(max, y))}px`;
  });
  waiting = false;
};
addEventListener(
  "scroll",
  () => {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true }
);
addEventListener("resize", onScroll);
onScroll();
$("#top").onclick = () => scrollTo({ top: 0 });

// Lightbox (dialog closes on Escape natively)
const box = $("#box");
let at = 0;
const show = (i) => {
  at = (i + gallery.length) % gallery.length;
  const [t, id] = gallery[at];
  Object.assign(box.querySelector("img"), { src: src(id, 1400), alt: t });
};
$("#grid").onclick = (e) => {
  const b = e.target.closest(".shot");
  if (b) {
    show(+b.dataset.i);
    box.showModal();
  }
};
box.onclick = (e) => {
  if (e.target.dataset.go) show(at + +e.target.dataset.go);
  else if (e.target === box || "close" in e.target.dataset) box.close();
};
box.onkeydown = (e) => {
  if (e.key === "ArrowLeft") show(at - 1);
  if (e.key === "ArrowRight") show(at + 1);
};

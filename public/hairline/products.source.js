/**
 * Products: one small still life per product category, drawn with the same kernel as Range.
 * The home page's "What we make" list posts {scene: slug} when a row is hovered; the scene
 * rebuilds and its pieces settle onto the plinth in turn, the lead piece in the bright edge.
 * ?scene=slug opens a scene directly.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, proj, ringAt, rings, prism, run, rrect, solid, put,
  flatDot, place, tdone, tset, tval, tween, disposer, mk, register, seg,
} = HL;

const PH = 6, RISE = 16, STAGGER = 90;

/** A rounded solid centred on (cx, cy), half sizes hx × hy, from z0 to z1. */
function body(P, f, cx, cy, hx, hy, r, b, z0, z1) {
  const [ring, inner] = rings(cx - hx, cy - hy, cx + hx, cy + hy, r, b);
  return prism(P, f, ring, inner, z0, z1);
}
const cyl = (P, f, cx, cy, r, b, z0, z1) => body(P, f, cx, cy, r, r, r, b, z0, z1);

/** A solid whose top differs from its foot (a shoulder, a flask, a tube): the hull of two rings and one crease. */
function taper(P, f, cx, cy, ft, tp, r, b, z0, z1) {
  const foot = rrect(cx - ft[0], cy - ft[1], cx + ft[0], cy + ft[1], r, 6);
  const rt = Math.min(r, tp[1]);
  const top = rrect(cx - tp[0], cy - tp[1], cx + tp[0], cy + tp[1], rt, 6);
  const inner = rrect(cx - tp[0] + b, cy - tp[1] + b, cx + tp[0] - b, cy + tp[1] - b, Math.max(rt - b, 0.4), 6);
  return { sil: poly(hull(ringAt(P, foot, z0).concat(ringAt(P, top, z1)))), crease: open(ringAt(P, run(inner, f), z1)) };
}

/** A flat ring standing z0..z1: the outer wall, the hole on top, and the far inner wall seen through it. */
function band(P, f, cx, cy, R, Ri, z0, z1) {
  const [ring, inner] = rings(cx - R, cy - R, cx + R, cy + R, R, 1);
  const hole = rrect(cx - Ri, cy - Ri, cx + Ri, cy + Ri, Ri, 28);
  const far = run(hole, (s) => !f(s));
  return [
    prism(P, f, ring, inner, z0, z1),
    { sil: poly(ringAt(P, hole, z1)), crease: open(ringAt(P, far, z1).concat(ringAt(P, far, z0).reverse())) },
  ];
}

/** A flat strap along a centre line of [x, y] points, half width w, from z0 to z1. */
function strap(P, pts, w, z0, z1) {
  const edge = (z) => {
    const L = [], R = [];
    pts.forEach(([x, y], i) => {
      const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, pts.length - 1)];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d;
      L.push(P(x + nx * w, y + ny * w, z));
      R.push(P(x - nx * w, y - ny * w, z));
    });
    return L.concat(R.reverse());
  };
  return [
    { sil: poly(edge(z0)), crease: "" },
    { sil: poly(edge(z1)), crease: open(pts.map(([x, y]) => P(x, y, z1))) },
  ];
}

/** ---- pieces: each is (P, f, z, x, y) => parts, bottom to top; z is how far it still has to settle ---- */
const pump = (P, f, z, x, y) => [
  body(P, f, x, y, 11, 8, 5, 1.4, PH + z, 34 + z), body(P, f, x, y, 4, 3.5, 2, 0.8, 34 + z, 40 + z),
  body(P, f, x, y, 1.6, 1.6, 0.8, 0.5, 40 + z, 47 + z), body(P, f, x - 3, y, 8, 2.6, 1.3, 0.6, 47 + z, 51 + z),
];
const jar = (P, f, z, x, y) => [
  body(P, f, x, y, 15, 12, 7, 1.6, PH + z, 20 + z), body(P, f, x, y, 16.5, 13.5, 8, 1.4, 30 + z, 37 + z),
  { sil: seg(P(x - 15, y, 21 + z), P(x - 15, y, 29 + z)) + seg(P(x + 15, y, 21 + z), P(x + 15, y, 29 + z)), crease: "", cls: "nf dash" },
];
const soap = (P, f, z, x, y) => [
  body(P, f, x, y, 15, 9, 4, 1.4, PH + z, 15 + z), body(P, f, x + 1, y - 1, 13, 7.5, 3.5, 1.2, 15 + z, 23 + z),
];
const jug = (P, f, z, x, y) => [
  body(P, f, x, y, 16, 11, 5, 1.4, PH + z, 38 + z), taper(P, f, x, y, [16, 11], [7, 6], 5, 1, 38 + z, 46 + z),
  cyl(P, f, x, y, 5.2, 1, 46 + z, 53 + z), body(P, f, x + 19.5, y, 2.4, 7, 1, 0.5, 20 + z, 42 + z),
];
const spray = (P, f, z, x, y) => [
  body(P, f, x, y, 9, 7, 3.5, 1.2, PH + z, 30 + z), taper(P, f, x, y, [9, 7], [4, 3.5], 3, 1, 30 + z, 37 + z),
  body(P, f, x - 1, y, 5, 3, 1.4, 0.6, 37 + z, 46 + z), body(P, f, x - 8, y, 6, 1.8, 0.9, 0.4, 42 + z, 46 + z),
];
const minipump = (P, f, z, x, y) => [
  body(P, f, x, y, 7, 5.5, 2.5, 1, PH + z, 26 + z), body(P, f, x, y, 2.2, 2.2, 1, 0.5, 26 + z, 31 + z),
  body(P, f, x - 2, y, 5, 1.8, 0.9, 0.4, 31 + z, 34 + z),
];
const shampoo = (P, f, z, x, y) => [
  body(P, f, x, y, 12, 9, 5, 1.4, PH + z, 30 + z), taper(P, f, x, y, [12, 9], [6, 5], 4, 1, 30 + z, 37 + z),
  body(P, f, x, y, 6.5, 5.5, 3, 1, 37 + z, 45 + z),
];
const bowl = (P, f, z, x, y) => [cyl(P, f, x, y, 14, 2.6, PH + z, 15 + z), cyl(P, f, x, y, 16, 1.4, 15 + z, 17.5 + z)];
const collar = (P, f, z, x, y) => [
  ...band(P, f, x, y, 19, 14, PH + z, PH + 6 + z), body(P, f, x + 19, y, 3.8, 6, 1.2, 0.6, PH + z, PH + 9 + z),
];
const tag = (P, f, z, x, y) => [cyl(P, f, x, y, 5, 0.9, PH + z, PH + 3 + z)];
const leash = (P, f, z, x, y) => {
  const pts = Array.from({ length: 14 }, (_, i) => {
    const t = i / 13;
    return [x - 42 * t, y + 22 * t + 6 * Math.sin(t * Math.PI * 2)];
  });
  return [...strap(P, pts, 2.4, PH + z, PH + 1.6 + z), ...band(P, f, x + 8, y - 2, 9, 5.5, PH + z, PH + 3 + z)];
};
const clip = (P, f, z, x, y) => [body(P, f, x, y, 4.5, 3, 1.2, 0.6, PH + z, PH + 5 + z)];
const flask = (P, f, z, x, y) => [
  taper(P, f, x, y, [14, 14], [4.6, 4.6], 14, 1, PH + z, 38 + z), cyl(P, f, x, y, 4.6, 0.8, 38 + z, 48 + z),
  cyl(P, f, x, y, 5.8, 0.8, 48 + z, 51 + z),
];
const beaker = (P, f, z, x, y) => [
  cyl(P, f, x, y, 11, 1.3, PH + z, 34 + z),
  { sil: open(ringAt(P, run(rrect(x - 9.7, y - 9.7, x + 9.7, y + 9.7, 9.7, 24), f), 20 + z)), crease: "", cls: "nf lo" },
];
const rack = (P, f, z, x, y) => [
  body(P, f, x, y, 20, 6, 2, 1, PH + z, PH + 4 + z),
  cyl(P, f, x - 12, y, 3.2, 0.7, PH + 4 + z, 42 + z), cyl(P, f, x, y, 3.2, 0.7, PH + 4 + z, 35 + z),
  cyl(P, f, x + 12, y, 3.2, 0.7, PH + 4 + z, 46 + z),
];
const ghost = (make) => (...a) => make(...a).map((p) => ({ ...p, cls: "nf dash" }));

const SCENES = {
  "personal-care": {
    plinth: [-12, -17, 128, 17], top: 51,
    items: [{ at: [6, -2], make: pump, lead: true }, { at: [52, 2], make: jar }, { at: [102, 0], make: soap }],
  },
  "hygiene-home-care": {
    plinth: [-12, -16, 124, 16], top: 53,
    items: [{ at: [10, -2], make: jug, lead: true }, { at: [58, 0], make: spray }, { at: [98, 4], make: minipump }],
  },
  "pet-care": {
    plinth: [-10, -22, 112, 24], top: 45,
    items: [
      { at: [12, -10], make: shampoo, lead: true }, { at: [44, -10], make: spray }, { at: [84, -6], make: bowl },
      { at: [50, 12], dots: [[0, 3, 5.4, ""], [-7, -4.5, 2.4, ""], [-2.6, -8.6, 2.4, ""], [3, -8.6, 2.4, ""], [7.6, -4.5, 2.4, ""]] },
    ],
  },
  "pet-accessories": {
    plinth: [-12, -22, 116, 22], top: 12,
    items: [
      { at: [26, -4], make: collar, lead: true }, { at: [30, 17], make: tag },
      { at: [96, -10], make: leash }, { at: [54, 12], make: clip },
    ],
  },
  "custom-manufacturing": {
    plinth: [-10, -16, 136, 16], top: 51,
    items: [
      { at: [10, 0], make: flask, lead: true }, { at: [46, 2], make: beaker }, { at: [84, -2], make: rack },
      { at: [116, 0], make: ghost(pump) },
    ],
  },
};

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let items = [], current = "";

  const B = register(stage, (_dt, now) => {
    let moving = false;
    items.forEach((k) => { k.draw(now); if (!tdone(k.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  function show(slug) {
    const sc = SCENES[slug];
    if (!sc || slug === current) return;
    current = slug;
    svg.replaceChildren();
    items = [];
    const [x0, y0, x1, y1] = sc.plinth;
    // one scale per scene, so a small scene is drawn larger and every scene fills about the same width
    const C = Cam(45, 0.5, clamp(280 / (0.7071 * (x1 - x0 + y1 - y0)), 1.9, 2.9));
    fit(C, [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0], [x0, y0, sc.top], [x1, y1, sc.top]], 200, 172);
    const P = proj(C), f = facing(C);

    const g = mk("g", {}, svg);
    const [bo, bi] = rings(x0, y0, x1, y1, 8, 1.6);
    put(solid(g), prism(P, f, bo, bi, 0, PH));

    // far to near, so a nearer piece covers a farther one
    const order = sc.items.slice().sort((a, b) => a.at[0] + a.at[1] - b.at[0] - b.at[1]);
    order.forEach((it, n) => {
      const [x, y] = it.at, ig = mk("g", {}, g), z = tween(RISE), k = { z, draw() {} };
      ig.style.opacity = "0";
      if (it.dots) {
        it.dots.forEach(([dx, dy, r, cls]) => place(flatDot(ig, C, r, cls), P(x + dx, y + dy, PH)));
        k.draw = (now) => { ig.style.opacity = String(clamp(1 - tval(z, now) / RISE, 0, 1)); };
      } else {
        const solids = it.make(P, f, 0, x, y).map((p) => {
          const s = solid(ig);
          if (p.cls) { s.sil.setAttribute("class", p.cls); s.cr.setAttribute("class", p.cls); }
          else if (it.lead) s.sil.classList.add("hi");
          return s;
        });
        let key = "";
        k.draw = (now) => {
          const zv = tval(z, now), kk = zv.toFixed(2);
          if (kk === key) return;
          key = kk;
          ig.style.opacity = String(clamp(1 - zv / RISE, 0, 1));
          it.make(P, f, zv, x, y).forEach((p, j) => put(solids[j], p));
        };
      }
      items.push(k);
      tset(z, 0, performance.now(), n * STAGGER);
      k.draw(performance.now());
    });
    read.textContent = slug;
    B.wake();
  }

  addEventListener("message", (e) => {
    if (e.origin === location.origin && e.data && typeof e.data.scene === "string") show(e.data.scene);
  });
  const first = new URLSearchParams(location.search).get("scene");
  if (first) show(first);

  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "products",
  means: "A still life for each product category: its pieces settle onto a plinth in turn.",
  rules: [1, 8, 9],
  range: [0, 40, 90],
  tour: [[200, 160], null],
  mount,
});

/**
 * Chains: one production line per category, drawn as four stations on a conveyor with the same kernel as Range.
 * The home page's "What we make" list posts {scene: slug} when a row is hovered; the drawing morphs into that line:
 * every line is resampled to the same number of points and slides to its partner in the next drawing,
 * and lines with no partner shrink away or grow in. ?scene=slug opens a scene directly.
 * The equipment is generic: it shows the kind of step, not Auzil's own machines.
 */
const { Cam, clamp, facing, fit, hull, open, poly, proj, ringAt, prism, run, rrect, disposer, mk, lerp, EASE_LIFT } = HL;

const PH = 5, N = 96, DUR = 560;

/** Rounded solids: a rounder corner for a round plan, so a cylinder never shows its facets. */
const rr = (x0, y0, x1, y1, r, b) => {
  const n = r >= Math.min(x1 - x0, y1 - y0) / 2 - 0.01 ? 28 : 10;
  return [rrect(x0, y0, x1, y1, r, n), rrect(x0 + b, y0 + b, x1 - b, y1 - b, Math.max(0.3, r - b), n)];
};

/** A rounded solid centred on (cx, cy), half sizes hx × hy, from z0 to z1. */
function body(P, f, cx, cy, hx, hy, r, b, z0, z1) {
  const [ring, inner] = rr(cx - hx, cy - hy, cx + hx, cy + hy, r, b);
  return prism(P, f, ring, inner, z0, z1);
}
const cyl = (P, f, cx, cy, r, b, z0, z1) => body(P, f, cx, cy, r, r, r, b, z0, z1);

/** A solid whose top differs from its foot (a shoulder): the hull of two rings and one crease. */
function taper(P, f, cx, cy, ft, tp, r, b, z0, z1) {
  const foot = rrect(cx - ft[0], cy - ft[1], cx + ft[0], cy + ft[1], r, 10);
  const rt = Math.min(r, tp[1]);
  const top = rrect(cx - tp[0], cy - tp[1], cx + tp[0], cy + tp[1], rt, 10);
  const inner = rrect(cx - tp[0] + b, cy - tp[1] + b, cx + tp[0] - b, cy + tp[1] - b, Math.max(rt - b, 0.4), 10);
  return { sil: poly(hull(ringAt(P, foot, z0).concat(ringAt(P, top, z1)))), crease: open(ringAt(P, run(inner, f), z1)) };
}

/** A flat ring standing z0..z1: the outer wall, the hole on top, and the far inner wall seen through it. */
function band(P, f, cx, cy, R, Ri, z0, z1) {
  const [ring, inner] = rr(cx - R, cy - R, cx + R, cy + R, R, 1);
  const hole = rrect(cx - Ri, cy - Ri, cx + Ri, cy + Ri, Ri, 40);
  const far = run(hole, (s) => !f(s));
  return [
    prism(P, f, ring, inner, z0, z1),
    { sil: poly(ringAt(P, hole, z1)), crease: open(ringAt(P, far, z1).concat(ringAt(P, far, z0).reverse())) },
  ];
}

/** ---- inner lines: open paths with no fill, drawn over the solids ---- */
const line = (d, cls = "nf lo") => ({ sil: d, crease: "", cls });

/** Marks a part to be drawn in the bright edge: one per station. */
const H = (p) => ({ ...p, hi: true });
const box = (P, f, x, y, hx, hy, z0, z1, r = 1.2) => body(P, f, x, y, hx, hy, r, 0.6, z0, z1);

/** ---- stations: each is (P, f, x) => parts, bottom to top, standing on the conveyor at x ---- */
const tank = (P, f, x, h = 30, r = 9) => [
  H(cyl(P, f, x, 0, r, 1.4, PH, PH + h)),
  cyl(P, f, x, 0, r + 0.8, 1, PH + h, PH + h + 2),
  box(P, f, x, 0, 3.6, 3.6, PH + h + 2, PH + h + 9, 1.4),
];

const jug = (P, f, x) => [box(P, f, x, 0, 5, 3.6, PH, PH + 14, 1.6), cyl(P, f, x, 0, 2.4, 0.6, PH + 14, PH + 17)];
const shampoo = (P, f, x) => [box(P, f, x, 0, 4.5, 3.4, PH, PH + 13, 1.6), box(P, f, x, 0, 3, 2.4, PH + 13, PH + 17, 1.2)];

/** A filling head over one pack. */
const filler = (P, f, x, pack) => [
  H(box(P, f, x - 7, 0, 4.5, 3.5, PH, PH + 32, 1.6)),
  box(P, f, x + 1, 0, 9, 3.5, PH + 24, PH + 31, 1.4),
  cyl(P, f, x + 8, 0, 1.3, 0.5, PH + 18, PH + 24),
  ...pack(P, f, x + 8),
];

const labeller = (P, f, x) => [
  H(box(P, f, x, 0, 8, 6, PH, PH + 20, 2)),
  cyl(P, f, x, 0, 3.5, 0.8, PH + 20, PH + 24),
];

const cartons = (P, f, x) => [
  H(box(P, f, x - 5.5, 0, 5.5, 5, PH, PH + 8)),
  box(P, f, x + 5.5, 0, 5.5, 5, PH, PH + 8),
  box(P, f, x, 0, 5.5, 5, PH + 8, PH + 16),
];

/** Moulds of soap, in a tray. */
const tray = (P, f, x) => [
  H(box(P, f, x, 0, 11, 7, PH, PH + 4, 2)),
  ...[-7, 0, 7].map((dx) => box(P, f, x + dx, 0, 3, 5, PH + 4, PH + 10, 1.4)),
];

/** A press over one piece: cuts, stamps, or trims. */
const press = (P, f, x) => [
  H(box(P, f, x - 7, 0, 2, 3, PH, PH + 26, 0.8)),
  box(P, f, x, 0, 4, 3, PH, PH + 5, 0.8),
  cyl(P, f, x, 0, 1.4, 0.5, PH + 13, PH + 21),
  box(P, f, x, 0, 4, 3, PH + 8, PH + 13, 0.8),
  box(P, f, x, 0, 9, 3, PH + 21, PH + 26, 0.8),
  box(P, f, x + 7, 0, 2, 3, PH, PH + 26, 0.8),
];

/** A reel of webbing on its stand. */
const spool = (P, f, x) => [
  H(cyl(P, f, x, 0, 9, 0.8, PH, PH + 1.5)),
  cyl(P, f, x, 0, 7.5, 1, PH + 1.5, PH + 9.5),
  cyl(P, f, x, 0, 9, 0.8, PH + 9.5, PH + 11),
  cyl(P, f, x, 0, 2.2, 0.5, PH + 11, PH + 15),
];

const stitcher = (P, f, x) => [
  H(box(P, f, x, 0, 9, 6, PH, PH + 10, 1)),
  box(P, f, x - 5, 0, 2, 2, PH + 10, PH + 28, 0.8),
  box(P, f, x, 0, 8, 2, PH + 24, PH + 28, 0.8),
  cyl(P, f, x + 6, 0, 1.8, 0.6, PH + 14, PH + 24),
];

/** A finished leash, coiled, with its clip. */
const coil = (P, f, x) => {
  const [ring, hole] = band(P, f, x, 0, 9, 5, PH, PH + 6);
  return [H(ring), hole, box(P, f, x + 11, 0, 2.6, 2.2, PH + 1, PH + 8, 0.8)];
};

const flask = (P, f, x) => [
  H(taper(P, f, x, 0, [11, 11], [3.8, 3.8], 11, 1, PH, PH + 30)),
  cyl(P, f, x, 0, 3.8, 0.7, PH + 30, PH + 39),
  cyl(P, f, x, 0, 4.8, 0.7, PH + 39, PH + 42),
];

const rack = (P, f, x) => [
  H(box(P, f, x, 0, 14, 5, PH, PH + 3, 1.5)),
  cyl(P, f, x - 8, 0, 2.6, 0.6, PH + 3, PH + 30),
  cyl(P, f, x, 0, 2.6, 0.6, PH + 3, PH + 24),
  cyl(P, f, x + 8, 0, 2.6, 0.6, PH + 3, PH + 34),
];

const samples = (P, f, x) =>
  [-8, 0, 8].flatMap((dx, i) => {
    const a = cyl(P, f, x + dx, 0, 3.6, 0.9, PH, PH + 12), b = cyl(P, f, x + dx, 0, 2, 0.5, PH + 12, PH + 15);
    return [i ? a : H(a), b];
  });

/** A chain: four stations at fixed places along the conveyor, with a chevron in each gap. */
const XS = [0, 36, 72, 108];
const chain = (...stations) => (P, f) => [
  ...[18, 54, 90].map((x) => line(open([P(x - 2, -3.5, PH), P(x + 1.5, 0, PH), P(x - 2, 3.5, PH)]), "nf")),
  ...stations.flatMap((st, i) => st(P, f, XS[i])),
];

const SCENES = {
  // soap: vat, moulds, stamping, cartons
  "personal-care": chain(tank, tray, press, cartons),
  // blend, dose, fill jugs, cartons
  "hygiene-home-care": chain((P, f, x) => tank(P, f, x, 34), (P, f, x) => tank(P, f, x, 22, 7), (P, f, x) => filler(P, f, x, jug), cartons),
  // shampoo: blend, fill, label, cartons
  "pet-care": chain(tank, (P, f, x) => filler(P, f, x, shampoo), labeller, cartons),
  // leash: webbing reel, cutting, stitching, coiled leash
  "pet-accessories": chain(spool, press, stitcher, coil),
  // research: formulate, test, pilot batch, samples
  "custom-manufacturing": chain(flask, rack, (P, f, x) => tank(P, f, x, 22, 7), samples),
};

const PLINTH = [-16, -11, 124, 11], TOP = PH + 45, AZ = 30;

/** ---- morphing: a drawing is a list of elements, one per path, in paint order ---- */
const toD = (pts, closed) => "M" + pts.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join("L") + (closed ? "Z" : "");

/** Reads "M…L…Z" path strings back into point lists. */
const parse = (d) =>
  d.split("M").filter(Boolean).map((s) => {
    const n = s.match(/-?\d*\.?\d+/g).map(Number), pts = [];
    for (let i = 0; i + 1 < n.length; i += 2) pts.push([n[i], n[i + 1]]);
    return { pts, closed: /Z\s*$/.test(s) };
  }).filter((s) => s.pts.length > 1);

/** n points spread evenly along a path (a closed one without its repeated first point). */
function sample(pts, closed, n) {
  const p = closed ? pts.concat([pts[0]]) : pts, cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const total = cum[cum.length - 1] || 1, out = [];
  for (let k = 0, j = 1; k < n; k++) {
    const t = (closed ? k / n : k / (n - 1)) * total;
    while (j < p.length - 1 && cum[j] < t) j++;
    const u = clamp((t - cum[j - 1]) / ((cum[j] - cum[j - 1]) || 1), 0, 1);
    out.push([lerp(p[j - 1][0], p[j][0], u), lerp(p[j - 1][1], p[j][1], u)]);
  }
  return out;
}

const dist = (a, b, shift = 0, rev = false) => {
  let s = 0;
  for (let i = 0; i < a.length; i++) {
    const q = b[rev ? (shift - i + b.length * 2) % b.length : (i + shift) % b.length];
    s += (a[i][0] - q[0]) ** 2 + (a[i][1] - q[1]) ** 2;
  }
  return s;
};

/** Turns b so its start and direction match a, which is what keeps a morph from twisting. */
function align(a, b, closed) {
  let best = Infinity, shift = 0, rev = false;
  const tries = closed ? b.length : 1;
  for (const r of [false, true]) for (let s = 0; s < tries; s++) {
    const d = closed ? dist(a, b, s, r) : dist(a, r ? b.slice().reverse() : b);
    if (d < best) { best = d; shift = s; rev = r; }
  }
  if (!closed) return rev ? b.slice().reverse() : b;
  return b.map((_, i) => b[rev ? (shift - i + b.length * 2) % b.length : (i + shift) % b.length]);
}

const centre = (pts) => {
  const c = pts.reduce((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0]);
  return pts.map(() => [c[0] / pts.length, c[1] / pts.length]);
};

/** One scene as elements: {pts, closed, cls, kind, idx, rs}. rs is the N-point version used while morphing. */
function elementsOf(sc, P, f) {
  const out = [];
  const add = (d, cls) => parse(d).forEach((s) => {
    const kind = cls.includes("nf") ? "line" : "fill";
    out.push({ ...s, cls, kind, idx: out.length, op: 1, rs: sample(s.pts, s.closed, N) });
  });
  const [x0, y0, x1, y1] = PLINTH;
  const [bo, bi] = rr(x0, y0, x1, y1, 7, 1.4);
  const base = prism(P, f, bo, bi, 0, PH);
  add(base.sil, "sil"); add(base.crease, "nf lo");
  sc(P, f).forEach((p) => {
    if (p.cls) return add(p.sil, p.cls);
    add(p.sil, p.hi ? "sil hi" : "sil");
    if (p.crease) add(p.crease, "nf lo");
  });
  return out;
}

/** Pairs each element of the drawing on screen with one of the next drawing, fills with fills and lines with lines. */
function pair(A, B) {
  const out = [];
  for (const kind of ["fill", "line"]) {
    const a = A.filter((e) => e.kind === kind), b = B.filter((e) => e.kind === kind);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const ea = a[i], eb = b[i];
      if (ea && eb) {
        const closed = ea.closed && eb.closed;
        out.push({ kind, a: ea.rs, b: align(ea.rs, eb.rs, closed), closed, clsA: ea.cls, clsB: eb.cls, oa: ea.op, ob: 1, key: (ea.idx + eb.idx) / 2 });
      } else if (ea) out.push({ kind, a: ea.rs, b: centre(ea.rs), closed: ea.closed, clsA: ea.cls, clsB: ea.cls, oa: ea.op, ob: 0, key: ea.idx });
      else out.push({ kind, a: centre(eb.rs), b: eb.rs, closed: eb.closed, clsA: eb.cls, clsB: eb.cls, oa: 0, ob: 1, key: eb.idx });
    }
  }
  return out.sort((x, y) => x.key - y.key);
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = "", shown = [], raf = 0;

  /** The drawing at rest: the exact paths, not the resampled ones. */
  function settle(els) {
    svg.replaceChildren();
    const g = mk("g", {}, svg);
    els.forEach((e) => mk("path", { class: e.cls, d: toD(e.pts, e.closed) }, g));
    shown = els;
  }

  function morph(to) {
    cancelAnimationFrame(raf);
    const pairs = pair(shown, to);
    if (reduce) return settle(to);
    svg.replaceChildren();
    const g = mk("g", {}, svg);
    pairs.forEach((p) => { p.node = mk("path", {}, g); });
    let t0 = 0;
    const step = (now) => {
      t0 = t0 || now;
      const k = clamp((now - t0) / DUR, 0, 1), e = EASE_LIFT(k);
      pairs.forEach((p) => {
        p.now = p.a.map((q, i) => [lerp(q[0], p.b[i][0], e), lerp(q[1], p.b[i][1], e)]);
        p.op = lerp(p.oa, p.ob, e);
        p.cls = e < 0.5 ? p.clsA : p.clsB;
        p.node.setAttribute("d", toD(p.now, p.closed));
        p.node.setAttribute("class", p.cls);
        p.node.style.opacity = String(p.op);
      });
      // if another hover interrupts, the next morph starts from this very frame
      shown = pairs.map((p) => ({ rs: p.now, closed: p.closed, cls: p.cls, kind: p.kind, idx: p.key, op: p.op }));
      if (k < 1) raf = requestAnimationFrame(step);
      else settle(to);
    };
    raf = requestAnimationFrame(step);
  }

  function show(slug) {
    const sc = SCENES[slug];
    if (!sc || slug === current) return;
    current = slug;
    const [x0, y0, x1, y1] = PLINTH;
    const pts = [[x0, y0, 0], [x1, y0, 0], [x0, y1, 0], [x1, y1, 0], [x0, y0, TOP], [x1, y0, TOP], [x0, y1, TOP], [x1, y1, TOP]];
    // one camera for every chain, sized to fit the box of points
    const one = proj(Cam(AZ, 0.5, 1)), xs = pts.map((p) => one(...p));
    const w = Math.max(...xs.map((p) => p[0])) - Math.min(...xs.map((p) => p[0]));
    const h = Math.max(...xs.map((p) => p[1])) - Math.min(...xs.map((p) => p[1]));
    const C = Cam(AZ, 0.5, clamp(Math.min(380 / w, 270 / h), 1, 5));
    fit(C, pts, 200, 165);
    morph(elementsOf(sc, proj(C), facing(C)));
    read.textContent = slug;
  }

  bag.on(window, "message", (e) => {
    if (e.origin === location.origin && e.data && typeof e.data.scene === "string") show(e.data.scene);
  });
  const first = new URLSearchParams(location.search).get("scene");
  if (first) show(first);

  bag.add(() => { cancelAnimationFrame(raf); svg.replaceChildren(); });
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "chains",
  means: "One production line for each category: soap, home care, shampoo, leashes and a research chain. Each morphs into the next.",
  rules: [1, 8, 9],
  range: [0, 40, 90],
  tour: [[200, 160], null],
  mount,
});

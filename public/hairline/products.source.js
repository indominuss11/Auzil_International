/**
 * Products: one drawn product per category, with its inner lines (label, cap ridges, seams, stitching).
 * The home page's "What we make" list posts {scene: slug} when a row is hovered; the drawing morphs into it:
 * every line is resampled to the same number of points and slides to its partner in the next product,
 * and lines with no partner shrink away or grow in. ?scene=slug opens a scene directly.
 */
const { Cam, clamp, facing, fit, hull, open, poly, proj, ringAt, prism, run, rrect, solid, put, disposer, mk, seg, lerp, EASE_LIFT } = HL;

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

/** A point on a vertical face: axis "x" is the plane x = k (running along y), "y" the plane y = k (running along x). */
const on = (P, axis, k) => (a, z) => (axis === "x" ? P(k, a, z) : P(a, k, z));

/** A label panel on a face, with text rows [z, from, to] (from and to as fractions of the half width). */
function label(P, axis, k, c, hw, z0, z1, rows) {
  const Q = on(P, axis, k);
  const box = poly([Q(c - hw, z0), Q(c + hw, z0), Q(c + hw, z1), Q(c - hw, z1)]);
  const text = rows.map(([z, a0, a1]) => seg(Q(c + a0 * hw, z), Q(c + a1 * hw, z))).join("");
  return [{ sil: box, crease: "", cls: "nf" }, ...(text ? [line(text)] : [])];
}

/** A small disc on a face (a logo, a paw pad). */
function disc(P, axis, k, c, z, r) {
  const Q = on(P, axis, k);
  const pts = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2;
    return Q(c + r * Math.cos(a), z + r * Math.sin(a));
  });
  return { sil: poly(pts), crease: "", cls: "nf" };
}

/** A line round the front of a body at height z (a seam, a base bevel). */
const wrap = (P, f, cx, cy, hx, hy, r, z) =>
  line(open(ringAt(P, run(rrect(cx - hx, cy - hy, cx + hx, cy + hy, r, 14), f), z)));

/** Short vertical ridges round the front of a round cap. */
function ridges(P, f, cx, cy, R, z0, z1, step = 4) {
  const front = run(rrect(cx - R, cy - R, cx + R, cy + R, R, 28), f);
  return line(front.filter((_, i) => i % step === 0).map((q) => seg(P(q.u, q.v, z0), P(q.u, q.v, z1))).join(""));
}

/** An arc of a circle at height z, from angle a0 to a1 in degrees (the front of a round body is about -45..135). */
function arc(P, cx, cy, R, a0, a1, z, cls = "nf lo") {
  const pts = Array.from({ length: 28 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / 27) * Math.PI) / 180;
    return P(cx + R * Math.cos(a), cy + R * Math.sin(a), z);
  });
  return line(open(pts), cls);
}

/** ---- products: each is (P, f) => parts, bottom to top; the first part is drawn in the bright edge ---- */
const pump = (P, f) => {
  const z = PH;
  return [
    body(P, f, 0, 0, 13, 9, 6, 1.4, z, z + 40),
    wrap(P, f, 0, 0, 13, 9, 6, z + 5),
    ...label(P, "y", 9, 0, 7, z + 10, z + 33, [[z + 21, -0.7, 0.7], [z + 17, -0.7, 0.3], [z + 13, -0.7, 0.5]]),
    disc(P, "y", 9, 0, z + 27.5, 2.6),
    taper(P, f, 0, 0, [13, 9], [5.5, 5.5], 6, 1, z + 40, z + 49),
    cyl(P, f, 0, 0, 6, 1, z + 49, z + 53),
    cyl(P, f, 0, 0, 6.8, 1, z + 53, z + 56),
    ridges(P, f, 0, 0, 6.8, z + 53, z + 56, 3),
    cyl(P, f, 0, 0, 1.8, 0.6, z + 56, z + 64),
    body(P, f, -3, 0, 8, 3, 1.4, 0.6, z + 64, z + 69),
    body(P, f, -12.5, 0, 2, 2, 0.8, 0.4, z + 64, z + 67),
  ];
};

const jug = (P, f) => {
  const z = PH;
  return [
    body(P, f, 0, 0, 16, 11, 5, 1.4, z, z + 38),
    wrap(P, f, 0, 0, 16, 11, 5, z + 5),
    wrap(P, f, 0, 0, 16, 11, 5, z + 34),
    ...label(P, "y", 11, 0, 10, z + 9, z + 30, [[z + 16, -0.75, 0.75], [z + 12.5, -0.75, 0.4]]),
    disc(P, "y", 11, 0, z + 24, 3),
    body(P, f, 19.5, 0, 3.2, 7, 1.2, 0.6, z + 20, z + 44),
    ...label(P, "x", 22.7, 0, 3, z + 26, z + 38, []),
    taper(P, f, 0, 0, [16, 11], [7, 6], 5, 1, z + 38, z + 46),
    cyl(P, f, 0, 0, 5.2, 1, z + 46, z + 50),
    cyl(P, f, 0, 0, 6.2, 1, z + 50, z + 58),
    ridges(P, f, 0, 0, 6.2, z + 50, z + 58, 4),
  ];
};

const shampoo = (P, f) => {
  const z = PH;
  const paw = [[-5, 5.2], [-1.8, 7.6], [1.8, 7.6], [5, 5.2]].map(([dx, dz]) => disc(P, "y", 9, dx, z + 17 + dz, 1.6));
  return [
    body(P, f, 0, 0, 12, 9, 5, 1.4, z, z + 32),
    wrap(P, f, 0, 0, 12, 9, 5, z + 4.5),
    ...label(P, "y", 9, 0, 7.5, z + 8, z + 29.5, [[z + 11, -0.6, 0.6]]),
    disc(P, "y", 9, 0, z + 17, 3.2),
    ...paw,
    taper(P, f, 0, 0, [12, 9], [7, 6], 4, 1, z + 32, z + 40),
    body(P, f, 0, 0, 8.5, 6.5, 3.2, 1, z + 40, z + 52),
    wrap(P, f, 0, 0, 8.5, 6.5, 3.2, z + 45),
    arc(P, 0, 0, 1.6, 0, 360, z + 52, "nf"),
  ];
};

const collar = (P, f) => {
  const z = PH, R = 26, Ri = 20.5, H = 6, mid = (R + Ri) / 2;
  const stitch = (a0, a1) => arc(P, 0, 0, mid, a0, a1, z + H);
  return [
    ...band(P, f, 0, 0, R, Ri, z, z + H),
    stitch(22, 72),
    stitch(108, 338),
    body(P, f, mid, 0, 5.5, 5, 1.2, 1.3, z + H, z + H + 2.4),
    line(seg(P(mid - 3.6, 0, z + H + 2.4), P(mid + 3.6, 0, z + H + 2.4)), "nf"),
    ...band(P, f, 0, mid, 4.6, 2.6, z + H, z + H + 2.4),
  ];
};

const bottle = (P, f) => {
  const z = PH, R = 11;
  const tick = (zz) => line(seg(P(R + 5, 0, zz), P(R + 9, 0, zz)));
  const edge = (a) => {
    const t = (a * Math.PI) / 180;
    return seg(P(R * Math.cos(t), R * Math.sin(t), z + 9), P(R * Math.cos(t), R * Math.sin(t), z + 33));
  };
  return [
    cyl(P, f, 0, 0, R, 1.4, z, z + 40),
    arc(P, 0, 0, R, -40, 130, z + 9, "nf dash"),
    arc(P, 0, 0, R, -40, 130, z + 33, "nf dash"),
    line(edge(-40) + edge(130), "nf dash"),
    arc(P, 0, 0, R, 10, 110, z + 25),
    arc(P, 0, 0, R, 20, 100, z + 21),
    arc(P, 0, 0, R, 30, 80, z + 17),
    taper(P, f, 0, 0, [R, R], [5, 5], R, 1, z + 40, z + 49),
    cyl(P, f, 0, 0, 5, 0.9, z + 49, z + 53),
    cyl(P, f, 0, 0, 6, 0.9, z + 53, z + 62),
    ridges(P, f, 0, 0, 6, z + 53, z + 62, 4),
    line(seg(P(R + 7, 0, z), P(R + 7, 0, z + 62)), "nf dash"),
    tick(z),
    tick(z + 62),
  ];
};

const SCENES = {
  "personal-care": { plinth: [-22, -18, 22, 18], top: PH + 69, make: pump },
  "hygiene-home-care": { plinth: [-22, -16, 28, 16], top: PH + 58, make: jug },
  "pet-care": { plinth: [-19, -16, 19, 16], top: PH + 52, make: shampoo },
  "pet-accessories": { plinth: [-29, -29, 29, 29], top: PH + 9, make: collar },
  "custom-manufacturing": { plinth: [-18, -16, 26, 16], top: PH + 62, make: bottle },
};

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
  const [x0, y0, x1, y1] = sc.plinth;
  const [bo, bi] = rr(x0, y0, x1, y1, 7, 1.4);
  const base = prism(P, f, bo, bi, 0, PH);
  add(base.sil, "sil"); add(base.crease, "nf lo");
  sc.make(P, f).forEach((p, j) => {
    if (p.cls) return add(p.sil, p.cls);
    add(p.sil, j === 0 ? "sil hi" : "sil");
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
    const [x0, y0, x1, y1] = sc.plinth, span = x1 - x0 + (y1 - y0);
    const S = clamp(Math.min(300 / (0.7071 * span), 250 / (0.35355 * span + 0.866 * sc.top)), 1.6, 4);
    const C = Cam(45, 0.5, S);
    fit(C, [[x0, y0, 0], [x1, y0, 0], [x0, y1, 0], [x1, y1, 0], [x0, y0, sc.top], [x1, y1, sc.top]], 200, 165);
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
  name: "products",
  means: "One drawn product for each category: pump bottle, detergent jug, pet shampoo, collar, and a blank bottle to your brief. Each morphs into the next.",
  rules: [1, 8, 9],
  range: [0, 40, 90],
  tour: [[200, 160], null],
  mount,
});

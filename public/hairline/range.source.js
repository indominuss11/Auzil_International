/**
 * Range: four packs on a low plinth, a pump bottle, a cream jar, a tube and a
 * pet-care bottle. The pack under the pointer lifts and takes the bright edge;
 * the others part from it, staggered outwards. The slider is the stagger, in ms.
 *
 * The pattern: discrete items on tweens, a stagger by distance, and a hit test
 * on each pack's resting x, so a pack lifting away cannot change the choice.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, proj, ringAt, rings, prism, run, rrect, solid, put,
  flatDot, place, tdone, tset, tval, tween, disposer, mk, pointer, register,
} = HL;

const N = 4, XS = [12, 50, 88, 126], LIFT = 15, PART = 9, PH = 6;
const NAMES = ["pump", "jar", "tube", "pet"];

/** A rounded solid centred on (cx, 0), half sizes hx × hy, from z0 to z1. */
function body(P, front, cx, hx, hy, r, b, z0, z1) {
  const [ring, inner] = rings(cx - hx, -hy, cx + hx, hy, r, b);
  return prism(P, front, ring, inner, z0, z1);
}
/** A solid whose top differs from its foot (a tube, a shoulder): the hull of two rings and one crease. */
function taper(P, front, cx, f, t, r, b, z0, z1) {
  const foot = rrect(cx - f[0], -f[1], cx + f[0], f[1], r, 6), top = rrect(cx - t[0], -t[1], cx + t[0], t[1], Math.min(r, t[1]), 6);
  const inner = rrect(cx - t[0] + b, -t[1] + b, cx + t[0] - b, t[1] - b, Math.max(Math.min(r, t[1]) - b, 0.4), 6);
  return { sil: poly(hull(ringAt(P, foot, z0).concat(ringAt(P, top, z1)))), crease: open(ringAt(P, run(inner, front), z1)) };
}

/** Each pack is a list of parts, bottom to top; each part gives its two path strings at centre x and lift z. */
const PACKS = [
  (P, f, x, z) => [body(P, f, x, 11, 8, 5, 1.4, PH + z, 34 + z), body(P, f, x, 4, 3.5, 2, 0.8, 34 + z, 40 + z), body(P, f, x, 1.6, 1.6, 0.8, 0.5, 40 + z, 47 + z), body(P, f, x - 3, 8, 2.6, 1.3, 0.6, 47 + z, 51 + z)],
  (P, f, x, z) => [body(P, f, x, 15, 12, 7, 1.6, PH + z, 20 + z), body(P, f, x, 16.5, 13.5, 8, 1.4, 20 + z, 27 + z)],
  (P, f, x, z) => [body(P, f, x, 7, 4.5, 3, 1, PH + z, 14 + z), taper(P, f, x, [8, 5], [15, 1.7], 3, 0.6, 14 + z, 52 + z)],
  (P, f, x, z) => [body(P, f, x, 12, 10, 6, 1.6, PH + z, 30 + z), taper(P, f, x, [12, 10], [6, 5], 5, 1.2, 30 + z, 38 + z), body(P, f, x, 6.5, 5.5, 3, 1, 38 + z, 46 + z)],
];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // fitted to the plinth and the tallest pack at its highest, so no pose leaves the frame
  const C = Cam(45, 0.5, 2.2);
  fit(C, [[-10, -16, 0], [150, -16, 0], [150, 16, 0], [-10, 16, 0], [12, 0, 51 + LIFT], [126, 0, 51 + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const base = solid(g);
  const [bo, bi] = rings(-10, -16, 150, 16, 8, 1.6);
  put(base, prism(P, front, bo, bi, 0, PH));

  // one dot on the plinth in front of each pack: the bright one is the pack in play
  const dots = XS.map((x, i) => {
    const d = flatDot(g, C, 1.1, i === 0 ? "dot m" : "dot off");
    place(d, P(x, 12, PH));
    return d;
  });

  const packs = XS.map((x, i) => {
    const parts = PACKS[i](P, front, x, 0).map(() => solid(g));
    return { parts, last: [], dx: tween(0), z: tween(0) };
  });

  function draw(i, now) {
    const k = packs[i], d = tval(k.dx, now), z = tval(k.z, now), key = d.toFixed(2) + z.toFixed(2);
    if (k.key === key) return;
    k.key = key;
    PACKS[i](P, front, XS[i] + d, z).forEach((paths, j) => put(k.parts[j], paths));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    packs.forEach((k, i) => { draw(i, now); if (!tdone(k.dx, now) || !tdone(k.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);
  packs.forEach((_, i) => draw(i, 0));

  // pick by each pack's resting screen x, never by where it is drawn now
  const cx = XS.map((x) => P(x, 0, 24)[0]);
  const hit = ([x, y]) => {
    if (y < 40 || y > P(0, 14, 0)[1] + 20) return -1;
    let a = 0;
    cx.forEach((c, i) => { if (Math.abs(x - c) < Math.abs(x - cx[a])) a = i; });
    return Math.abs(x - cx[a]) < 26 ? a : -1;
  };

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    packs.forEach((k, i) => {
      const delay = Math.abs(i - from) * stag;
      tset(k.dx, a < 0 || i === a ? 0 : i < a ? -PART : PART, now, delay);
      tset(k.z, i === a ? LIFT : 0, now, delay);
      k.parts.forEach((s) => s.sil.classList.toggle("hi", i === a));
      dots[i].setAttribute("class", i === (a < 0 ? 0 : a) ? "dot m" : "dot off");
    });
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }
  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "range",
  means: "Four packs on a plinth: the one under the pointer lifts, and its neighbours part from it in turn.",
  rules: [1, 2, 8, 9],
  range: [0, 40, 90],
  tour: [[110, 150], [190, 160], [280, 150], null],
  mount,
});

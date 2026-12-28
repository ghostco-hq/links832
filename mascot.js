/* Mascot: a real frame-animated character with a state machine.
   Rules it holds to:
   - it belongs to one button: it sits on that button, sleeps on it, wakes on touch;
   - it never crosses another button: to change button it steps off the left edge
     into the page strip beside the buttons and travels there, small enough to fit
     the strip, then steps onto the button it is going to;
   - every frame is registered on one ground line and one horizontal anchor, and
     frames switch with a hard cut, so nothing jitters or ghosts while it walks;
   - position is driven every animation frame, so the body travels continuously
     and the walk cycle advances with the distance covered.
   pointer-events: none keeps every tap on the row itself. */
(() => {
  const m = document.querySelector(".mascot");
  if (!m || m.dataset.kind !== "sprite") return;
  const stage = m.parentElement;
  const links = document.querySelector(".links");
  const rows = links ? [...links.querySelectorAll(".link")] : [];
  if (!rows.length) return;

  const q = (role) => m.querySelector(".mascot__f--" + role);
  const F = {
    walk: [0, 1, 2, 3, 4, 5].map((i) => q("walk" + i)),
    idle: q("idle"),
    blink: q("blink"),
    sit: q("sit"),
    sleep: q("sleep"),
    wake: q("wake"),
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- geometry ----------
  const S = () => stage.getBoundingClientRect();
  const WALK_SPEED = 46;      // px per second at full size
  const STEP = 9;             // px of travel per walk frame
  let H = 46, W = 44, sc = 1;

  const size = () => {
    const rh = rows[0] ? rows[0].getBoundingClientRect().height : 60;
    H = Math.round(Math.max(36, Math.min(62, rh * 0.86)));
    W = Math.round(H * (241 / 252));   // every frame shares this canvas
    m.style.width = W + "px";
    m.style.height = H + "px";
  };
  const glyphLeft = (el, fallback) => {
    if (!el) return fallback;
    const rng = document.createRange();
    rng.selectNodeContents(el);
    const b = rng.getBoundingClientRect();
    return b.width ? b.left : fallback;
  };
  // where it sits on a button: between the icon tile and the first glyph of the
  // label, which is where the button surface is actually clear
  const seatOn = (row) => {
    const s = S(), r = row.getBoundingClientRect();
    const ic = row.querySelector(".link__icon");
    const lab = row.querySelector(".link__label");
    const sub = row.querySelector(".link__sub");
    const icRight = ic ? ic.getBoundingClientRect().right : r.left + 12;
    const textLeft = Math.min(glyphLeft(lab, r.right), glyphLeft(sub, r.right));
    const minX = icRight - s.left + 8;
    const maxX = Math.max(minX, textLeft - s.left - W - 8);
    let x = minX + (maxX - minX) * 0.5;
    // and never wider than the button: on a button means fully on it
    const lo = r.left - s.left + 4, hi = r.right - s.left - W - 4;
    x = Math.max(lo, Math.min(hi, x));
    const ground = r.bottom - s.top - 5;   // paws inside the button, on its surface
    return { x, ground, left: r.left - s.left };
  };
  // the strip of page beside the buttons: the only lane it may travel in, so it
  // can never cross a button it is not sitting on. Its size follows the strip,
  // so it fits on a phone and can stay full size on a wide screen.
  const channel = () => {
    const s = S(), r0 = rows[0].getBoundingClientRect();
    const r1 = rows[1] ? rows[1].getBoundingClientRect() : null;
    const gap = r1 ? Math.max(6, r1.top - r0.bottom) : 20;
    const margin = Math.max(12, r0.left - s.left);
    // it has to fit the page strip beside the buttons AND the floor between two rows
    const smallH = Math.max(8, Math.min(H, Math.min(margin - 6, gap - 4)));
    const small = smallH / H;
    return { x: Math.max(1, (margin - W * small) / 2), w: W * small, sc: small, edge: margin };
  };
  // the open page above the buttons, between the socials and the first button
  // the floor between two rows: the strip of page where a travelling character
  // fits without touching either button
  const gapGround = (row) => {
    const s = S(), i = rows.indexOf(row);
    const r = row.getBoundingClientRect();
    const next = rows[i + 1];
    const g = next ? next.getBoundingClientRect().top - s.top - 3 : r.bottom - s.top + 14;
    return g;
  };
  // the ground line that puts the character's box on a row's vertical centre
  const rowCentreGround = (row, scale) => {
    const s = S(), r = row.getBoundingClientRect();
    return r.top - s.top + r.height / 2 + (H * scale) / 2;
  };
  const roamPoint = () => {
    const s = S();
    const socials = document.querySelector(".socials");
    const first = rows[0].getBoundingClientRect();
    const bandTop = socials ? socials.getBoundingClientRect().bottom - s.top + 6 : first.top - s.top - H - 40;
    const bandBottom = first.top - s.top - H - 8;
    const zones = [
      { x0: 12, x1: Math.min(150, s.width - W - 12), g0: bandTop + H * 0.2, g1: bandTop + H * 1.4 },
      { x0: 16, x1: s.width - W - 16, g0: bandTop, g1: Math.max(bandTop, bandBottom) },
    ];
    const z = zones[Math.random() < 0.45 ? 0 : 1];
    // never roam lower than the first button's top edge: the band is the only
    // open page above the buttons, and the character is not on a button there
    const ceiling = first.top - s.top - 6;
    const g = Math.min(z.g0 + Math.random() * Math.max(0, z.g1 - z.g0), ceiling);
    return { x: z.x0 + Math.random() * Math.max(0, z.x1 - z.x0), ground: g };
  };

  // ---------- state ----------
  let pos = { x: 0, ground: 150 };
  let path = [];                 // waypoints still to walk
  let row = null;                // the button it belongs to, null while roaming
  let state = "idle";
  let t = 0, wait = 1.2, blinkT = 2 + Math.random() * 3, blinkFor = 0;
  let dist = 0, frame = 0, shown = null;
  let face = "right", raf = null, last = 0;

  const show = (img) => {
    if (!img || shown === img) return;
    if (shown) shown.classList.remove("is-on");
    img.classList.add("is-on");
    shown = img;
  };
  const setState = (s) => {
    state = s;
    t = 0;
    m.dataset.state = s;
  };
  const place = () => {
    m.style.translate = Math.round(pos.x) + "px " + Math.round(pos.ground - H * sc) + "px";
    m.style.scale = sc;
    m.dataset.face = face;
    m.dataset.at = String(idxOf(row));
  };

  // ---------- decisions ----------
  const wp = (x, ground, s) => ({ x, ground, sc: s });
  const idxOf = (r) => (r ? rows.indexOf(r) : -1);

  const goRow = (target) => {
    const ch = channel();
    const seat = seatOn(target);
    if (row === target) {
      path = [wp(seat.x, seat.ground, 1)];
    } else if (!row) {
      // roaming above the buttons: into the lane first, then down it to the row
      const cy1 = rowCentreGround(target, ch.sc);
      path = [
        wp(ch.x, pos.ground, ch.sc),               // from the open page into the strip
        wp(ch.x, cy1, ch.sc),                      // leg A: vertical, in the strip only
        wp(seat.x, cy1, ch.sc),                    // leg B: horizontal, at the centre line
        wp(seat.x, seat.ground, 1),                // grow inside the button
      ];
    } else {
      const cur = seatOn(row);
      // strict two-leg travel: vertical inside the side strip, then horizontal at
      // the target row's centre line. The character shrinks while it is still
      // fully inside the button it is leaving and grows only once it is fully
      // inside the button it is joining.
      const cy0 = rowCentreGround(row, ch.sc), cy1 = rowCentreGround(target, ch.sc);
      path = [
        wp(cur.x, cy0, ch.sc),                     // shrink on the way to its own centre line
        wp(ch.x, cy0, ch.sc),                      // out into the strip, at lane scale
        wp(ch.x, cy1, ch.sc),                      // leg A: vertical, in the strip only
        wp(seat.x, cy1, ch.sc),                    // leg B: horizontal, at the target centre line
        wp(seat.x, seat.ground, 1),                // grow once it is fully inside the button
      ];
    }
    m.dataset.from = String(idxOf(row));
    m.dataset.to = String(idxOf(target));
    row = target;
    setState("travel");
    show(F.walk[frame]);
  };
  const goRoam = () => {
    const p = roamPoint();
    path = [wp(p.x, p.ground, 1)];
    row = null;
    m.dataset.from = "-1"; m.dataset.to = "-1";
    setState("travel");
    show(F.walk[frame]);
  };
  const arrive = () => {
    if (row) { setState("sit"); show(F.sit); wait = 1.1; }
    else { setState("idle"); show(F.idle); wait = 2 + Math.random() * 4; }
  };
  const wake = () => {
    if (state === "wake" || state === "react") return;
    setState("wake");
    show(F.wake);
    wait = 0.7;
  };
  const react = () => {                 // a small hop when touched while awake
    if (state === "sleep" || state === "sit" || state === "travel") return wake();
    if (state === "wake" || state === "react") return;
    setState("react");
    show(F.idle);
    wait = 0.45;
  };

  // ---------- the frame loop ----------
  const step = (dt) => {
    t += dt;
    if (blinkFor > 0) {
      blinkFor -= dt;
      if (blinkFor <= 0 && (state === "idle" || state === "travel")) {
        show(state === "idle" ? F.idle : F.walk[frame]);
      }
    } else if (state === "idle") {
      blinkT -= dt;
      if (blinkT <= 0) { show(F.blink); blinkFor = 0.13; blinkT = 2.4 + Math.random() * 3.6; }
    }

    if (state === "idle" || state === "react" || state === "wake") {
      wait -= dt;
      if (state === "react") { pos.ground -= dt * 14; }           // hop
      if (wait <= 0) {
        if (state === "wake") { setState("idle"); show(F.idle); wait = 0.5; }
        else if (state === "react") { setState("idle"); show(F.idle); wait = 0.6; }
        else if (Math.random() < 0.5) goRow(rows[Math.floor(Math.random() * rows.length)]);
        else goRoam();
      }
      return;
    }

    if (state === "travel" && path.length) {
      const p = path[0];
      const dx = p.x - pos.x, dg = p.ground - pos.ground;
      const d = Math.hypot(dx, dg);
      if (d < 0.8) {
        pos.x = p.x; pos.ground = p.ground; sc = p.sc;
        path.shift();
        if (!path.length) arrive();
        return;
      }
      let sp = WALK_SPEED * (0.45 + 0.55 * sc);
      if (path.length === 1) sp *= Math.max(0.35, Math.min(1, d / 90));  // slows as it arrives
      const move = Math.min(d, sp * dt);
      pos.x += (dx / d) * move;
      pos.ground += (dg / d) * move;
      sc += (p.sc - sc) * Math.min(1, dt * 7);
      if (Math.abs(dx) > 0.4) face = dx < 0 ? "left" : "right";
      // hard invariant, resolved every frame against the real row boxes: while it
      // is travelling the character may only overlap the button it is leaving or
      // the one it is joining. Anything else pushes it out on the cheaper axis.
      {
        const s0 = S(), mine = idxOf(row);
        const b = { x0: pos.x, x1: pos.x + W * sc, y0: pos.ground - H * sc, y1: pos.ground };
        rows.forEach((el, i) => {
          if (i === mine) return;
          const rr = el.getBoundingClientRect();
          const rb = { x0: rr.left - s0.left, x1: rr.right - s0.left, y0: rr.top - s0.top, y1: rr.bottom - s0.top };
          const ox = Math.min(b.x1, rb.x1) - Math.max(b.x0, rb.x0);
          const oy = Math.min(b.y1, rb.y1) - Math.max(b.y0, rb.y0);
          if (ox > 0 && oy > 0) {
            if (oy <= ox) {
              pos.ground = (b.y1 - rb.y0 < rb.y1 - b.y0) ? rb.y0 - 1 : rb.y1 + H * sc + 1;
            } else {
              const left = rb.x0 - W * sc - 1;
              pos.x = left >= 1 ? left : rb.x1 + 1;
            }
            b.x0 = pos.x; b.x1 = pos.x + W * sc; b.y0 = pos.ground - H * sc; b.y1 = pos.ground;
          }
        });
      }
      // the lane is a hard boundary, not a waypoint: while the character is in
      // the strip beside the buttons it is capped to the strip's width, so its
      // box can never reach into a button it is not on
      const ch = channel();
      const laneEdge = ch.edge - 2;
      if (pos.x < laneEdge) {
        sc = Math.min(sc, ch.sc);
        pos.x = Math.min(pos.x, laneEdge - W * sc);
        if (pos.x < 1) pos.x = 1;
      }
      dist += move;
      frame = Math.floor(dist / STEP) % 6;
      show(F.walk[frame]);
      return;
    }

    if (state === "sit") {
      wait -= dt;
      if (wait <= 0) { setState("sleep"); show(F.sleep); wait = 16 + Math.random() * 14; }
      return;
    }

    if (state === "sleep") {
      wait -= dt;
      if (wait <= 0) { wake(); }
      return;
    }
  };

  const loop = (now) => {
    if (!last) last = now;
    const dt = Math.min(0.064, (now - last) / 1000);
    last = now;
    if (!reduce) step(dt);
    place();
    raf = requestAnimationFrame(loop);
  };

  // ---------- reflow: recompute the button geometry on resize ----------
  const reflow = () => {
    size();
    if (row) {
      const target = seatOn(row);
      pos = { x: target.x, ground: target.ground };
      sc = 1;
      path = [];
    } else {
      const p = roamPoint();
      pos = { x: p.x, ground: p.ground };
      sc = 1;
      path = [];
    }
    place();
  };
  let reflowT = null;
  const queueReflow = () => { if (reflowT) clearTimeout(reflowT); reflowT = setTimeout(reflow, 120); };

  // ---------- start ----------
  size();
  const p0 = roamPoint();
  pos = { x: p0.x, ground: p0.ground };
  sc = 1;
  show(F.idle);
  setState("idle");
  wait = 1.6;
  place();
  if (!reduce) raf = requestAnimationFrame(loop);

  rows.forEach((r) => {
    r.addEventListener("pointerenter", () => react(), { passive: true });
    r.addEventListener("pointerdown", () => react(), { passive: true });
    r.addEventListener("focusin", () => react());
  });
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(queueReflow);
    ro.observe(stage);
    rows.forEach((r) => ro.observe(r));
  }
  addEventListener("resize", queueReflow, { passive: true });
  addEventListener("orientationchange", queueReflow, { passive: true });
})();

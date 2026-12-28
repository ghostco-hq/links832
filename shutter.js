/* Links832 octagon shutter — one driver for every page that plays it.
   The reduce guard runs first, then a single clock: the state swap at 260ms and the
   cleanup at 900ms. The sign-in page and my-page both call this; neither has its own
   timing. The stage markup (#shut) lives in each page; this file only drives it. */
(function () {
  function stage() { return document.getElementById("shut"); }
  function hold(on) {
    var g = stage();
    if (!g) return;
    if (on) g.classList.add("is-holding"); else g.classList.remove("is-holding");
  }
  function play(then, holdIf) {
    var g = stage();
    try {
      if (!g) { if (then) then(); return; }
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) { if (then) then(); return; }
      g.classList.remove("is-running"); g.offsetWidth;
      g.removeAttribute("aria-hidden"); g.classList.add("is-running");
      setTimeout(function () { if (then) then(); }, 260);
      /* 62% of the timeline: the curtain is at full cover, so freezing there is invisible.
         A slow worker holds this frame instead of letting the shutter open onto a blank card. */
      setTimeout(function () {
        try { if (holdIf && holdIf()) g.classList.add("is-holding"); } catch (e) {}
      }, 558);
      setTimeout(function () { g.classList.remove("is-running"); g.setAttribute("aria-hidden", "true"); }, 900);
    } catch (e) { if (then) then(); }
  }
  /* a page restored from bfcache keeps its DOM, including a stage frozen mid-run */
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    var g = stage();
    if (g) { g.classList.remove("is-running"); g.setAttribute("aria-hidden", "true"); }
  });
  window.L832Shut = { play: play, stage: stage, hold: hold };
})();

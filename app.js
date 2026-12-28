// Links832 links page
// - poster paints first, the video attaches after load and fades in over it
// - sound toggle: muted autoplay, one tap turns audio on, the choice sticks on the device
// - liquid-glass interaction: pointer parallax, card tilt, moving sheen, pressed states
// - rows without a URL answer with a short note instead of doing nothing

(function () {
  "use strict";

  var root = document.documentElement;
  if (window.self !== window.top) root.classList.add("is-embedded");
  var video = document.getElementById("bgVideo");
  var soundBtn = document.getElementById("soundBtn");
  var toast = document.getElementById("toast");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SOUND_KEY = "dl_sound";
  var timer = 0;

  function say(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("is-on"); }, 3600);
  }


  // the visitor's own choice, when they have made one: true = they want sound,
  // false = they muted it themselves. null = no choice yet, so try sound on arrival.
  function soundChoice() {
    try {
      var v = localStorage.getItem(SOUND_KEY);
      if (v === "on") return true;
      if (v === "off") return false;
    } catch (e) {}
    return null;
  }

  var gestureArmed = false;
  function armGestureSound() {
    if (gestureArmed) return;
    gestureArmed = true;
    var events = ["pointerdown", "touchstart", "keydown", "scroll"];
    var fire = function () {
      events.forEach(function (n) { window.removeEventListener(n, fire, true); });
      gestureArmed = false;
      if (!video) return;
      if (soundChoice() === false) return;      // they muted it: their choice wins
      if (!video.muted) return;
      soundOn();
    };
    events.forEach(function (n) { window.addEventListener(n, fire, true); });
  }

  /* ---------- sound ---------- */

  function savedSound() {
    try { return localStorage.getItem(SOUND_KEY) === "on"; } catch (e) { return false; }
  }

  function paintSound() {
    if (!soundBtn || !video) return;
    var on = !video.muted;
    var L = langByCode(langChoice() || document.documentElement.getAttribute("lang") || "ar");
    soundBtn.setAttribute("data-state", on ? "on" : "muted");
    soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
    soundBtn.setAttribute("aria-label", on ? L.strings.soundOn : L.strings.soundOff);
  }

  function soundOn(keepPosition) {
    if (!video) return;
    if (!video.getAttribute("src")) attach();
    // if the clip is already running, start it again from the first frame so the sound
    // begins on the same frame as the picture instead of a beat behind it.
    // Coming back to the page is different: carry on from the frame it stopped on.
    if (!keepPosition && !video.paused && video.currentTime > 0.15) {
      try { video.currentTime = 0; } catch (e) {}
    }
    video.muted = false;
    var p = video.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {
        // the browser refused sound without a gesture: go back to muted, no surprise,
        // and keep the picture moving
        video.muted = true;
        paintSound();
        var q = video.play();
        if (q && typeof q.catch === "function") q.catch(function () {});
      });
    }
    try { localStorage.setItem(SOUND_KEY, "on"); } catch (e) {}
    paintSound();
  }

  function soundOff() {
    if (!video) return;
    video.muted = true;
    try { localStorage.setItem(SOUND_KEY, "off"); } catch (e) {}
    paintSound();
  }

  // leaving the page: the sound stops with the visitor, and the clip stops with it.
  // coming back: the picture resumes where it stopped and their sound choice comes back with it.
  var resumeSoundOnReturn = false;

  function leavePage() {
    if (!video) return;
    // pagehide and visibilitychange both fire when someone leaves, in either order:
    // only the first one can see the sound was on, so never let the second clear the intent
    if (!video.muted) {
      resumeSoundOnReturn = true;
      video.muted = true;
      paintSound();
    }
    if (!video.paused) {
      try { video.pause(); } catch (e) {}
    }
  }

  function returnToPage() {
    if (!video || document.hidden) return;
    if (video.getAttribute("src") && video.paused) {
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }
    if (resumeSoundOnReturn) {
      resumeSoundOnReturn = false;
      // same element, same frame: unmuting keeps the audio exactly on the picture,
      // and the picture carries on from the frame it stopped on
      soundOn(true);
    } else {
      paintSound();
    }
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) leavePage();
    else returnToPage();
  });
  window.addEventListener("pagehide", leavePage);
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) returnToPage();
  });

  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      if (!video) return;
      if (video.muted) soundOn();
      else soundOff();
    });
  }

  /* ---------- languages ---------- */

  // the page chrome only: his name, tagline and rows are his own words and are never translated
  var LANG_KEY = "dl_lang";
  var LANGS = [
    { code: "ar", name: "العربية", dir: "rtl", strings: { cta: "اصنع قالبك الخاص", lang: "اللغة", soundOn: "إطفاء الصوت", soundOff: "تشغيل الصوت" } },
    { code: "en", name: "English", dir: "ltr", strings: { cta: "Make your own page", lang: "Language", soundOn: "Mute", soundOff: "Turn sound on" } },
    { code: "tr", name: "Türkçe", dir: "ltr", strings: { cta: "Kendi sayfanı oluştur", lang: "Dil", soundOn: "Sesi kapat", soundOff: "Sesi aç" } },
    { code: "de", name: "Deutsch", dir: "ltr", strings: { cta: "Erstelle deine eigene Seite", lang: "Sprache", soundOn: "Ton aus", soundOff: "Ton an" } },
    { code: "fr", name: "Français", dir: "ltr", strings: { cta: "Crée ta propre page", lang: "Langue", soundOn: "Couper le son", soundOff: "Activer le son" } },
    { code: "es", name: "Español", dir: "ltr", strings: { cta: "Crea tu propia página", lang: "Idioma", soundOn: "Silenciar", soundOff: "Activar sonido" } },
    { code: "ru", name: "Русский", dir: "ltr", strings: { cta: "Создай свою страницу", lang: "Язык", soundOn: "Выключить звук", soundOff: "Включить звук" } },
    { code: "hi", name: "हिन्दी", dir: "ltr", strings: { cta: "अपना पेज बनाएं", lang: "भाषा", soundOn: "आवाज़ बंद करें", soundOff: "आवाज़ चालू करें" } },
    { code: "id", name: "Bahasa Indonesia", dir: "ltr", strings: { cta: "Buat halamanmu sendiri", lang: "Bahasa", soundOn: "Bisukan", soundOff: "Nyalakan suara" } },
    { code: "zh", name: "中文", dir: "ltr", strings: { cta: "创建你自己的页面", lang: "语言", soundOn: "静音", soundOff: "开启声音" } }
  ];

  function langChoice() {
    try { return localStorage.getItem(LANG_KEY) || ""; } catch (e) { return ""; }
  }

  function langByCode(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }

  function applyLang(code, remember) {
    var L = langByCode(code);
    // The page keeps its owner's direction: his name, tagline and rows are his words and are
    // never mirrored by a visitor's choice. Only the chrome this function translates follows
    // the chrome language, and it carries its own dir and lang so an English button on an
    // Arabic page does not inherit the Arabic direction (or the other way round).
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var key = el.getAttribute("data-i18n");
      if (L.strings[key]) el.textContent = L.strings[key];
      el.setAttribute("dir", L.dir || "auto");
      el.setAttribute("lang", L.code);
    });
    var cta = document.querySelector('[data-cta="1"]');
    if (cta) {
      cta.setAttribute("aria-label", L.strings.cta);
      cta.setAttribute("dir", L.dir || "auto");
      cta.setAttribute("lang", L.code);
    }
    if (soundBtn) {
      soundBtn.setAttribute("dir", L.dir || "auto");
      soundBtn.setAttribute("lang", L.code);
    }
    document.documentElement.setAttribute("lang", L.code);
    paintSound();
    if (remember !== false) { try { localStorage.setItem(LANG_KEY, L.code); } catch (e) {} }
  }

  function openLangSheet() {
    var cur = langChoice() || document.documentElement.getAttribute("lang") || "ar";
    var wrap = document.createElement("div");
    wrap.className = "langsheet";
    var box = document.createElement("div");
    box.className = "langsheet__box";
    box.innerHTML = '<p class="langsheet__title">' + langByCode(cur).strings.lang + "</p>" +
      LANGS.map(function (L) {
        return '<button type="button" class="langsheet__row" data-c="' + L.code + '" aria-pressed="' + (L.code === cur) + '"><span>' + L.name + "</span><small>" + L.code + "</small></button>";
      }).join("");
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.remove(); });
    Array.prototype.forEach.call(box.querySelectorAll(".langsheet__row"), function (b) {
      b.addEventListener("click", function () {
        applyLang(b.dataset.c);
        wrap.remove();
      });
    });
  }

  if (langChoice()) applyLang(langChoice(), false);

  /* ---------- video: poster first, then attach ---------- */

  // every play() result is recorded, so a refusal is read from the promise instead of assumed
  function note(step, ok, why) {
    (window.__vid = window.__vid || []).push({
      step: step, ok: ok, why: why || "",
      t: video ? Math.round(video.currentTime * 100) / 100 : 0
    });
  }

  function startMuted() {
    if (!video) return;
    video.muted = true;
    var q = video.play();
    if (q && typeof q.then === "function") {
      q.then(function () { note("muted-play", true); video.classList.add("is-on"); paintSound(); })
        .catch(function (e) { note("muted-play", false, (e && e.name) || ""); paintSound(); });
    } else {
      note("muted-play", true, "no-promise");
      paintSound();
    }
  }

  function startWithSound() {
    if (!video) return;
    video.muted = false;
    var p = video.play();
    if (!p || typeof p.then !== "function") { note("sound-play", true, "no-promise"); paintSound(); return; }
    p.then(function () { note("sound-play", true); video.classList.add("is-on"); paintSound(); })
      .catch(function (e) {
        // refused without a gesture: the picture keeps running muted, and the first real
        // gesture turns the sound on. That second play() is what makes the picture move.
        note("sound-play", false, (e && e.name) || "");
        startMuted();
        armGestureSound();
      });
  }

  function startVideo() {
    if (!video) return;
    if (soundChoice() === false) { startMuted(); return; }
    startWithSound();
  }

  var attach = function () {
    if (!video) return;
    var src = video.getAttribute("data-src");
    if (!src || video.getAttribute("data-loaded")) return;
    video.setAttribute("data-loaded", "1");
    // muted and playsinline are already attributes in the markup, so the browser sees a
    // muted inline player before there is any source. Then attach, start the load, and ask
    // it to play at once: waiting for canplay first leaves mobile Firefox on the poster with
    // no error, because with preload="none" it never buffers until something asks it to play.
    video.muted = true;
    try { video.preload = "auto"; } catch (e) {}
    video.src = src;
    video.load();
    video.addEventListener("playing", function () { video.classList.add("is-on"); }, { once: true });
    video.addEventListener("canplay", function () { video.classList.add("is-on"); }, { once: true });
    video.addEventListener("error", function () {
      video.classList.remove("is-on");
      video.removeAttribute("src");
      note("error", false);
    }, { once: true });
    startVideo();
  };

  // a live design change can replace or remove the video element
  window.addEventListener("l832:design", function () {
    video = document.getElementById("bgVideo");
    if (soundBtn) soundBtn.hidden = !video;
    if (video) {
      video.removeAttribute("data-loaded");
      attach();
    }
  });

  if (!video && soundBtn) soundBtn.hidden = true;
  if (video) {
    paintSound();
    var saveData = (navigator.connection && navigator.connection.saveData === true) || false;
    if (!saveData && !reduce) {
      if (document.readyState === "complete") setTimeout(attach, 120);
      else window.addEventListener("load", function () { setTimeout(attach, 120); }, { once: true });
    } else if (savedSound()) {
      // data saver or reduced motion: no video, so the sound control has nothing to do
      if (soundBtn) soundBtn.hidden = true;
    }
  }

  /* ---------- pointer parallax ---------- */

  if (!reduce) {
    var raf = 0;
    window.addEventListener(
      "pointermove",
      function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          root.style.setProperty("--px", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
          root.style.setProperty("--py", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
        });
      },
      { passive: true }
    );
  }

  /* ---------- card tilt + sheen ---------- */

  var links = Array.prototype.slice.call(document.querySelectorAll(".link"));

  links.forEach(function (card) {
    var frame = 0;

    function move(e) {
      var r = card.getBoundingClientRect();
      var x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      var y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        if (reduce) return;
        card.style.setProperty("--ry", ((0.5 - x) * 5).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((y - 0.5) * 4).toFixed(2) + "deg");
      });
    }

    function reset() {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
      card.classList.remove("is-lit");
    }

    card.addEventListener("pointermove", move, { passive: true });
    card.addEventListener("pointerdown", function () { card.classList.add("is-lit"); }, { passive: true });
    card.addEventListener("pointerleave", reset);
    card.addEventListener("pointerup", function () {
      if (window.matchMedia("(hover: none)").matches) reset();
    });
    card.addEventListener("blur", reset);
  });

  /* ---------- press: the button leans toward the point you pressed ---------- */

  function pressTilt(el, maxDeg, kind) {
    if (reduce) return;

    function point(e) {
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      var y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
      var ry = ((0.5 - x) * 2 * maxDeg).toFixed(2) + "deg";
      var rx = ((y - 0.5) * 2 * maxDeg * 0.85).toFixed(2) + "deg";
      if (kind === "social") {
        el.style.setProperty("--sx", rx);
        el.style.setProperty("--sy", ry);
        el.classList.add("is-press");
      } else {
        el.style.setProperty("--rx", rx);
        el.style.setProperty("--ry", ry);
        el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      }
    }

    function release() {
      if (kind === "social") {
        el.classList.remove("is-press");
        el.style.setProperty("--sx", "0deg");
        el.style.setProperty("--sy", "0deg");
      } else {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.style.removeProperty("--mx");
        el.style.removeProperty("--my");
      }
    }

    // passive: the press never delays or swallows the tap
    el.addEventListener("pointerdown", point, { passive: true });
    el.addEventListener("pointerup", release, { passive: true });
    el.addEventListener("pointercancel", release, { passive: true });
    el.addEventListener("pointerleave", release, { passive: true });
  }

  Array.prototype.slice.call(document.querySelectorAll(".link")).forEach(function (el) {
    pressTilt(el, 2.2, "link");
  });
  Array.prototype.slice.call(document.querySelectorAll(".social")).forEach(function (el) {
    pressTilt(el, 5, "social");
  });

  /* ---------- rows with no link yet ---------- */

  // the demo note is for the real page only: a preview build sets data-hints="off"
  if (root.getAttribute("data-hints") !== "off") {
    Array.prototype.slice.call(document.querySelectorAll("[data-placeholder]")).forEach(function (el) {
      el.addEventListener("click", function () {
        say("هذا نموذج للتصميم. اللينك الحقيقي بينحط مكانه أول ما تبعتلي اللينكات.");
      });
    });
  }
})();

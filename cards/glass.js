/* ============================================================
   Links832 — liquid glass auth, plain-JS layer (glass.js)
   Owns the copy dictionary, the language switch, the card motion,
   and the wiring to the existing accounts API. Works with no
   modules loaded; glass-react.html upgrades the same markup later.
   ============================================================ */
(function () {
  'use strict';
  var API = "https://dost-links-stats.hshshhjdjdj47.workers.dev";
  var K = "dl_sess", RKEY = "dl_remember", LKEY = "lg_lang";
  var $ = function (id) { return document.getElementById(id); };

  var T = {
    ar: {
      kicker: "تسجيل الدخول", tag: "روابطك. هويتك. مكان واحد.",
      welcome1: "أهلاً", welcome2: "رجوع", welcomeSub: "سجّل دخولك وافتح صفحتك وأرقامك.",
      email: "الإيميل", pass: "كلمة السر", remember: "تذكرني", forgot: "نسيت كلمة السر؟",
      signin: "دخول", or: "أو", google: "المتابعة بحساب جوجل",
      noAccount: "ما عندك حساب؟", create: "أنشئ حساب",
      regTitle1: "أنشئ", regTitle2: "حسابك", regSub: "اسمك وإيميلك وكلمة سر، وبعدها بتصير جوّا.",
      name: "اسمك", passNew: "كلمة السر (٨ أحرف على الأقل)", pass2: "أعد كلمة السر",
      dob: "تاريخ الميلاد", sex: "الجنس", sexPick: "اختار", male: "ذكر", female: "أنثى", datePh: "يوم/شهر/سنة",
      createBtn: "أنشئ حسابي", haveAccount: "عندك حساب؟", login: "سجّل دخول",
      eNeed: "عبّي الإيميل وكلمة السر", eSignup: "عبّي الاسم والإيميل وكلمة السر",
      eShort: "كلمة السر لازم ٨ أحرف على الأقل", eMatch: "كلمتا السر ما متطابقتين",
      eWeak: "كلمة السر لازم فيها حرف كبير وحرف صغير ورقم",
      eSimple: "كلمة السر سهلة كتير، جرّب كلمة أقوى",
      eDob: "اكتب تاريخ ميلادك", eDobBad: "التاريخ مش صحيح، اكتبه يوم/شهر/سنة", eSex: "اختار ذكر أو أنثى",
      eLogin: "ما زبط الدخول", eSignupFail: "ما زبط إنشاء الحساب",
      eConn: "ما في اتصال، جرّب كمان مرة"
    },
    en: {
      kicker: "Sign in", tag: "Your links. Your identity. One place.",
      welcome1: "Welcome", welcome2: "back", welcomeSub: "Sign in to open your page and your numbers.",
      email: "Email", pass: "Password", remember: "Remember me", forgot: "Forgot password?",
      signin: "Sign in", or: "or", google: "Continue with Google",
      noAccount: "No account yet?", create: "Create account",
      regTitle1: "Create", regTitle2: "your account", regSub: "Your name, your email, a password. That is it.",
      name: "Your name", passNew: "Password (8 characters or more)", pass2: "Repeat password",
      dob: "Date of birth", sex: "Gender", sexPick: "Choose", male: "Male", female: "Female", datePh: "YYYY-MM-DD",
      createBtn: "Create my account", haveAccount: "Already have an account?", login: "Sign in",
      eNeed: "Fill in your email and password", eSignup: "Fill in your name, email and password",
      eShort: "Password must be at least 8 characters", eMatch: "The two passwords do not match",
      eWeak: "Password needs an uppercase letter, a lowercase letter and a number",
      eSimple: "That password is too simple, try a stronger one",
      eDob: "Enter your date of birth", eDobBad: "That date is not right, use DD/MM/YYYY", eSex: "Choose male or female",
      eLogin: "Sign-in did not go through", eSignupFail: "The account was not created",
      eConn: "No connection, try again"
    }
  };

  function lang() {
    var saved = "";
    try { saved = localStorage.getItem(LKEY) || ""; } catch (e) {}
    if (saved === "ar" || saved === "en") return saved;
    return (document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
  }
  function t(key) { var d = T[lang()] || T.ar; return d[key] || T.ar[key] || key; }

  function applyLang(l) {
    document.documentElement.lang = l;
    /* the card carries its own dir, but the page-level direction has to follow the
       chosen language too: it drives the scrollbar side, anything outside the card,
       and how a screen reader announces the document. */
    document.documentElement.dir = l === "en" ? "ltr" : "rtl";
    var card = $("v7card");
    if (card) card.setAttribute("dir", l === "en" ? "ltr" : "rtl");
    var hero = document.querySelector(".lg-hero");
    if (hero) hero.setAttribute("dir", l === "en" ? "ltr" : "rtl");
    var d = T[l] || T.ar;
    Array.prototype.forEach.call(document.querySelectorAll("[data-lg-t]"), function (n) {
      var k = n.getAttribute("data-lg-t");
      if (d[k]) n.textContent = d[k];
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-lg-lang]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lg-lang") === l ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".lg-eye"), function (b) {
      b.setAttribute("aria-label", l === "en" ? "Show password" : "أظهر كلمة السر");
    });
    var nm = $("upName");
    if (nm) nm.placeholder = l === "en" ? "Your full name" : "اسمك الكامل";
    var ph = document.querySelector(".lg-date__ph");
    if (ph) ph.textContent = d.datePh || "";
    if (window.L832LangPlace) window.L832LangPlace();
  }

  /* the form-level message lives inside the card, right above the submit button,
     so the answer always appears next to the button that produced it */
  function msgEl() {
    var card = $("v7card");
    if (card && card.classList.contains("is-up") && $("msgUp")) return $("msgUp");
    return $("msg");
  }
  function say(text, ok) {
    var m = msgEl();
    if (!m) return;
    m.textContent = text || "";
    m.className = "lg-formmsg" + (ok ? " ok" : "");
  }
  function clearMsg() {
    ["msg", "msgUp"].forEach(function (id) { var m = $(id); if (m) { m.textContent = ""; m.className = "lg-formmsg"; } });
  }
  function clearBad() {
    Array.prototype.forEach.call(document.querySelectorAll(".lg-field.is-bad"), function (f) { f.classList.remove("is-bad"); });
  }
  function bad(id) {
    var el = $(id);
    if (!el || !el.closest) return;
    var f = el.closest(".lg-field");
    if (f) f.classList.add("is-bad");
  }
  function setLoading(btn, on) {
    if (!btn) return;
    btn.classList.toggle("is-loading", !!on);
    btn.disabled = !!on;
  }
  function rememberOn() {
    Array.prototype.forEach.call(document.querySelectorAll(".lg-field input, .lg-field select"), function (inp) {
      inp.addEventListener("input", function () {
        var f = inp.closest && inp.closest(".lg-field");
        if (f) f.classList.remove("is-bad");
      });
    });

    initDate();

    var box = $("inRemember");
    return !box || box.checked;
  }
  function persistRemember(on) {
    try { on ? localStorage.removeItem(RKEY) : localStorage.setItem(RKEY, "0"); } catch (e) {}
  }
  function post(path, body) {
    return fetch(API + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.json().then(function (j) { j = j || {}; j.__status = r.status; return j; },
        function () { return { __status: r.status }; });
    });
  }


  /* ---------- password rule: lower, upper, digit, and nothing lazy ---------- */
  var SEQ = ["0123456789", "abcdefghijklmnopqrstuvwxyz", "qwertyuiop", "asdfghjkl", "zxcvbnm"];
  var COMMON = ["password", "password1", "password12", "password123", "passw0rd", "12345678",
    "123456789", "1234567890", "qwerty123", "qwerty12", "qwertyui", "1q2w3e4r", "iloveyou",
    "admin123", "welcome1", "aaa111", "abcd1234", "abc12345", "aaaa1111"];
  function looksSequential(p) {
    var s = String(p).toLowerCase();
    if (/^(.)\1+$/.test(s)) return true;
    for (var i = 0; i < SEQ.length; i++) {
      for (var j = 0; j + 4 <= s.length; j++) {
        var w = s.substr(j, 4);
        var rev = w.split("").reverse().join("");
        if (SEQ[i].indexOf(w) >= 0 || SEQ[i].indexOf(rev) >= 0) return true;
      }
    }
    return COMMON.indexOf(s) >= 0;
  }
  function passwordProblem(p) {
    if (!p || p.length < 8) return t("eShort");
    if (!/[a-z]/.test(p) || !/[A-Z]/.test(p) || !/[0-9]/.test(p)) return t("eWeak");
    if (looksSequential(p)) return t("eSimple");
    return "";
  }

  /* ---------- auth actions (single source of truth) ---------- */
  function signIn(email, password) {
    var call = (typeof window.L832SignIn === "function")
      ? window.L832SignIn(email, password)
      : post("/api/auth/login", { email: email, password: password }).then(function (d) {
          if (d && d.token) { try { localStorage.setItem(K, d.token); } catch (e) {} return { ok: true }; }
          if (d && d.codeRequired) return { ok: true, codeRequired: true };
          return { ok: false, error: (d && d.error) || t("eLogin") };
        });
    return Promise.resolve(call).then(function (r) {
      if (r && r.ok && !r.codeRequired) persistRemember(rememberOn());
      return r;
    });
  }
  function signUp(data) {
    return post("/api/auth/signup", {
      email: data.email, password: data.password, name: data.name,
      dob: data.dob, sex: data.sex
    }).then(function (d) {
      if (!d || !d.token) return { ok: false, error: (d && d.error) || t("eSignupFail") };
      try { localStorage.setItem(K, d.token); } catch (e) {}
      persistRemember(rememberOn());
      return { ok: true };
    });
  }
  function goPanel() { location.href = "/links832/me/"; }


  /* ---------- date of birth: our own text field over a hidden native picker ---------- */
  function pad2(n) { n = String(n); return n.length < 2 ? "0" + n : n; }
  function isoFromText(v) {
    if (!v) return "";
    var s = String(v).trim().replace(/\s+/g, "");
    var m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s);
    if (m) return m[1] + "-" + pad2(m[2]) + "-" + pad2(m[3]);
    m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(s);
    if (m) return m[3] + "-" + pad2(m[2]) + "-" + pad2(m[1]);
    return "";
  }
  function isoValid(iso) {
    if (!iso) return false;
    var p = iso.split("-"), y = +p[0], mo = +p[1], d = +p[2];
    if (!(y >= 1900 && y <= 2100)) return false;
    var dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return false;
    return dt.getTime() <= Date.now();
  }
  function isoToText(iso) {
    var p = String(iso).split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : "";
  }
  function dobIso() {
    var nat = $("upDobNative"), txt = $("upDob");
    var iso = (nat && nat.value) || isoFromText(txt ? txt.value : "");
    return isoValid(iso) ? iso : "";
  }
  function initDate() {
    var txt = $("upDob"), nat = $("upDobNative"), pick = $("dobPick");
    if (!txt || !nat) return;
    var wrap = txt.closest ? txt.closest(".lg-field--date") : null;
    function syncEmpty() { if (wrap) wrap.classList.toggle("is-empty", !txt.value && !nat.value); }
    function accept() {
      if (!txt.value) { nat.value = ""; syncEmpty(); return; }
      var iso = isoFromText(txt.value);
      if (isoValid(iso)) { nat.value = iso; txt.value = isoToText(iso); if (wrap) wrap.classList.remove("is-bad"); }
      else { nat.value = ""; }
      syncEmpty();
    }
    txt.addEventListener("input", function () {
      var d = txt.value.replace(/[^\d]/g, "").slice(0, 8);
      if (d.length > 4) txt.value = d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4);
      else if (d.length > 2) txt.value = d.slice(0, 2) + "/" + d.slice(2);
      else txt.value = d;
      if (wrap) wrap.classList.remove("is-bad");
      syncEmpty();
    });
    txt.addEventListener("blur", accept);
    nat.addEventListener("change", function () {
      if (!nat.value) return;
      txt.value = isoToText(nat.value);
      if (wrap) wrap.classList.remove("is-bad");
      syncEmpty();
    });
    if (pick) pick.addEventListener("click", function (e) {
      e.preventDefault();
      try { if (nat.showPicker) nat.showPicker(); else nat.click(); } catch (err) { try { nat.click(); } catch (e2) {} }
    });
    syncEmpty();
  }

  /* ---------- card motion ---------- */
  function fit() {
    if (document.documentElement.getAttribute("data-lg-react") === "1") return;
    var card = $("v7card");
    if (!card) return;
    var f = card.classList.contains("is-up") ? $("v7up") : $("v7in");
    if (!f) return;
    /* the faces are absolutely placed inside the card, so the card's height has to
       come from the content of the face that is facing us. scrollHeight cannot be
       used: once the card is tall it never reports less than the card itself. */
    var h = faceHeight(f);
    if (h > 0) card.style.height = Math.round(h) + "px";
  }
  function faceHeight(f) {
    if (!f) return 0;
    var cs = getComputedStyle(f);
    var pad = (parseFloat(cs.paddingBottom) || 0);
    var top = f.getBoundingClientRect().top;
    var bottom = 0;
    Array.prototype.forEach.call(f.children, function (ch) {
      if (ch.classList.contains("lg-face__glass") || ch.classList.contains("lg-bracket")) return;
      var r = ch.getBoundingClientRect();
      if (r.height > 0 && r.bottom - top > bottom) bottom = r.bottom - top;
    });
    return bottom > 0 ? Math.ceil(bottom + pad) : f.scrollHeight;
  }

  /* the painted face changes exactly when the card is edge-on, read from the matrix
     rather than from a timer, so it cannot drift from the animation */
  function turnAngle(card) {
    var m = getComputedStyle(card).transform;
    if (!m || m === "none") return 0;
    var nums = m.slice(m.indexOf("(") + 1, m.indexOf(")")).split(",");
    var a = parseFloat(nums[0]);
    if (isNaN(a)) return 0;
    a = Math.max(-1, Math.min(1, a));
    return Math.acos(a) * 180 / Math.PI;
  }
  function watchTurn(card, up) {
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    function tick() {
      var now = (window.performance && performance.now) ? performance.now() : Date.now();
      if (turnAngle(card) >= 88 || now - t0 > 1500) {
        card.classList.toggle("is-turned", !!up);
        return;
      }
      (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(tick);
    }
    (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(tick);
  }

  function turnGlow() {
    var stage = $("lgStage");
    if (!stage) return;
    stage.classList.remove("is-turning");
    /* restart the animation even when a second turn starts mid-flight */
    void stage.offsetWidth;
    stage.classList.add("is-turning");
    setTimeout(function () { stage.classList.remove("is-turning"); }, 980);
  }
  function setFace(up) {
    var card = $("v7card");
    if (!card) return;
    var was = card.classList.contains("is-up");
    card.classList.toggle("is-up", !!up);
    clearMsg(); clearBad();
    var a = $("v7in"), b = $("v7up");
    if (a) a.setAttribute("aria-hidden", up ? "true" : "false");
    if (b) b.setAttribute("aria-hidden", up ? "false" : "true");
    if (was !== !!up) {
      turnGlow();
      watchTurn(card, !!up);
    } else {
      card.classList.toggle("is-turned", !!up);
    }
    fit();
  }


  /* ---------- language pill: drag it, tap it, snap it ---------------- */
  function initLang() {
    var pill = $("lgLang"), thumb = $("lgThumb");
    if (!pill || !thumb) return;
    var btns = Array.prototype.slice.call(pill.querySelectorAll("[data-lg-lang]"));
    if (btns.length < 2) return;

    function btnFor(l) {
      return btns.filter(function (b) { return b.getAttribute("data-lg-lang") === l; })[0] || btns[0];
    }
    function place(l, animate) {
      var b = btnFor(l);
      if (!b) return;
      if (animate === false) pill.classList.add("is-drag");
      thumb.style.width = b.offsetWidth + "px";
      thumb.style.transform = "translateX(" + b.offsetLeft + "px)";
      if (animate === false) { void pill.offsetWidth; pill.classList.remove("is-drag"); }
    }
    function choose(l) {
      try { localStorage.setItem(LKEY, l); } catch (e) {}
      applyLang(l);
      place(l);
    }

    var dragging = false, startX = 0, baseX = 0, moved = false;
    var lo = 0, hi = 0;
    function span() {
      var xs = btns.map(function (b) { return b.offsetLeft; });
      lo = Math.min.apply(null, xs);
      hi = Math.max.apply(null, xs);
    }
    pill.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true; moved = false; startX = e.clientX;
      var b = btnFor(lang());
      baseX = b ? b.offsetLeft : 0;
      span();
      pill.classList.add("is-drag");
      try { pill.setPointerCapture(e.pointerId); } catch (err) {}
    });
    pill.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      var x = Math.max(lo, Math.min(hi, baseX + dx));
      thumb.style.transform = "translateX(" + x + "px)";
    });
    function end(e) {
      if (!dragging) return;
      dragging = false;
      pill.classList.remove("is-drag");
      if (!moved) { place(lang(), true); return; }
      var r = pill.getBoundingClientRect();
      var cx = e.clientX;
      var best = btns[0], bestD = Infinity;
      btns.forEach(function (b) {
        var br = b.getBoundingClientRect();
        var d = Math.abs(br.left + br.width / 2 - cx);
        if (d < bestD) { bestD = d; best = b; }
      });
      choose(best.getAttribute("data-lg-lang"));
      /* swallow the click that follows a drag */
      pill.addEventListener("click", function swallow(ev) { ev.stopPropagation(); ev.preventDefault(); pill.removeEventListener("click", swallow, true); }, true);
      void r;
    }
    pill.addEventListener("pointerup", end);
    pill.addEventListener("pointercancel", function (e) { dragging = false; pill.classList.remove("is-drag"); place(lang(), true); });

    btns.forEach(function (b) {
      b.onclick = function () { choose(b.getAttribute("data-lg-lang")); };
    });

    place(lang(), false);
    window.addEventListener("resize", function () { place(lang(), false); });
    window.L832LangPlace = function () { place(lang(), false); };
  }


  /* ---------- Google returns with a challenge, not a session ----------
     <origin>/me/#q=<ticket>&x=<seconds>  (the app uses links832://auth?challenge=..&expiresIn=..)
     The old #s=<token> branch is left alone: the page's own script still handles it while
     the relay is off. Shape changes belong in L832Challenge.open, not here. */
  function takeChallengeFromUrl() {
    var h = location.hash || "";
    var m = /(?:^#|&)q=([^&]+)/.exec(h);
    if (!m) return false;
    var x = /(?:^#|&)x=([^&]+)/.exec(h);
    var ticket = "";
    try { ticket = decodeURIComponent(m[1]); } catch (e) { ticket = m[1]; }
    var secs = 180;
    if (x) { secs = parseInt(decodeURIComponent(x[1]), 10) || 180; }
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    var open = function () {
      if (window.L832Challenge && window.L832Challenge.open) {
        window.L832Challenge.open(ticket, secs, {
          goLabel: "تأكيد الدخول",
          onDone: function () { location.href = "/links832/me/"; }
        });
      }
    };
    if (window.L832Challenge) open();
    else setTimeout(open, 120);
    return true;
  }

  /* ---------- wiring ---------- */
  function boot() {
    document.body.classList.add("lg-auth");
    takeChallengeFromUrl();
    if (document.querySelector(".lg-hero")) document.body.classList.add("has-hero");
    Array.prototype.forEach.call(document.querySelectorAll(".v7-bg"), function (n) { n.remove(); });

    applyLang(lang());

    initLang();
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (b) {
      b.onclick = function () { setFace(b.getAttribute("data-tab") === "up"); };
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-eye]"), function (b) {
      b.onclick = function () {
        var inp = $(b.getAttribute("data-eye"));
        if (!inp) return;
        var show = inp.type === "password";
        inp.type = show ? "text" : "password";
        b.classList.toggle("is-on", show);
        b.setAttribute("aria-pressed", show ? "true" : "false");
      };
    });

    var login = $("doLogin");
    if (login) login.onclick = function () {
      var email = (($("inEmail") || {}).value || "").trim();
      var pass = ($("inPass") || {}).value || "";
      clearBad();
      if (!email) { say(t("eNeed")); bad("inEmail"); return; }
      if (!pass) { say(t("eNeed")); bad("inPass"); return; }
      setLoading(login, true); say("");
      signIn(email, pass).then(function (r) {
        setLoading(login, false);
        if (r && r.ok) { if (r.codeRequired) return; goPanel(); return; }
        say((r && r.error) || t("eLogin"));
        bad("inPass");
      }).catch(function () { setLoading(login, false); say(t("eConn")); });
    };

    var up = $("doSignup");
    if (up) up.onclick = function () {
      var name = (($("upName") || {}).value || "").trim();
      var email = (($("upEmail") || {}).value || "").trim();
      var p1 = ($("upPass") || {}).value || "", p2 = ($("upPass2") || {}).value || "";
      var dob = dobIso(), sex = ($("upSex") || {}).value || "";
      var dobText = (($("upDob") || {}).value || "").trim();
      clearBad();
      if (!name) { say(t("eSignup")); bad("upName"); return; }
      if (!email) { say(t("eSignup")); bad("upEmail"); return; }
      if (!p1) { say(t("eSignup")); bad("upPass"); return; }
      var pwErr = passwordProblem(p1);
      if (pwErr) { say(pwErr); bad("upPass"); return; }
      if (p1 !== p2) { say(t("eMatch")); bad("upPass2"); if ($("upPass2")) $("upPass2").focus(); return; }
      if (!dob) { say(dobText ? t("eDobBad") : t("eDob")); bad("upDob"); return; }
      if (!sex) { say(t("eSex")); bad("upSex"); return; }
      setLoading(up, true); say("");
      signUp({ name: name, email: email, password: p1, dob: dob, sex: sex }).then(function (r) {
        setLoading(up, false);
        if (r && r.ok) { location.href = "/links832/me/?new=1"; return; }
        say((r && r.error) || t("eSignupFail"));
      }).catch(function () { setLoading(up, false); say(t("eConn")); });
    };

    var g = $("googleBtn");
    if (g) g.onclick = function () { location.href = API + "/auth/google"; };
    Array.prototype.forEach.call(document.querySelectorAll("[data-google]"), function (b) {
      b.onclick = function () { var x = $("googleBtn"); if (x) x.click(); };
    });

    Array.prototype.forEach.call(document.querySelectorAll(".lg-field input, .lg-field select"), function (inp) {
      inp.addEventListener("input", function () {
        var f = inp.closest && inp.closest(".lg-field");
        if (f) f.classList.remove("is-bad");
      });
    });

    initDate();

    var box = $("inRemember");
    if (box) box.onchange = function () { persistRemember(box.checked); };

    setFace(location.hash === "#up");
    var c0 = $("v7card");
    if (c0) c0.classList.toggle("is-turned", location.hash === "#up");
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    setTimeout(fit, 120); setTimeout(fit, 400);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }

  /* a session without "remember me" ends when the tab does */
  (function sessionGuard() {
    var skip = false;
    try { skip = localStorage.getItem(RKEY) !== "0"; } catch (e) { skip = true; }
    if (skip) return;
    try {
      if (sessionStorage.getItem("dl_tab") !== "1") localStorage.removeItem(K);
      sessionStorage.setItem("dl_tab", "1");
    } catch (e) {}
  })();

  window.L832Auth = {
    api: API, signIn: signIn, signUp: signUp, say: say, setLoading: setLoading,
    lang: lang, t: t, applyLang: applyLang, goPanel: goPanel,
    setFace: setFace, fit: fit, rememberOn: rememberOn,
    setRemember: persistRemember, passwordProblem: passwordProblem,
    isoFromText: isoFromText, isoValid: isoValid, isoToText: isoToText,
    forgot: function () { if (typeof window.L832Forgot === "function") window.L832Forgot(""); },
    google: function () { location.href = API + "/auth/google"; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

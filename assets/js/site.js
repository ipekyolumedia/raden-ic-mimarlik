/* RADEN İç Mimarlık — etkileşimler (bağımlılıksız) */
(function () {
  "use strict";
  var WA = "905386361153";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* yıl */
  var yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();

  /* header: kaydırınca katı zemin */
  var hdr = $("#hdr");
  var onHdr = function () { if (hdr) hdr.classList.toggle("is-solid", window.scrollY > 40 || document.body.classList.contains("solid-hdr")); };

  /* mobil menü */
  var menuBtn = $("#menuBtn"), nav = $("#nav");
  if (menuBtn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      if (hdr) hdr.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      document.body.style.overflow = open ? "hidden" : "";
    };
    menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
  }

  /* görünür olunca açılma */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  window.RADEN_observe = function (el) { if (io && !reduce) io.observe(el); else el.classList.add("in"); };
  $$(".rv-up, .works .work").forEach(window.RADEN_observe);

  /* manifesto: kelime kelime aydınlanma */
  var words = $("[data-words]");
  var wordEls = [];
  if (words) {
    var txt = words.textContent.trim().split(/\s+/);
    words.innerHTML = txt.map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
    wordEls = $$(".w", words);
  }

  /* hizmet satırları: imleçle görsel önizleme */
  var peek = $("#peek");
  if (peek && finePointer && !reduce) {
    var pimg = $("img", peek), px = 0, py = 0, tx = 0, ty = 0, raf = null;
    var loop = function () { px += (tx - px) * 0.18; py += (ty - py) * 0.18; peek.style.left = px + "px"; peek.style.top = py + "px"; raf = requestAnimationFrame(loop); };
    $$(".area[data-peek]").forEach(function (a) {
      a.addEventListener("mouseenter", function (e) { pimg.src = a.getAttribute("data-peek"); tx = px = e.clientX + 150; ty = py = e.clientY; peek.classList.add("on"); if (!raf) loop(); });
      a.addEventListener("mousemove", function (e) { tx = e.clientX + 150; ty = e.clientY; });
      a.addEventListener("mouseleave", function () { peek.classList.remove("on"); cancelAnimationFrame(raf); raf = null; });
    });
  }

  /* süreç: kaydırmayla çizim → uygulama */
  var proc = $("#proc"), stage = $("#stage"), label = $("#stageLabel"), steps = $$(".step");
  if (stage) {
    $$(".ln", stage).forEach(function (p) { try { p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1); } catch (e) {} });
  }
  var labels = ["01 · Keşif", "02 · Çizim", "03 · Uygulama"];

  /* hero parallax + scroll işleri */
  var heroImg = $(".hero__media img");
  var ticking = false;
  var onScroll = function () {
    ticking = false;
    onHdr();
    var vh = window.innerHeight;
    if (heroImg && !reduce) { var y = window.scrollY; if (y < vh * 1.2) heroImg.style.setProperty("--py", (y * 0.22) + "px"); }
    if (wordEls.length && !reduce) {
      var r = words.getBoundingClientRect();
      var p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
      var n = Math.round(p * wordEls.length);
      wordEls.forEach(function (w, i) { w.classList.toggle("on", i < n); });
    }
    if (proc && stage) {
      var pr = proc.getBoundingClientRect();
      var prog = clamp((vh * 0.6 - pr.top) / (pr.height - vh * 0.2), 0, 1);
      var draw = reduce ? 1 : clamp((prog - 0.12) / 0.36, 0, 1);
      var build = clamp((prog - 0.6) / 0.28, 0, 1);
      stage.style.setProperty("--draw", draw.toFixed(3));
      stage.style.setProperty("--build", build.toFixed(3));
      var idx = prog < 0.34 ? 0 : prog < 0.64 ? 1 : 2;
      if (label && label.textContent !== labels[idx]) label.textContent = labels[idx];
      steps.forEach(function (s, i) { s.classList.toggle("on", i === idx); });
    }
  };
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* yorum kartları: oklar + sürükleme */
  var track = $("#rvTrack");
  if (track) {
    var step = function () { var c = $(".rv", track); return c ? c.getBoundingClientRect().width + 20 : 300; };
    $("#rvPrev").addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }); });
    $("#rvNext").addEventListener("click", function () { track.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: step(), behavior: "smooth" }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -step(), behavior: "smooth" }); }
    });
    if (finePointer) {
      var down = false, sx = 0, sl = 0;
      track.addEventListener("mousedown", function (e) { down = true; sx = e.pageX; sl = track.scrollLeft; track.classList.add("drag"); });
      window.addEventListener("mouseup", function () { if (down) { down = false; track.classList.remove("drag"); } });
      track.addEventListener("mousemove", function (e) { if (!down) return; e.preventDefault(); track.scrollLeft = sl - (e.pageX - sx); });
    }
  }

  /* çalışma saatleri: bugünü vurgula */
  var today = new Date().getDay();
  $$(".hours tr").forEach(function (tr) { if (+tr.getAttribute("data-d") === today) tr.classList.add("today"); });

  /* harita: tıklayınca yükle */
  var mapBtn = $("#mapBtn");
  if (mapBtn) mapBtn.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = "https://www.google.com/maps?q=RADEN+%C4%B0%C3%A7+Mimarl%C4%B1k+%26+Interior+Design&ll=39.8248339,32.7568086&z=16&output=embed";
    f.title = "RADEN İç Mimarlık konumu — Google Haritalar";
    f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
    $("#map").innerHTML = ""; $("#map").appendChild(f);
  });

  /* WhatsApp formu — veri saklanmaz */
  var form = $("#waForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ad = form.ad.value.trim(), err = $("#adErr");
    if (ad.length < 2) { err.textContent = "Lütfen adınızı yazın."; form.ad.focus(); return; }
    err.textContent = "";
    var talep = (form.querySelector('input[name="talep"]:checked') || {}).value || "Keşif talebi";
    var lines = ["Merhaba RADEN İç Mimarlık,", talep + " için yazıyorum.", "", "Ad: " + ad, "Alan: " + form.alan.value];
    if (form.semt.value.trim()) lines.push("Semt/ilçe: " + form.semt.value.trim());
    if (form.not.value.trim()) lines.push("Not: " + form.not.value.trim());
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- Lightbox (ortak) ---------- */
  var lb = null, lbItems = [], lbIdx = 0, lastFocus = null;
  function buildLb() {
    lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Görsel görüntüleyici");
    lb.innerHTML = '<div class="lb__bar"><span class="lb__n" aria-live="polite"></span><button class="lb__close" type="button" aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div class="lb__stage"><button class="lb__arrow prev" type="button" aria-label="Önceki görsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><img alt=""><button class="lb__arrow next" type="button" aria-label="Sonraki görsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>' +
      '<div class="lb__cap"><span class="lb__t"></span><a class="lb__src" target="_blank" rel="noopener"></a></div>';
    document.body.appendChild(lb);
    $(".lb__close", lb).addEventListener("click", closeLb);
    $(".prev", lb).addEventListener("click", function () { go(-1); });
    $(".next", lb).addEventListener("click", function () { go(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__stage")) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") { var f = $$("button, a", lb); var i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    var tx0 = null;
    $(".lb__stage", lb).addEventListener("touchstart", function (e) { tx0 = e.touches[0].clientX; }, { passive: true });
    $(".lb__stage", lb).addEventListener("touchend", function (e) { if (tx0 === null) return; var dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1); tx0 = null; });
  }
  function show() {
    var it = lbItems[lbIdx], img = $(".lb__stage img", lb);
    img.classList.add("swap");
    var n = new Image();
    n.onload = function () { img.src = it.gorsel; img.alt = it.baslik; img.classList.remove("swap"); };
    n.src = it.gorsel;
    $(".lb__n", lb).textContent = (lbIdx + 1) + " / " + lbItems.length;
    $(".lb__t", lb).textContent = it.baslik;
    var s = $(".lb__src", lb); s.textContent = "Kaynak: " + it.kaynak + " ↗"; s.href = it.kaynakUrl;
  }
  function go(d) { lbIdx = (lbIdx + d + lbItems.length) % lbItems.length; show(); }
  function closeLb() { lb.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  window.RADEN_openLb = function (items, idx) {
    if (!lb) buildLb();
    lastFocus = document.activeElement; lbItems = items; lbIdx = idx;
    show(); lb.classList.add("open"); document.body.style.overflow = "hidden";
    $(".lb__close", lb).focus();
  };
})();

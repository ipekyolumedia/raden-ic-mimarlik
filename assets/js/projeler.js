/* RADEN — projeler sayfası: filtre + ızgara + lightbox (veri: projeler-data.js) */
(function () {
  "use strict";
  var P = window.RADEN_PROJELER || [], C = window.RADEN_CIZIM_RENDER || [];
  var KAT = window.RADEN_KATEGORILER || {}, TUR = window.RADEN_TURLER || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  function card(it, i, label) {
    return '<a class="work" href="' + esc(it.gorsel) + '" data-i="' + i + '" style="--r:' + esc(it.oran || "3/4") + '">' +
      '<figure><img src="' + esc(it.kucuk) + '" alt="' + esc(it.baslik) + '" loading="lazy" decoding="async"></figure>' +
      '<div class="cap"><span>' + esc(it.baslik) + '</span><span>' + esc(label) + "</span></div></a>";
  }

  function setup(opts) {
    var grid = document.getElementById(opts.grid), bar = document.getElementById(opts.bar);
    var items = opts.items, key = opts.key, names = opts.names;
    grid.innerHTML = items.map(function (it, i) { return card(it, i, names[it[key]] || it[key]); }).join("");
    var cards = Array.prototype.slice.call(grid.children);
    cards.forEach(window.RADEN_observe);

    var counts = {};
    items.forEach(function (it) { counts[it[key]] = (counts[it[key]] || 0) + 1; });
    var keys = Object.keys(names).filter(function (k) { return counts[k]; }); // boş kategori gösterilmez
    var btns = [["all", opts.allLabel, items.length]].concat(keys.map(function (k) { return [k, names[k], counts[k]]; }));
    bar.innerHTML = btns.map(function (b) { return '<button type="button" data-f="' + b[0] + '" aria-pressed="false">' + esc(b[1]) + "<sup>" + b[2] + "</sup></button>"; }).join("");

    var current = "all";
    function visible() { return items.filter(function (it) { return current === "all" || it[key] === current; }); }
    function apply(f, push) {
      if (f !== "all" && !counts[f]) f = "all";
      current = f;
      Array.prototype.forEach.call(bar.children, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === f ? "true" : "false"); });
      cards.forEach(function (c, i) { c.classList.toggle("hide", !(f === "all" || items[i][key] === f)); });
      if (push && opts.hash) history.replaceState(null, "", f === "all" ? location.pathname : "#" + f);
    }
    bar.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) apply(b.getAttribute("data-f"), true); });
    grid.addEventListener("click", function (e) {
      var a = e.target.closest("a.work"); if (!a) return;
      e.preventDefault();
      var it = items[+a.getAttribute("data-i")], vis = visible();
      window.RADEN_openLb(vis, Math.max(0, vis.indexOf(it)));
    });
    return { apply: apply, counts: counts };
  }

  document.getElementById("pCount").textContent = "(" + P.length + ")";
  document.getElementById("crCount").textContent = "(" + C.length + ")";

  var proj = setup({ grid: "gallery", bar: "pFilters", items: P, key: "kategori", names: KAT, allLabel: "Tümü", hash: true });
  var cr = setup({ grid: "crGrid", bar: "crFilters", items: C, key: "tur", names: TUR, allLabel: "Tümü", hash: false });

  function fromHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (h && TUR[h] && cr.counts[h]) { cr.apply(h); proj.apply("all"); var s = document.getElementById("cizim-render"); if (s) s.scrollIntoView(); }
    else proj.apply(h || "all");
  }
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();

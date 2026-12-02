/* Porthole opening for port-chicago.online (rebuilt 2 Dec 2026).
   After the 2003 splash page Doug Prouty made for Peter Vogel's site (portchicago.org):
   the same porthole, cut into the same 14 frame pieces plus the window.
   The pieces fly in and lock together, the window opens on the blast, and pointing at it
   shows "Click Here to Enter", as on the original. Shown once per browser session;
   add ?porthole to the address to see it again. */
(function () {
  var DATA = {"pieces": [{"l": 0.0, "t": 0.0, "w": 18.225, "h": 13.043, "bx": 0.0, "by": 0.0, "bw": 548.684, "bh": 766.667, "dx": -41.3, "dy": -43.6, "r": 16, "dl": 0.15}, {"l": 18.225, "t": 0.0, "w": 64.029, "h": 13.043, "bx": 50.667, "by": 0.0, "bw": 156.18, "bh": 766.667, "dx": 0.3, "dy": -60.0, "r": 32, "dl": 0.21}, {"l": 82.254, "t": 0.0, "w": 17.746, "h": 13.043, "bx": 100.0, "by": 0.0, "bw": 563.514, "bh": 766.667, "dx": 41.4, "dy": -43.4, "r": -14, "dl": 0.27}, {"l": 0.0, "t": 13.043, "w": 18.225, "h": 13.527, "bx": 0.0, "by": 15.084, "bw": 548.684, "bh": 739.286, "dx": -48.4, "dy": -35.5, "r": -23, "dl": 0.33}, {"l": 82.254, "t": 13.043, "w": 17.746, "h": 13.527, "bx": 100.0, "by": 15.084, "bw": 563.514, "bh": 739.286, "dx": 48.5, "dy": -35.3, "r": -28, "dl": 0.39}, {"l": 0.0, "t": 26.57, "w": 18.225, "h": 16.425, "bx": 0.0, "by": 31.792, "bw": 548.684, "bh": 608.824, "dx": -56.3, "dy": -20.8, "r": -13, "dl": 0.45}, {"l": 82.254, "t": 26.57, "w": 17.746, "h": 16.425, "bx": 100.0, "by": 31.792, "bw": 563.514, "bh": 608.824, "dx": 56.3, "dy": -20.7, "r": -25, "dl": 0.51}, {"l": 0.0, "t": 42.995, "w": 18.225, "h": 18.599, "bx": 0.0, "by": 52.819, "bw": 548.684, "bh": 537.662, "dx": -59.9, "dy": 3.3, "r": 14, "dl": 0.57}, {"l": 82.254, "t": 42.995, "w": 17.746, "h": 18.599, "bx": 100.0, "by": 52.819, "bw": 563.514, "bh": 537.662, "dx": 59.9, "dy": 3.3, "r": -14, "dl": 0.63}, {"l": 0.0, "t": 61.594, "w": 18.225, "h": 20.29, "bx": 0.0, "by": 77.273, "bw": 548.684, "bh": 492.857, "dx": -53.1, "dy": 28.0, "r": 13, "dl": 0.69}, {"l": 82.254, "t": 61.594, "w": 17.746, "h": 20.29, "bx": 100.0, "by": 77.273, "bw": 563.514, "bh": 492.857, "dx": 53.1, "dy": 27.9, "r": -19, "dl": 0.75}, {"l": 0.0, "t": 81.884, "w": 18.225, "h": 18.116, "bx": 0.0, "by": 100.0, "bw": 548.684, "bh": 552.0, "dx": -42.6, "dy": 42.3, "r": -30, "dl": 0.81}, {"l": 18.225, "t": 81.884, "w": 64.029, "h": 18.116, "bx": 50.667, "by": 100.0, "bw": 156.18, "bh": 552.0, "dx": 0.4, "dy": 60.0, "r": 13, "dl": 0.87}, {"l": 82.254, "t": 81.884, "w": 17.746, "h": 18.116, "bx": 100.0, "by": 100.0, "bw": 563.514, "bh": 552.0, "dx": 42.7, "dy": 42.2, "r": -13, "dl": 0.93}], "win": {"l": 18.225, "t": 13.043, "w": 64.029, "h": 68.841, "bx": 50.667, "by": 41.86, "bw": 156.18, "bh": 145.263}};
  var qs = location.search.indexOf("porthole") !== -1;
  var seen = false;
  try { seen = sessionStorage.getItem("ph-seen") === "1"; } catch (e) {}
  if (seen && !qs) return;

  var base = (document.currentScript && document.currentScript.src) ?
    document.currentScript.src.replace(/[^\/]*$/, "") : "porthole/";
  var IMG = base + "porthole.jpg", ENTER = base + "porthole-enter.jpg";

  var o = document.createElement("div");
  o.className = "ph-intro";
  o.setAttribute("role", "dialog");
  o.setAttribute("aria-modal", "true");
  o.setAttribute("aria-label", "The Last Wave from Port Chicago: opening");

  var html = '<p class="ph-title">The Last Wave from Port Chicago</p><div class="ph-stage">';
  DATA.pieces.forEach(function (p) {
    html += '<span class="ph-piece" style="left:' + p.l + '%;top:' + p.t + '%;width:' + p.w + '%;height:' + p.h +
      '%;background-size:' + p.bw + '% ' + p.bh + '%;background-position:' + p.bx + '% ' + p.by +
      '%;--dx:' + p.dx + 'vmin;--dy:' + p.dy + 'vmin;--r:' + p.r + 'deg;--dl:' + p.dl + 's"></span>';
  });
  var w = DATA.win;
  html += '<button type="button" class="ph-win" aria-label="Enter the site" style="left:' + w.l + '%;top:' + w.t +
    '%;width:' + w.w + '%;height:' + w.h + '%;background-size:' + w.bw + '% ' + w.bh + '%;background-position:' +
    w.bx + '% ' + w.by + '%"><span class="ph-disc"></span><span class="ph-glass" style="background-size:' + w.bw + '% ' + w.bh +
    '%;background-position:' + w.bx + '% ' + w.by + '%"></span><span class="ph-enter" style="background-size:' + w.bw + '% ' + w.bh +
    '%;background-position:' + w.bx + '% ' + w.by + '%"></span></button>';
  html += '</div><p class="ph-by">by Peter Vogel</p><button type="button" class="ph-skip">Skip</button>';
  o.innerHTML = html;
  o.style.setProperty("--ph-img", 'url("' + IMG + '")');
  o.style.setProperty("--ph-enter", 'url("' + ENTER + '")');

  var root = document.documentElement;
  root.classList.add("ph-lock");

  function close() {
    if (o.classList.contains("ph-out")) return;
    try { sessionStorage.setItem("ph-seen", "1"); } catch (e) {}
    o.classList.add("ph-out");
    root.classList.remove("ph-lock");
    setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 700);
  }
  o.addEventListener("click", function (e) {
    if (e.target.closest(".ph-win") || e.target.closest(".ph-skip")) close();
  });
  document.addEventListener("keydown", function k(e) {
    if (e.key === "Escape" || e.key === "Enter") { close(); document.removeEventListener("keydown", k); }
  });

  function mount() { document.body.insertBefore(o, document.body.firstChild); o.querySelector(".ph-win").focus({preventScroll: true}); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();

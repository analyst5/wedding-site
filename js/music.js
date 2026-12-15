/* Musique d'ambiance — autoplay dès le premier geste */
(function () {
  var a = document.getElementById("bg-music");
  if (!a) return;
  a.volume = 0.5;
  var ok = false;

  function go() {
    if (ok) return;
    ok = true;
    a.play().catch(function () { ok = false; });
  }

  go();

  var evts = ["click", "touchstart", "scroll", "keydown", "mousemove", "pointerdown"];
  evts.forEach(function (e) {
    document.addEventListener(e, function h() {
      go();
      document.removeEventListener(e, h, true);
    }, { capture: true, once: true });
  });
})();

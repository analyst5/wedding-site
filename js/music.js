/* Musique d'ambiance — compatible mobile (iOS/Android) */
(function () {
  var a = document.getElementById("bg-music");
  if (!a) return;
  a.volume = 0.5;
  a.setAttribute("playsinline", "");

  var started = false;

  function tryPlay() {
    if (started) return;
    var p = a.play();
    if (p && p.then) {
      p.then(function () { started = true; }).catch(function () {});
    }
  }

  // Sur mobile, le play() DOIT être dans le handler direct du premier touch/click
  function onInteraction(e) {
    tryPlay();
    if (started) {
      document.removeEventListener("touchstart", onInteraction, true);
      document.removeEventListener("touchend", onInteraction, true);
      document.removeEventListener("click", onInteraction, true);
      document.removeEventListener("pointerdown", onInteraction, true);
      document.removeEventListener("scroll", onInteraction, true);
    }
  }

  document.addEventListener("touchstart", onInteraction, true);
  document.addEventListener("touchend", onInteraction, true);
  document.addEventListener("click", onInteraction, true);
  document.addEventListener("pointerdown", onInteraction, true);
  document.addEventListener("scroll", onInteraction, true);

  // Tentative immédiate (desktop)
  tryPlay();
})();

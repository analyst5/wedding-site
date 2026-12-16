/* Musique d'ambiance — compatible mobile, pause quand l'onglet est masqué */
(function () {
  var a = document.getElementById("bg-music");
  if (!a) return;
  a.volume = 0.5;
  a.setAttribute("playsinline", "");

  var started = false;
  var userPaused = false;

  function tryPlay() {
    if (started) return;
    var p = a.play();
    if (p && p.then) {
      p.then(function () { started = true; }).catch(function () {});
    }
  }

  function onInteraction() {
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

  document.addEventListener("visibilitychange", function () {
    if (!started) return;
    if (document.hidden) {
      if (!a.paused) { a.pause(); userPaused = false; }
    } else {
      if (!userPaused) a.play();
    }
  });

  tryPlay();
})();

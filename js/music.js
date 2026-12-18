/* Musique d'ambiance — bouton play/pause + pause quand l'onglet est masqué */
(function () {
  var a = document.getElementById("bg-music");
  var btn = document.getElementById("music-btn");
  if (!a || !btn) return;
  a.volume = 0.5;
  a.setAttribute("playsinline", "");

  var playing = false;

  function updateBtn() {
    btn.textContent = playing ? "♫" : "♪";
    btn.classList.toggle("playing", playing);
    btn.setAttribute("aria-label", playing ? "Couper la musique" : "Lancer la musique");
  }

  function play() {
    var p = a.play();
    if (p && p.then) {
      p.then(function () { playing = true; updateBtn(); }).catch(function () {});
    }
  }

  function pause() {
    a.pause();
    playing = false;
    updateBtn();
  }

  btn.addEventListener("click", function () {
    if (playing) { pause(); } else { play(); }
  });

  document.addEventListener("visibilitychange", function () {
    if (!playing) return;
    if (document.hidden) {
      a.pause();
      a.currentTime = 0;
    } else {
      a.play();
    }
  });

  updateBtn();
})();

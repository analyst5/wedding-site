(() => {
  const W = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);

  let lang = params.get("lang") || localStorage.getItem("wedding-lang") || W.lang;
  const THEMES = ["classique", "nature"];
  let theme = params.get("theme") || localStorage.getItem("wedding-theme") || W.theme;
  if (!THEMES.includes(theme)) theme = THEMES.includes(W.theme) ? W.theme : THEMES[0];
  const date = new Date(W.date);
  const t = (k) => (W.i18n[lang] && W.i18n[lang][k]) || W.i18n.fr[k] || k;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Rendu des textes et données ---------------- */
  function render() {
    document.documentElement.lang = lang;
    const locale = lang === "fr" ? "fr-FR" : "en-GB";
    const binds = {
      initials: W.couple.initials,
      first: W.couple.first,
      second: W.couple.second,
      since: W.since,
      venueName: W.venue.name,
      venueAddress: W.venue.address,
      dateLong: cap(date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" })) +
        " · " + date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }),
      dateShort: date.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " · "),
      deadline: new Date(W.rsvpDeadline).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" }),
    };
    $$("[data-bind]").forEach((el) => (el.textContent = binds[el.dataset.bind] ?? ""));
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    const sinceEl = $(".story__since");
    if (sinceEl) sinceEl.hidden = !W.since;
    document.title = `${W.couple.first} & ${W.couple.second}`;

    $("#timeline").innerHTML = W.program.map((p) => {
      const [title, desc] = p[lang] || p.fr;
      return `<li class="reveal"><time>${esc(p.time)}</time><div><h3>${esc(title)}</h3><p>${esc(desc)}</p></div></li>`;
    }).join("");

    $("#gifts").innerHTML = W.gifts.map((g) => {
      const [title, desc] = g[lang] || g.fr;
      return `<div class="card reveal"><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>`;
    }).join("");

    $$(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    observeReveal();
  }

  function renderStatic() {
    $("#maps-link").href = W.venue.mapsUrl;
    $("#live-stream").href = W.live.stream;
    $("#live-replay").href = W.live.replay;
    $("#swatches").innerHTML = W.dressCode.map((c) => `<span style="background:${esc(c)}" title="${esc(c)}"></span>`).join("");
    if (W.heroImage) $(".hero").style.setProperty("--hero-img", `url("${W.heroImage}")`);

    const photos = W.gallery.length ? W.gallery : Array.from({ length: 6 }, () => "");
    $("#gallery").innerHTML = photos.map((src, i) =>
      `<button class="gallery__item ${src ? "" : "ph"} reveal" data-i="${i}" style="${src ? `background-image:url('${esc(src)}')` : ""}" aria-label="Photo ${i + 1}">${src ? "" : `<span>${i + 1}</span>`}</button>`
    ).join("");
    setupLightbox(photos);
  }

  /* ---------------- Thèmes (propositions) ---------------- */
  function applyTheme(name) {
    theme = name;
    document.documentElement.dataset.theme = name;
    localStorage.setItem("wedding-theme", name);
    $$("#switcher button").forEach((b) => b.classList.toggle("active", b.dataset.theme === name));
  }
  if (W.showThemeSwitcher) {
    $("#switcher").hidden = false;
    $$("#switcher button").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.theme)));
  }

  /* ---------------- Langue ---------------- */
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("wedding-lang", lang);
    render();
  }));

  /* ---------------- Compte à rebours ---------------- */
  function tick() {
    const diff = date - new Date();
    if (diff <= 0) {
      $("#countdown").hidden = true;
      $("#cd-done").hidden = false;
      return;
    }
    const s = Math.floor(diff / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    $("#cd-d").textContent = pad(Math.floor(s / 86400));
    $("#cd-h").textContent = pad(Math.floor((s % 86400) / 3600));
    $("#cd-m").textContent = pad(Math.floor((s % 3600) / 60));
    $("#cd-s").textContent = pad(s % 60);
  }

  /* ---------------- Menu mobile + nav au scroll ---------------- */
  const burger = $(".nav__burger");
  burger.addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  $$(".nav__links a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("open")));
  addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 40), { passive: true });

  /* ---------------- Apparition au scroll ---------------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }), { threshold: 0.12 })
    : null;
  function observeReveal() {
    $$(".reveal:not(.visible)").forEach((el) => (io ? io.observe(el) : el.classList.add("visible")));
  }

  /* ---------------- Visionneuse ---------------- */
  function setupLightbox(photos) {
    const lb = $("#lightbox"), img = $("#lightbox-img");
    let cur = 0;
    const show = (i) => {
      cur = (i + photos.length) % photos.length;
      const src = photos[cur];
      img.className = "lightbox__img" + (src ? "" : " ph");
      img.style.backgroundImage = src ? `url('${src}')` : "";
      img.innerHTML = src ? "" : `<span>${cur + 1}</span>`;
      lb.hidden = false;
    };
    $$(".gallery__item").forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
    $(".lightbox__close").onclick = () => (lb.hidden = true);
    $(".lightbox__prev").onclick = () => show(cur - 1);
    $(".lightbox__next").onclick = () => show(cur + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.hidden = true; });
    addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") lb.hidden = true;
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  /* ---------------- RSVP ---------------- */
  const form = $("#rsvp-form"), status = $("#rsvp-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form._gotcha.value) return; // anti-spam
    const data = Object.fromEntries(new FormData(form));
    delete data._gotcha;
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.textContent = t("rsvp.sending");
    status.className = "form__status";
    try {
      if (!W.formEndpoint) {
        console.info("[RSVP démo]", data);
        status.textContent = t("rsvp.demo");
        status.classList.add("ok");
      } else {
        await fetch(W.formEndpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify(data),
        });
        form.reset();
        showRsvpPopup(t("rsvp.ok"), t("rsvp.ok.nb"));
      }
    } catch {
      status.textContent = t("rsvp.err");
      status.classList.add("err");
    } finally {
      btn.disabled = false; btn.textContent = t("rsvp.send");
    }
  });

  /* ---------------- Popup RSVP ---------------- */
  var rsvpPopup = $("#rsvp-popup");
  function showRsvpPopup(text, nb) {
    $("#popup-text").textContent = text;
    $("#popup-nb").textContent = nb;
    rsvpPopup.hidden = false;
  }
  function closePopup() { rsvpPopup.hidden = true; }
  $("#popup-close").addEventListener("click", closePopup);
  $("#popup-ok").addEventListener("click", closePopup);
  rsvpPopup.addEventListener("click", function (ev) { if (ev.target === rsvpPopup) closePopup(); });

  /* ---------------- Init ---------------- */
  applyTheme(theme);
  renderStatic();
  render();
  tick();
  setInterval(tick, 1000);
})();

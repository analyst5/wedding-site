/* =========================================================================
   CONFIGURATION DU MARIAGE — c'est le seul fichier à modifier pour un couple
   ========================================================================= */
window.WEDDING = {
  // Proposition de design : "classique" | "nature"
  theme: "classique",
  // Afficher le sélecteur de propositions (mettre false en production)
  showThemeSwitcher: false,
  // Langue par défaut : "fr" | "en"
  lang: "fr",

  couple: { first: "Cosme", second: "Marie", initials: "C & M" },

  // Date et heure de la cérémonie (heure locale du lieu)
  date: "2027-02-06T15:00:00",
  since: "",

  venue: {
    name: "Résidence Shékina",
    address: "Gbêtagbo, Abomey-Calavi, Bénin",
    mapsUrl: "https://maps.google.com/?q=Résidence+Shékina+Gbêtagbo+Abomey-Calavi+Bénin",
  },

  // Endpoint de formulaire (ex. Formspree : "https://formspree.io/f/xxxxxxx").
  // Vide = mode démo (rien n'est envoyé).
  formEndpoint: "https://script.google.com/macros/s/AKfycbzxvmOoioIPo9Zvla76HIV1-Ns9sFjmkhPBHH_T9mOGytjjHJ-6Trmq3c6bMeTCIamJ8g/exec",
  rsvpDeadline: "2027-01-31",

  live: {
    stream: "https://meet.google.com/kec-sfjc-anb",
    replay: "#",
  },

  // Code couleur de l'événement (or et bordeaux)
  dressCode: ["#d4af37", "#6e1f30"],

  // Photos de la galerie (chemins ou URLs). Vide = vignettes d'exemple.
  gallery: [],
  // Photo de fond de l'en-tête (optionnelle)
  heroImage: "",

  program: [
    { time: "15:00", fr: ["Installation", "Mise en place des invités."], en: ["Arrival", "Guest seating and setup."] },
    { time: "16:00", fr: ["Cérémonie", "Échange des consentements et bénédiction."], en: ["Ceremony", "Exchange of vows and blessing."] },
    { time: "17:30", fr: ["Réception", "Cocktail et festivités."], en: ["Reception", "Cocktail and festivities."] },
    { time: "20:00", fr: ["Soirée", "Animation et danse."], en: ["Party", "Entertainment and dancing."] },
  ],

  gifts: [
    { fr: ["Bénin", "Mobile Money : 01 61 62 38 20 — Medenou-Aiglo Ambroisine"], en: ["Benin", "Mobile Money: 01 61 62 38 20 — Medenou-Aiglo Ambroisine"] },
    { fr: ["International", "Virement Interac : 873 375 6010"], en: ["International", "Interac transfer: 873 375 6010"] },
  ],

  /* ---------------------------- Textes FR / EN ---------------------------- */
  i18n: {
    fr: {
      "nav.story": "Notre histoire", "nav.program": "Programme", "nav.infos": "Infos pratiques",
      "nav.rsvp": "RSVP", "nav.gifts": "Cadeaux", "nav.gallery": "Galerie", "nav.live": "En direct",
      "hero.kicker": "Nous nous marions",
      "hero.cta": "Confirmer ma présence",
      "count.title": "Plus que…",
      "count.days": "Jours", "count.hours": "Heures", "count.minutes": "Minutes", "count.seconds": "Secondes",
      "count.done": "C'est le grand jour !",
      "story.title": "Notre histoire",
      "story.since": "Ensemble depuis",
      "story.text": "Nos chemins se sont croisés il y a des années, le temps d'un regard et de quelques sourires. Des années se sont écoulées, loin l'un de l'autre, sans jamais vraiment s'oublier. Mais certaines histoires refusent de s'effacer. Le destin nous a réunis à nouveau, et ce qui n'était qu'une étincelle est devenu une évidence. Aujourd'hui, c'est main dans la main que nous écrivons la suite.",
      "story.quote": "« L'amour est patient, l'amour est bon. »",
      "program.title": "Le programme",
      "infos.title": "Infos pratiques",
      "infos.place": "Le lieu", "infos.map": "Voir la carte",
      "infos.dress": "Dress code",
      "infos.dressText": "Blanc",
      "infos.colorCode": "Code couleur",
      "rsvp.title": "Serez-vous des nôtres ?",
      "rsvp.deadline": "Merci de répondre avant le",
      "rsvp.nominative": "NB : L'INVITATION EST PERSONNELLE, UNIQUE ET NOMINATIVE.",
      "rsvp.name": "Nom complet", "rsvp.email": "E-mail", "rsvp.phone": "Téléphone",
      "rsvp.attend": "Présence", "rsvp.yes": "Avec joie, je serai là", "rsvp.no": "Malheureusement, je ne pourrai pas venir",
      "rsvp.message": "Un mot pour les mariés",
      "rsvp.send": "Envoyer ma réponse",
      "rsvp.sending": "Envoi…",
      "rsvp.ok": "Merci pour votre réponse ! Nous avons hâte de célébrer ce moment avec vous.",
      "rsvp.ok.nb": "CETTE INVITATION EST PERSONNELLE, UNIQUE ET NOMINATIVE.",
      "rsvp.demo": "Mode démo : aucune donnée n'a été envoyée (configurez formEndpoint).",
      "rsvp.err": "Une erreur est survenue. Réessayez ou contactez-nous directement.",
      "gifts.title": "Liste de cadeaux",
      "gifts.text": "Votre présence est notre plus beau cadeau. Si vous souhaitez néanmoins nous gâter, voici quelques possibilités :",
      "gallery.title": "Galerie",
      "live.title": "Avec vous, même à distance",
      "live.text": "Vous ne pouvez pas être présent ? Suivez la cérémonie en direct.",
      "live.stream": "Regarder le direct", "live.replay": "Voir le replay",
      "footer.thanks": "Merci de faire partie de notre histoire.",
    },
    en: {
      "nav.story": "Our story", "nav.program": "Schedule", "nav.infos": "Practical info",
      "nav.rsvp": "RSVP", "nav.gifts": "Gifts", "nav.gallery": "Gallery", "nav.live": "Live",
      "hero.kicker": "We are getting married",
      "hero.cta": "RSVP now",
      "count.title": "Only…",
      "count.days": "Days", "count.hours": "Hours", "count.minutes": "Minutes", "count.seconds": "Seconds",
      "count.done": "Today is the day!",
      "story.title": "Our story",
      "story.since": "Together since",
      "story.text": "Our paths crossed years ago, long enough for a glance and a few smiles. Then distance did its work, and we each went our own way. But some stories refuse to fade. Fate brought us together again, and what was once a spark became something undeniable. Today, hand in hand, we write the next chapter.",
      "story.quote": "“Love is patient, love is kind.”",
      "program.title": "The schedule",
      "infos.title": "Practical info",
      "infos.place": "The venue", "infos.map": "View map",
      "infos.dress": "Dress code",
      "infos.dressText": "White",
      "infos.colorCode": "Colour theme",
      "rsvp.title": "Will you join us?",
      "rsvp.deadline": "Kindly reply before",
      "rsvp.nominative": "NB: THIS INVITATION IS PERSONAL, UNIQUE AND NON-TRANSFERABLE.",
      "rsvp.name": "Full name", "rsvp.email": "Email", "rsvp.phone": "Phone",
      "rsvp.attend": "Attendance", "rsvp.yes": "Joyfully accepts", "rsvp.no": "Regretfully declines",
      "rsvp.message": "A note for the couple",
      "rsvp.send": "Send my reply",
      "rsvp.sending": "Sending…",
      "rsvp.ok": "Thank you for your reply! We look forward to celebrating this moment with you.",
      "rsvp.ok.nb": "THIS INVITATION IS PERSONAL, UNIQUE AND NON-TRANSFERABLE.",
      "rsvp.demo": "Demo mode: nothing was sent (set formEndpoint).",
      "rsvp.err": "Something went wrong. Please try again or contact us directly.",
      "gifts.title": "Gift registry",
      "gifts.text": "Your presence is the greatest gift. Should you wish to spoil us anyway, here are a few options:",
      "gallery.title": "Gallery",
      "live.title": "With you, even from afar",
      "live.text": "Can't make it? Watch the ceremony live.",
      "live.stream": "Watch live", "live.replay": "Watch replay",
      "footer.thanks": "Thank you for being part of our story.",
    },
  },
};

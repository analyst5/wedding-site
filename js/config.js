/* =========================================================================
   CONFIGURATION DU MARIAGE — c'est le seul fichier à modifier pour un couple
   ========================================================================= */
window.WEDDING = {
  // Proposition de design : "classique" | "nature"
  theme: "classique",
  // Afficher le sélecteur de propositions (mettre false en production)
  showThemeSwitcher: true,
  // Langue par défaut : "fr" | "en"
  lang: "fr",

  couple: { first: "Prénom", second: "Prénom", initials: "A & B" },

  // Date et heure de la cérémonie (heure locale du lieu)
  date: "2027-06-12T15:00:00",
  since: "2020",

  venue: {
    name: "Nom du lieu de réception",
    address: "Adresse complète, Ville, Pays",
    mapsUrl: "https://maps.google.com/?q=Cotonou",
  },

  // Endpoint de formulaire (ex. Formspree : "https://formspree.io/f/xxxxxxx").
  // Vide = mode démo (rien n'est envoyé).
  formEndpoint: "",
  rsvpDeadline: "2027-05-01",

  live: {
    stream: "#",   // lien du direct (YouTube, Facebook…)
    replay: "#",
  },

  // Code couleur pour les invités
  dressCode: ["#b08d57", "#f3e9dc", "#6b5b4b"],

  // Photos de la galerie (chemins ou URLs). Vide = vignettes d'exemple.
  gallery: [],
  // Photo de fond de l'en-tête (optionnelle)
  heroImage: "",

  program: [
    { time: "15:00", fr: ["Cérémonie", "Échange des consentements et bénédiction."], en: ["Ceremony", "Exchange of vows and blessing."] },
    { time: "16:30", fr: ["Photos", "Séance photo avec la famille et les amis."], en: ["Photos", "Photo session with family and friends."] },
    { time: "18:00", fr: ["Cocktail", "Rafraîchissements et animations."], en: ["Cocktail", "Drinks and entertainment."] },
    { time: "20:00", fr: ["Dîner & soirée", "Dîner, discours et piste de danse."], en: ["Dinner & party", "Dinner, speeches and dancing."] },
  ],

  gifts: [
    { fr: ["Bénin", "Mobile Money : +229 XX XX XX XX (Nom du bénéficiaire)"], en: ["Benin", "Mobile Money: +229 XX XX XX XX (Beneficiary name)"] },
    { fr: ["International", "Virement : IBAN XXXX XXXX XXXX XXXX"], en: ["International", "Bank transfer: IBAN XXXX XXXX XXXX XXXX"] },
    { fr: ["Sur place", "Une urne sera à votre disposition lors de la réception."], en: ["On site", "A gift box will be available at the reception."] },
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
      "story.text": "Racontez ici votre rencontre : le lieu, le premier regard, le premier message… Puis les étapes qui vous ont menés jusqu'à ce jour. Deux ou trois paragraphes suffisent pour que vos invités se sentent embarqués dans votre histoire.",
      "story.quote": "« L'amour est patient, l'amour est bon. »",
      "program.title": "Le programme",
      "infos.title": "Infos pratiques",
      "infos.place": "Le lieu", "infos.map": "Voir la carte",
      "infos.dress": "Code couleur",
      "infos.dressText": "Nous serions ravis de vous voir dans ces tons.",
      "rsvp.title": "Serez-vous des nôtres ?",
      "rsvp.deadline": "Merci de répondre avant le",
      "rsvp.name": "Nom complet", "rsvp.email": "E-mail", "rsvp.phone": "Téléphone",
      "rsvp.attend": "Présence", "rsvp.yes": "Avec joie, je serai là", "rsvp.no": "Malheureusement, je ne pourrai pas venir",
      "rsvp.guests": "Nombre de personnes (vous compris)",
      "rsvp.diet": "Allergies / régime alimentaire",
      "rsvp.message": "Un mot pour les mariés",
      "rsvp.send": "Envoyer ma réponse",
      "rsvp.sending": "Envoi…",
      "rsvp.ok": "Merci ! Votre réponse a bien été enregistrée.",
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
      "story.text": "Tell your story here: where you met, the first look, the first message… then the milestones that led you to this day. Two or three paragraphs are enough to bring your guests along.",
      "story.quote": "“Love is patient, love is kind.”",
      "program.title": "The schedule",
      "infos.title": "Practical info",
      "infos.place": "The venue", "infos.map": "View map",
      "infos.dress": "Dress code colours",
      "infos.dressText": "We would love to see you in these shades.",
      "rsvp.title": "Will you join us?",
      "rsvp.deadline": "Kindly reply before",
      "rsvp.name": "Full name", "rsvp.email": "Email", "rsvp.phone": "Phone",
      "rsvp.attend": "Attendance", "rsvp.yes": "Joyfully accepts", "rsvp.no": "Regretfully declines",
      "rsvp.guests": "Number of guests (including you)",
      "rsvp.diet": "Allergies / dietary needs",
      "rsvp.message": "A note for the couple",
      "rsvp.send": "Send my reply",
      "rsvp.sending": "Sending…",
      "rsvp.ok": "Thank you! Your reply has been recorded.",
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

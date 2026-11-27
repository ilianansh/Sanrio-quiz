/* =========================================================
   QUIZZ SANRIO — script.js
   1. Données   2. Calcul (fonctions pures)   3. Affichage et partage
   ========================================================= */


/* ---------------------------------------------------------
   1. DONNÉES
   --------------------------------------------------------- */

// Ordre des dimensions : Social, Émotion, Indépendance, Curiosité, Optimisme
const DIMENSIONS = ["Social", "Émotion", "Indépendance", "Curiosité", "Optimisme"];

/*
  Personnages.
  - profil  : valeurs de la matrice (-2 à +2)
  - echelle : taille de l'illustration (1 = standard)
  - carte   : style de la carte à partager
      mode   : "cadre" (illustration dans un cadre arrondi) ou "plein" (illustration sans cadre)
      fond   : couleur de fond de la carte
      cadre  : couleur du cadre (mode "cadre")
      texte  : couleur du texte
      accent : couleur du pourcentage
  Les styles de carte sont des propositions : à ajuster d'après les cartes exportées depuis Figma.
*/
const PERSONNAGES = {
  "hello-kitty": {
    nom: "Hello Kitty", image: "hellokitty.jpg", echelle: 1, profil: [2, 2, 0, 1, 2],
    carte: { image: "hellokitty.png", fond: "#E8505B", texte: "#FFFFFF", accent: "#FFE1E6" },
  },
  "kuromi": {
    nom: "Kuromi", image: "kuromi.jpg", echelle: 1, profil: [2, 2, 2, 2, 0],
    carte: { image: "kuromi.png", fond: "#A98BD6", texte: "#FFFFFF", accent: "#FFE1F0" },
  },
  "my-melody": {
    nom: "My Melody", image: "mymelody.jpg", echelle: 1, profil: [1, 2, 0, 0, 2],
    carte: { image: "mymelody.png", fond: "#F4A9C6", texte: "#514653", accent: "#FFFFFF" },
  },
  "cinnamoroll": {
    nom: "Cinnamoroll", image: "cinnamonroll.jpg", echelle: 1, profil: [-2, 2, 1, 2, 1],
    carte: { image: "cinnamoroll.png", fond: "#B9DDF5", texte: "#514653", accent: "#D16B94" },
  },
  "pompompurin": {
    nom: "Pompompurin", image: "pompompurin.jpg", echelle: 1, profil: [2, 1, 1, 0, 2],
    carte: { image: "pompompurin.png", fond: "#E8D5B0", texte: "#514653", accent: "#B5563F" },
  },
  "pochacco": {
    nom: "Pochacco", image: "pochacco.png", echelle: 1, profil: [1, 1, 1, 2, 1],
    carte: { image: "pochacco.png", fond: "#FFFFFF", texte: "#514653", accent: "#D16B94" },
  },
  "keroppi": {
    nom: "Keroppi", image: "keroppi.jpg", echelle: 1, profil: [2, 1, 2, 2, 2],
    carte: { image: "keroppi.png", fond: "#A3D9A5", texte: "#514653", accent: "#D16B94" },
  },
  "badtz-maru": {
    nom: "Badtz-Maru", image: "badtz-maru.png", echelle: 1, profil: [2, -1, 2, 2, 0],
    carte: { image: "badtz-maru.png", fond: "#3A3640", texte: "#FFFFFF", accent: "#F8E6A3" },
  },
};


// Textes personnalisés affichés sur la page de résultat
const TEXTES = {
  "kuromi": "Tu assumes ton originalité sans jamais t’excuser. Derrière cette énergie rebelle se cache une vraie sensibilité : tu rêves, tu écris, tu tiens à tes émotions et à ton espace. Tu ne suis pas la foule, tu avances à ta façon.",
  "hello-kitty": "Tu rayonnes naturellement et tu crées du lien partout où tu passes. Derrière ta bienveillance se cache une vraie force : tu tiens à tes proches et tu sais leur montrer que tu es là.",
  "my-melody": "Tu apportes de la douceur autour de toi et tu cherches toujours l’harmonie. Ta gentillesse n’est pas une faiblesse : c’est ce qui rend tes amitiés si solides.",
  "cinnamoroll": "Tu te laisses facilement emporter par tes rêveries et tu ressens tout très profondément. Tu préfères les moments calmes et sincères, et tu trouves souvent de la beauté dans les petites choses.",
  "pompompurin": "Tu sais profiter de la vie, avec un bon repas, une conversation chaleureuse et un moment de détente. Ta bonne humeur est contagieuse, même si tu aimes parfois prendre ton temps.",
  "pochacco": "Tu as toujours envie de découvrir quelque chose de nouveau et tu n’hésites pas à explorer. Ton énergie et ta curiosité te poussent à avancer, avec un petit côté aventurier qui ne demande qu’à partir.",
  "keroppi": "Tu as une vraie énergie d’entraînement et tu adores embarquer les autres dans tes projets. Enthousiaste, curieux et indépendant, tu sais rassembler un groupe et donner envie de se lancer.",
  "badtz-maru": "Tu n’aimes pas qu’on te dicte ta conduite, et tu tiens à décider par toi-même. Derrière ton air malicieux et contrariant, il y a un esprit indépendant qui sait exactement ce qu’il veut.",
};

/*
  Questions : chaque réponse porte un vecteur de points [Social, Émotion, Indépendance, Curiosité, Optimisme].
  Les points décrivent la réponse du participant ; ils ne sont jamais attribués directement à un personnage.
*/
const QUESTIONS = [
  {
    texte: "Quelle petite chose pourrait facilement améliorer ta journée ?",
    reponses: [
      { texte: "Découvrir quelque chose que je ne connaissais pas.", points: [0, 0, 0, 2, 1] },
      { texte: "Recevoir un message inattendu de quelqu’un que j’aime.", points: [1, 2, 0, 0, 1] },
      { texte: "Profiter d’un bon repas ou d’une gourmandise.", points: [0, 1, 0, 0, 2] },
      { texte: "Réussir quelque chose sur lequel je travaille depuis longtemps.", points: [0, 0, 1, 0, 2] },
      { texte: "Enfin du temps pour moi.", points: [-1, 1, 1, 0, 1] },
    ],
  },
  {
    texte: "Créer quelque chose sans contrainte",
    reponses: [
      { texte: "Écrire une histoire", points: [0, 1, 0, 2, 0] },
      { texte: "Préparer un gâteau", points: [0, 1, 0, 1, 1] },
      { texte: "Créer une œuvre artistique", points: [0, 1, 1, 2, 0] },
      { texte: "Fabriquer quelque chose", points: [0, 0, 2, 1, 0] },
      { texte: "Organiser une activité", points: [2, 1, 0, 1, 1] },
    ],
  },
  {
    texte: "Arriver à une soirée où tu ne connais presque personne",
    reponses: [
      { texte: "Se présenter spontanément", points: [2, 0, 1, 0, 1] },
      { texte: "Aborder quelqu’un de perdu", points: [1, 1, 0, 0, 1] },
      { texte: "Rester avec la personne connue", points: [-1, 0, 1, 0, 0] },
      { texte: "Finir par parler à tout le monde", points: [2, 0, 0, 0, 1] },
      { texte: "Profiter à son rythme", points: [-2, 1, 1, 0, 0] },
    ],
  },
  {
    texte: "Un ami vient te voir après une mauvaise journée",
    reponses: [
      { texte: "L’écouter", points: [1, 2, 0, 0, 0] },
      { texte: "Le faire rire", points: [1, 0, 0, 0, 2] },
      { texte: "Proposer une solution", points: [0, 0, 1, 1, 1] },
      { texte: "Préparer une attention", points: [1, 2, 0, 0, 1] },
      { texte: "Faire une activité ensemble", points: [2, 1, 0, 0, 1] },
    ],
  },
  {
    texte: "Dans ton groupe d’amis, tu es plutôt…",
    reponses: [
      { texte: "Celui qui propose des sorties", points: [2, 0, 0, 0, 1] },
      { texte: "Celui qui fait rire", points: [1, 0, 0, 0, 1] },
      { texte: "Celui qui prend soin des autres", points: [1, 2, 0, 0, 1] },
      { texte: "Celui qui suit ses propres envies", points: [-1, 0, 2, 0, 0] },
      { texte: "Celui qui profite tranquillement", points: [1, 1, 0, 0, 1] },
    ],
  },
  {
    texte: "Découvrir quelque chose de surprenant sur quelqu’un",
    reponses: [
      { texte: "Vouloir en savoir davantage", points: [0, 0, 0, 2, 1] },
      { texte: "Garder l’information pour soi", points: [0, 1, 1, 0, 0] },
      { texte: "Comprendre pourquoi", points: [0, 1, 0, 2, 0] },
      { texte: "Poser spontanément des questions", points: [1, 0, 0, 2, 1] },
      { texte: "Ne pas y accorder d’importance", points: [0, 0, 1, -1, 0] },
    ],
  },
  {
    texte: "Comment exprimes-tu ton affection ?",
    reponses: [
      { texte: "Avec des mots", points: [1, 2, 0, 0, 1] },
      { texte: "Avec des cadeaux", points: [0, 2, 0, 0, 1] },
      { texte: "En passant du temps ensemble", points: [2, 1, 0, 0, 1] },
      { texte: "Avec de l’humour", points: [1, 0, 0, 0, 2] },
      { texte: "En étant présent", points: [1, 2, 0, 0, 1] },
    ],
  },
  {
    texte: "Changement de programme à la dernière minute",
    reponses: [
      { texte: "Adorer le changement", points: [1, 0, 1, 1, 2] },
      { texte: "Demander des explications", points: [0, 0, 0, 1, 0] },
      { texte: "Être contrarié mais s’adapter", points: [0, 1, 0, 0, 1] },
      { texte: "Proposer une autre idée", points: [1, 0, 1, 1, 1] },
      { texte: "Garder le programme initial", points: [0, -1, 1, 0, -1] },
    ],
  },
  {
    texte: "Tu n’arrives pas à apprendre quelque chose",
    reponses: [
      { texte: "Continuer jusqu’à réussir", points: [0, 0, 2, 0, 1] },
      { texte: "Chercher une autre méthode", points: [0, 0, 1, 2, 1] },
      { texte: "Demander de l’aide", points: [1, 0, 0, 1, 0] },
      { texte: "Faire une pause", points: [0, 1, 1, 0, 1] },
      { texte: "En rire et passer à autre chose", points: [0, 0, 0, 0, 1] },
    ],
  },
  {
    texte: "Un grand projet auquel personne ne croit",
    reponses: [
      { texte: "Le faire pour soi-même", points: [0, 0, 2, 0, 1] },
      { texte: "Leur montrer de quoi on est capable", points: [0, 0, 2, 0, 2] },
      { texte: "Demander conseil", points: [1, 0, 0, 1, 0] },
      { texte: "Se lancer si le projet passionne", points: [0, 1, 1, 1, 1] },
      { texte: "Réfléchir aux conséquences", points: [0, 0, 1, 1, 0] },
    ],
  },
  {
    texte: "Deux personnes se disputent",
    reponses: [
      { texte: "Écouter les deux versions", points: [0, 1, 0, 1, 0] },
      { texte: "Prendre position contre l’injustice", points: [0, 1, 1, 0, 0] },
      { texte: "Trouver un compromis", points: [2, 2, 0, 0, 1] },
      { texte: "Faire une remarque humoristique", points: [1, 0, 0, 0, 2] },
      { texte: "Ne pas s’impliquer", points: [-1, 0, 1, 0, 0] },
    ],
  },
  {
    texte: "Un voyage inconnu, un seul objet à emporter",
    reponses: [
      { texte: "Un carnet", points: [0, 1, 1, 2, 0] },
      { texte: "Un appareil photo", points: [0, 0, 0, 1, 1] },
      { texte: "Un souvenir de ses proches", points: [1, 2, 0, 0, 1] },
      { texte: "Un outil pratique", points: [0, 0, 2, 1, 0] },
      { texte: "Un livre", points: [0, 1, 1, 1, 0] },
    ],
  },
  {
    texte: "Une journée complètement libre",
    reponses: [
      { texte: "Partir sur un coup de tête", points: [0, 0, 1, 1, 2] },
      { texte: "Retrouver des amis", points: [2, 1, 0, 0, 1] },
      { texte: "Se reposer et prendre son temps", points: [-1, 1, 1, 0, 1] },
      { texte: "Se consacrer à un projet", points: [0, 1, 2, 1, 0] },
      { texte: "Faire plein de petites choses", points: [0, 0, 1, 1, 1] },
    ],
  },
  {
    // Compte dans le résultat. Les bonus de préférence (Hello Kitty, personnage déjà choisi)
    // ne sont pas encore calibrés : ils valent 0.
    texte: "Quel personnage aimerais-tu obtenir à la fin de ce quiz ?",
    reponses: [
      { texte: "Hello Kitty ! C’est la plus connue, et je l’adore.", points: [0, 0, 0, 0, 0] },
      { texte: "J’ai déjà un personnage préféré, j’espère tomber sur lui !", points: [0, 0, 0, 0, 0] },
      { texte: "Je ne connais pas spécialement l’univers, je veux me laisser surprendre.", points: [0, 0, 0, 1, 0] },
      { texte: "Peu importe, je suis juste curieux/se de découvrir mon résultat.", points: [0, 0, 0, 2, 0] },
    ],
  },
];

/*
  Bornes théoriques par dimension, reprises du document de travail.
  À VÉRIFIER : pour la Curiosité, la question 6 (réponse E) donne -1, donc le minimum réel serait -1 et non 0.
*/
const BORNES = {
  min: [-6, -1, 0, 0, 1],
  max: [20, 19, 18, 15, 20],
};

// Distance maximale entre deux profils. Sert à convertir la distance en pourcentage. PROVISOIRE : à valider.
const DISTANCE_MAX = Math.sqrt(DIMENSIONS.length * 4 * 4);


/* ---------------------------------------------------------
   2. CALCUL (fonctions pures, sans DOM)
   --------------------------------------------------------- */

// choix : pour chaque question, l'index de la réponse choisie (ou null)
function calculerTotaux(choix) {
  const totaux = [0, 0, 0, 0, 0];
  QUESTIONS.forEach((question, i) => {
    const reponse = question.reponses[choix[i]];
    if (!reponse) return;
    reponse.points.forEach((valeur, k) => {
      totaux[k] += valeur;
    });
  });
  return totaux;
}

// Ramène chaque total sur l'échelle -2 / +2 selon ses bornes, en bornant le résultat
function normaliser(totaux) {
  return totaux.map((total, k) => {
    const valeur = -2 + (4 * (total - BORNES.min[k])) / (BORNES.max[k] - BORNES.min[k]);
    return Math.max(-2, Math.min(2, valeur));
  });
}

function distance(a, b) {
  return Math.sqrt(a.reduce((somme, valeur, k) => somme + (valeur - b[k]) ** 2, 0));
}

// Profil du participant + classement complet des personnages
function calculerResultat(choix) {
  const profil = normaliser(calculerTotaux(choix));

  const classement = Object.entries(PERSONNAGES)
    .map(([id, perso]) => {
      const d = distance(profil, perso.profil);
      return {
        id,
        nom: perso.nom,
        distance: d,
        pourcentage: Math.round(100 * (1 - d / DISTANCE_MAX)),
      };
    })
    .sort((a, b) => a.distance - b.distance);

  return { profil, classement, vainqueur: classement[0] };
}


/* ---------------------------------------------------------
   3. AFFICHAGE ET PARTAGE (DOM uniquement)
   --------------------------------------------------------- */

const COULEURS = {
  decor: ["#F4A9C6", "#DCCDF5", "#C8E5F5", "#CDE8D8", "#F8E6A3"],
  texte: "#514653",
};

const etat = {
  pseudo: "",
  index: 0,
  choix: [],
  resultat: null,
  carte: null,        // { blob, url, nom } : carte générée une fois par résultat
  minuteur: null,     // délai avant la transition de l'écran pseudo et avant le chargement
  minuteurAuto: null, // délai avant la question suivante
};

const $ = (selecteur) => document.querySelector(selecteur);

function reinitialiserChoix() {
  etat.choix = QUESTIONS.map(() => null);
  etat.index = 0;
  etat.resultat = null;
  etat.carte = null;
  clearTimeout(etat.minuteurAuto);
}

function afficherEcran(nom) {
  const ecrans = {
    accueil: "#ecran-accueil",
    ok: "#ecran-ok",
    quiz: "#ecran-quiz",
    chargement: "#ecran-chargement",
    resultat: "#ecran-resultat",
  };
  Object.entries(ecrans).forEach(([cle, selecteur]) => {
    $(selecteur).hidden = cle !== nom;
  });
  // La rangée de personnages n'apparaît que sur l'accueil
  $("#personnages-bas").hidden = nom !== "accueil";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function demarrerQuiz() {
  clearTimeout(etat.minuteur);
  reinitialiserChoix();
  afficherQuestion(true);
  afficherEcran("quiz");
}

// animer : vrai lors d'un changement de question, faux lors d'un simple choix de réponse
function afficherQuestion(animer) {
  const total = QUESTIONS.length;
  const question = QUESTIONS[etat.index];
  const reponseChoisie = etat.choix[etat.index];

  $("#compteur").textContent = `Question ${etat.index + 1} / ${total}`;
  $(".progression").setAttribute("aria-valuenow", String(etat.index + 1));
  $("#progression-barre").style.width = `${((etat.index + 1) / total) * 100}%`;
  $("#question").textContent = question.texte;

  const zone = $("#reponses");
  zone.innerHTML = "";
  question.reponses.forEach((reponse, j) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "reponse";
    bouton.setAttribute("role", "radio");
    bouton.setAttribute("aria-checked", String(reponseChoisie === j));
    if (reponseChoisie === j) bouton.classList.add("selectionnee");

    const lettre = document.createElement("span");
    lettre.className = "reponse-lettre";
    lettre.textContent = "ABCDE"[j];

    const libelle = document.createElement("span");
    libelle.textContent = reponse.texte;

    bouton.append(lettre, libelle);
    bouton.addEventListener("click", () => choisirReponse(j));
    zone.appendChild(bouton);
  });

  if (animer) {
    const bloc = $("#bloc-question");
    bloc.classList.remove("anime");
    void bloc.offsetWidth;
    bloc.classList.add("anime");
  }

  $("#precedent").disabled = etat.index === 0;
  const suivant = $("#suivant");
  suivant.disabled = reponseChoisie === null;
  const derniere = etat.index === total - 1;
  suivant.setAttribute("aria-label", derniere ? "Voir mon résultat" : "Question suivante");
  suivant.title = derniere ? "Voir mon résultat" : "Question suivante";
}

// Choisir une réponse passe automatiquement à la suivante, après une courte pause
function choisirReponse(j) {
  etat.choix[etat.index] = j;
  afficherQuestion(false);
  clearTimeout(etat.minuteurAuto);
  etat.minuteurAuto = setTimeout(questionSuivante, 450);
}

function questionSuivante() {
  clearTimeout(etat.minuteurAuto);
  if (etat.choix[etat.index] === null) return;
  if (etat.index < QUESTIONS.length - 1) {
    etat.index += 1;
    afficherQuestion(true);
  } else {
    terminerQuiz();
  }
}

function questionPrecedente() {
  clearTimeout(etat.minuteurAuto);
  if (etat.index === 0) return;
  etat.index -= 1;
  afficherQuestion(true);
}

function terminerQuiz() {
  afficherEcran("chargement");
  clearTimeout(etat.minuteur);
  etat.minuteur = setTimeout(() => {
    etat.resultat = calculerResultat(etat.choix);
    etat.carte = null;
    afficherResultat();
    afficherEcran("resultat");
  }, 1800);
}

function afficherResultat() {
  const { vainqueur, classement } = etat.resultat;
  const perso = PERSONNAGES[vainqueur.id];

  const illustration = $("#illustration");
  illustration.src = perso.image;
  illustration.alt = `Illustration de ${perso.nom}`;
  illustration.style.transform = `scale(${perso.echelle})`;

  $("#nom-personnage").textContent = perso.nom;
  $("#pourcentage").textContent = `${vainqueur.pourcentage}%`;
  $("#texte-personnage").textContent = TEXTES[vainqueur.id];

  const liste = $("#liste-stats");
  liste.innerHTML = "";
  classement.forEach((entree, rang) => {
    const li = document.createElement("li");
    li.className = "ligne-stat";

    const nom = document.createElement("span");
    nom.className = "stat-nom";
    nom.textContent = entree.nom;

    const piste = document.createElement("span");
    piste.className = "stat-piste";
    const barre = document.createElement("span");
    barre.className = rang === 0 ? "stat-barre stat-barre--principale" : "stat-barre";
    barre.style.width = `${entree.pourcentage}%`;
    piste.appendChild(barre);

    const pct = document.createElement("span");
    pct.className = "stat-pct";
    pct.textContent = `${entree.pourcentage}%`;

    li.append(nom, piste, pct);
    liste.appendChild(li);
  });
}


/* ---------- Carte Instagram (une mise en page par personnage) ---------- */

function chargerImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function rectangleArrondi(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Dessine l'image dans une zone donnée, sans la déformer
function dessinerImageDansZone(ctx, img, cx, cy, zoneW, zoneH, echelle) {
  const ratio = Math.min(zoneW / img.width, zoneH / img.height) * echelle;
  const w = img.width * ratio;
  const h = img.height * ratio;
  ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
}

// Carte 1080 × 1350 (format Instagram) selon le style du personnage
// Carte 1080 × 1350 (format Instagram) : fond de couleur propre au personnage,
// personnage détouré sans cadre, pseudo et pourcentage
async function creerCanevas() {
  const perso = PERSONNAGES[etat.resultat.vainqueur.id];
  const style = perso.carte;
  const pct = etat.resultat.vainqueur.pourcentage;

  await Promise.all([
    document.fonts.load("700 96px Fredoka"),
    document.fonts.load("700 40px Nunito"),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  ctx.textAlign = "center";

  ctx.fillStyle = style.fond;
  ctx.fillRect(0, 0, 1080, 1350);

  // Petites bulles décoratives, en transparence
  COULEURS.decor.forEach((couleur, i) => {
    for (let n = 0; n < 4; n++) {
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = couleur;
      ctx.beginPath();
      ctx.arc(80 + ((i * 230 + n * 170) % 960), 220 + ((n * 290 + i * 110) % 900), 10 + ((i + n) % 4) * 6, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = style.texte;
  ctx.font = "700 40px Nunito, sans-serif";
  ctx.fillText("Quizz Sanrio", 540, 110);

  // Personnage détouré, grand et centré, sans cadre
  const img = await chargerImage(style.image);
  dessinerImageDansZone(ctx, img, 540, 480, 760, 640, perso.echelle);

  ctx.font = "700 40px Nunito, sans-serif";
  ctx.fillText(`@${etat.pseudo}`, 540, 880);

  ctx.font = "700 96px Fredoka, sans-serif";
  ctx.fillText(`Je suis ${perso.nom}`, 540, 1000);

  ctx.font = "700 42px Nunito, sans-serif";
  ctx.fillStyle = style.accent;
  ctx.fillText(`${pct}% de correspondance`, 540, 1085);

  ctx.font = "600 46px Fredoka, sans-serif";
  ctx.fillStyle = style.texte;
  ctx.fillText("Your identity, your way.", 540, 1240);

  return canvas;
}
  

// La carte est générée une seule fois par résultat, puis gardée en mémoire
async function obtenirCarte() {
  if (!etat.carte) {
    const canvas = await creerCanevas();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    etat.carte = {
      blob,
      url: URL.createObjectURL(blob),
      nom: `quizz-sanrio-${etat.resultat.vainqueur.id}.png`,
    };
  }
  return etat.carte;
}

function telechargerCarte(carte) {
  const lien = document.createElement("a");
  lien.href = carte.url;
  lien.download = carte.nom;
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
}

function texteDePartage() {
  const perso = PERSONNAGES[etat.resultat.vainqueur.id];
  return `Je suis ${perso.nom} (${etat.resultat.vainqueur.pourcentage}%) au Quizz Sanrio !`;
}

// Lien qui rouvre directement le résultat : pseudo et réponses sont encodés dans l'adresse.
// location.href sans le fragment fonctionne aussi quand le fichier est ouvert localement.
function lienDePartage() {
  const base = location.href.split("#")[0];
  const pseudo = encodeURIComponent(etat.pseudo);
  return `${base}#resultat=${pseudo}/${etat.choix.join("")}`;
}

// Restaure le résultat depuis un lien partagé
function chargerDepuisLien() {
  const correspondance = location.hash.match(/^#resultat=([^/]+)\/([0-4]+)$/);
  if (!correspondance || correspondance[2].length !== QUESTIONS.length) return false;

  etat.pseudo = decodeURIComponent(correspondance[1]).slice(0, 20);
  etat.choix = correspondance[2].split("").map(Number);
  etat.resultat = calculerResultat(etat.choix);
  etat.carte = null;
  afficherResultat();
  afficherEcran("resultat");
  return true;
}

function estMobile() {
  return window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

// Ne plante jamais, même si l'élément de message est absent
function afficherMessage(texte) {
  const zone = $("#message-partage");
  if (zone) zone.textContent = texte;
}

async function ouvrirModal() {
  afficherMessage("");
  const mobile = estMobile();
  $("#actions-mobile").hidden = !mobile;
  $("#actions-desktop").hidden = mobile;
  $("#modal-carte").hidden = false;

  const carte = await obtenirCarte();
  $("#apercu-carte").src = carte.url;
}

function fermerModal() {
  $("#modal-carte").hidden = true;
}

// Mobile : feuille de partage native avec l'image (Instagram, Stories, autres apps)
async function partagerImage() {
  const carte = await obtenirCarte();
  const fichier = new File([carte.blob], carte.nom, { type: "image/png" });
  const donnees = { files: [fichier], title: "Quizz Sanrio", text: texteDePartage() };

  if (navigator.canShare && navigator.canShare(donnees)) {
    try {
      await navigator.share(donnees);
    } catch (erreur) {
      // Partage annulé par l'utilisatrice : rien à faire
    }
  } else {
    telechargerCarte(carte);
    afficherMessage("Ton navigateur ne permet pas le partage direct : l’image a été téléchargée.");
  }
}

// Desktop : partage natif du lien, sinon copie dans le presse-papiers
async function partagerLien() {
  const url = lienDePartage();

  if (navigator.share) {
    try {
      await navigator.share({ title: "Quizz Sanrio", text: texteDePartage(), url });
      afficherMessage("Lien partagé !");
      return;
    } catch (erreur) {
      if (erreur.name === "AbortError") return; // partage annulé
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    afficherMessage("Lien copié ! Tu peux le coller où tu veux.");
  } catch (erreur) {
    // Presse-papiers bloqué : on affiche le lien pour le copier à la main
    window.prompt("Copie ce lien :", url);
  }
}


/* ---------- Cercles de couleur du fond (animés) ---------- */

function creerBulles() {
  const zone = $(".bulles");
  for (let i = 0; i < 22; i++) {
    const bulle = document.createElement("span");
    bulle.className = "bulle";
    const taille = 8 + Math.random() * 26;
    bulle.style.width = `${taille}px`;
    bulle.style.height = `${taille}px`;
    bulle.style.left = `${Math.random() * 100}%`;
    bulle.style.top = `${Math.random() * 100}%`;
    bulle.style.background = COULEURS.decor[i % COULEURS.decor.length];
    bulle.style.setProperty("--duree", `${4 + Math.random() * 4}s`);
    bulle.style.setProperty("--delai", `${-Math.random() * 6}s`);
    bulle.style.setProperty("--dx", `${Math.random() * 160 - 80}px`);
    bulle.style.setProperty("--dy", `${Math.random() * 160 - 80}px`);
    zone.appendChild(bulle);
  }
}


/* ---------- Initialisation ---------- */

function initialiser() {
  creerBulles();
  reinitialiserChoix();

  // Un lien partagé ouvre directement le résultat ; sinon, l'accueil
  if (!chargerDepuisLien()) {
    afficherEcran("accueil");
  }

  $("#form-pseudo").addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    const pseudo = $("#pseudo").value.trim();
    if (!pseudo) {
      $("#erreur-pseudo").textContent = "Écris un pseudo pour continuer.";
      return;
    }
    $("#erreur-pseudo").textContent = "";
    etat.pseudo = pseudo;
    $("#titre-ok").textContent = `Ok (${pseudo}), c’est parti !`;
    afficherEcran("ok");
    clearTimeout(etat.minuteur);
    etat.minuteur = setTimeout(demarrerQuiz, 1800);
  });

  $("#ecran-ok").addEventListener("click", demarrerQuiz);

  $("#precedent").addEventListener("click", questionPrecedente);
  $("#suivant").addEventListener("click", questionSuivante);

  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape") {
      fermerModal();
      return;
    }
    if ($("#ecran-quiz").hidden) return;
    if (evenement.key === "ArrowLeft") questionPrecedente();
    if (evenement.key === "ArrowRight") questionSuivante();
  });

  $("#btn-telecharger").addEventListener("click", async () => {
    telechargerCarte(await obtenirCarte());
  });
  $("#btn-partager").addEventListener("click", ouvrirModal);
  $("#btn-recommencer").addEventListener("click", demarrerQuiz);

  // Actions de la fenêtre de partage
  $("#partager-story").addEventListener("click", partagerImage);
  $("#enregistrer-mobile").addEventListener("click", async () => {
    telechargerCarte(await obtenirCarte());
  });
  $("#partager-lien").addEventListener("click", partagerLien);
  $("#modal-telecharger").addEventListener("click", async () => {
    telechargerCarte(await obtenirCarte());
  });

  document.querySelectorAll("[data-fermer]").forEach((element) => {
    element.addEventListener("click", fermerModal);
  });
}

// Lancement uniquement dans le navigateur
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initialiser);
}
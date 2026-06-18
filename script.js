/* ============================================================
   La Quête des Guildes — Bitcoin&Nous
   ============================================================ */

/* ---------- IMAGES PAR ACTE ---------- */
var IMAGES = {
  'intro':  'assets/images/acte-1-appel.png',
  'I':      'assets/images/acte-1-appel.png',
  'II':     'assets/images/acte-2-brouillard-fiat.png',
  'III':    'assets/images/acte-3-cle.png',
  'IV':     'assets/images/acte-4-miroir.png',
  'V':      'assets/images/acte-5-guilde.png',
  'result': 'assets/images/acte-5-guilde.png',
};
var _activeBgLayer = 'a';

function setBackground(key) {
  var url = IMAGES[key];
  if (!url) return;
  var next = _activeBgLayer === 'a' ? 'b' : 'a';
  var nextEl = document.getElementById('bg-layer-' + next);
  var prevEl = document.getElementById('bg-layer-' + _activeBgLayer);
  nextEl.style.backgroundImage = 'url(' + url + ')';
  nextEl.classList.add('active');
  prevEl.classList.remove('active');
  _activeBgLayer = next;
}

/* ---------- 3 GUILDES ---------- */
const GUILDES = {
  eveilles: {
    embleme: '🌒',
    titre: 'La Guilde des Éveillés t\'ouvre ses portes',
    texte: [
      'Tu n\'es plus endormi.',
      'Tu as vu les premières fissures.\nTu as entendu le bruit des chaînes.\nTu as senti que les anciennes cartes ne suffisaient plus.',
      'Mais ta quête commence à peine.',
      'Tu n\'as pas encore besoin d\'un marteau.\nTu as besoin d\'une carte.',
      'Ta force : tu sais encore t\'étonner.\nTon risque : rester trop longtemps dans le brouillard.\nTa prochaine quête : comprendre le système pour ne plus le subir.',
    ],
    bouton: 'Recevoir ma carte de départ',
  },
  gardiens: {
    embleme: '🛡',
    titre: 'La Guilde des Gardiens reconnaît ta clé',
    texte: [
      'Tu as compris que la liberté n\'est pas un slogan.',
      'C\'est une charge.\nUne discipline.\nUne responsabilité.',
      'Tu as vu l\'écart entre tes valeurs et ta vie.\nTu ne peux plus faire comme si tu ne savais pas.',
      'Tu n\'as plus seulement besoin d\'une carte.\nTu as besoin d\'une boussole.',
      'Ta force : tu es prêt à reprendre la garde de ce qui compte.\nTon risque : rester coincé entre lucidité et action.\nTa prochaine quête : transformer ta compréhension en stratégie de souveraineté.',
    ],
    bouton: 'Faire mon diagnostic souveraineté',
  },
  batisseurs: {
    embleme: '⚒',
    titre: 'La Guilde des Bâtisseurs rallume la forge',
    texte: [
      'Tu as dépassé le stade de la plainte.',
      'Tu ne veux plus seulement dénoncer l\'ancien royaume.\nTu veux bâtir des routes, des refuges, des outils, des alliances.',
      'Tu sais que la souveraineté ne se vit pas seul dans une tour.\nElle se renforce entre individus libres, responsables et capables de coopérer.',
      'Tu n\'as plus seulement besoin d\'une boussole.\nTu as besoin d\'une forge.',
      'Ta force : tu transformes la lucidité en construction.\nTon risque : bâtir seul, t\'épuiser ou te disperser.\nTa prochaine quête : rejoindre des pairs pour construire plus grand que toi.',
    ],
    bouton: 'Rejoindre les bâtisseurs',
  },
};

/* ---------- 9 QUESTIONS — 3 RÉPONSES CHACUNE ---------- */
const QUESTIONS = [

  {
    etape: 'Acte I — L\'Appel',
    titre: 'Où j\'en suis',
    texte: 'Aujourd\'hui, dans mon parcours pour plus de souveraineté, je suis plutôt…',
    choix: [
      { texte: 'Je découvre et je cherche des repères fiables.', guilde: 'eveilles' },
      { texte: 'J\'ai compris, mais je n\'ai pas encore structuré mon action.', guilde: 'gardiens' },
      { texte: 'Je veux construire du concret avec d\'autres.', guilde: 'batisseurs' },
    ],
  },
  {
    etape: 'Acte I — L\'Appel',
    titre: 'Mon entourage',
    texte: 'Dans mon entourage, ce qui me freine le plus aujourd\'hui, c\'est…',
    choix: [
      { texte: 'Je n\'ai pas encore les mots simples pour expliquer ce que je découvre.', guilde: 'eveilles' },
      { texte: 'Je me sens souvent seul et incompris.', guilde: 'gardiens' },
      { texte: 'Je manque de personnes avec qui booster mes projets.', guilde: 'batisseurs' },
    ],
  },

  {
    etape: 'Acte II — Le Brouillard Fiat',
    titre: 'Ce qui me bloque',
    texte: 'Ce qui me freine le plus aujourd\'hui, c\'est…',
    choix: [
      { texte: 'Trop de confusion, pas assez d\'informations claires.', guilde: 'eveilles' },
      { texte: 'Trop de réflexion, pas assez d\'action.', guilde: 'gardiens' },
      { texte: 'Trop de projets, pas assez de partenaires.', guilde: 'batisseurs' },
    ],
  },
  {
    etape: 'Acte II — Le Brouillard Fiat',
    titre: 'Ce que je cherche',
    texte: 'Pour avancer, je cherche surtout…',
    choix: [
      { texte: 'De l\'information fiable pour comprendre sans me perdre.', guilde: 'eveilles' },
      { texte: 'Une méthode simple pour passer à l\'action.', guilde: 'gardiens' },
      { texte: 'Une dynamique collective orientée projet.', guilde: 'batisseurs' },
    ],
  },

  {
    etape: 'Acte III — La Clé',
    titre: 'Ce que je veux arrêter',
    texte: 'Aujourd\'hui, je veux surtout arrêter de…',
    choix: [
      { texte: 'Me perdre dans du contenu de piètre qualité.', guilde: 'eveilles' },
      { texte: 'Tourner en boucle entre colère, doute et découragement.', guilde: 'gardiens' },
      { texte: 'Parler de souveraineté sans obtenir de résultats.', guilde: 'batisseurs' },
    ],
  },
  {
    etape: 'Acte III — La Clé',
    titre: 'Ce dont j\'ai besoin maintenant',
    texte: 'Là, maintenant, j\'ai besoin de…',
    choix: [
      { texte: 'Une carte claire des premiers pas.', guilde: 'eveilles' },
      { texte: 'Un plan d\'action réaliste.', guilde: 'gardiens' },
      { texte: 'Un cercle de pairs pour bâtir sérieusement.', guilde: 'batisseurs' },
    ],
  },

  {
    etape: 'Acte IV — Le Miroir',
    titre: 'Ce que je suis prêt à faire',
    texte: 'Pour avancer, je suis prêt à…',
    choix: [
      { texte: 'M\'informer et me former sérieusement.', guilde: 'eveilles' },
      { texte: 'Choisir mes priorités et m\'y tenir.', guilde: 'gardiens' },
      { texte: 'Partager mes projets avec d\'autres.', guilde: 'batisseurs' },
    ],
  },
  {
    etape: 'Acte IV — Le Miroir',
    titre: 'Le cadre qui m\'aiderait',
    texte: 'Le cadre qui me ferait vraiment progresser, c\'est…',
    choix: [
      { texte: 'Des contenus courts, clairs et bien ordonnés.', guilde: 'eveilles' },
      { texte: 'Un accompagnement pour transformer ma lucidité en action.', guilde: 'gardiens' },
      { texte: 'Une dynamique de groupe engagée, avec rythme, entraide et objectifs.', guilde: 'batisseurs' },
    ],
  },

  {
    etape: 'Acte V — La Guilde',
    titre: 'Ma prochaine étape idéale',
    texte: 'Ma prochaine étape idéale serait de…',
    choix: [
      { texte: 'Avoir acquis des bases et identifié les bonnes sources.', guilde: 'eveilles' },
      { texte: 'Avoir défini mon plan d\'action.', guilde: 'gardiens' },
      { texte: 'Avoir construit ma dynamique autour de Bitcoin.', guilde: 'batisseurs' },
    ],
  },
];

/* ============================================================
   CONSTANTES DE TRANSITION
   ============================================================ */
var CARD_FADE_DURATION       = 300;  /* ms — fondu sortant de la carte */
var TRANSITION_SCREEN_DURATION = 2300; /* ms — durée d'affichage de l'écran intermédiaire */
var OVERLAY_FADE_DURATION    = 500;  /* ms — fondu de l'overlay de transition */

/* ============================================================
   ÉTAT
   ============================================================ */
var scores        = { eveilles: 0, gardiens: 0, batisseurs: 0 };
var questionIndex = 0;
var answerHistory = []; /* { questionIndex, guilde } */
var _transitioning = false;

/* ============================================================
   DOM
   ============================================================ */
var screens = {
  intro:  document.getElementById('screen-intro'),
  quest:  document.getElementById('screen-quest'),
  result: document.getElementById('screen-result'),
};

function showScreen(name) {
  Object.values(screens).forEach(function(s) { s.classList.remove('active'); });
  screens[name].classList.add('active');
  window.scrollTo(0, 0);
}

/* ============================================================
   THÈME PAR ACTE
   ============================================================ */
var ACT_RGB    = { 'I':['138','180','216'], 'II':['180','155','60'], 'III':['201','168','76'], 'IV':['160','165','190'], 'V':['200','110','48'] };
var ACT_ACCENT = { 'I':'#8ab4d8', 'II':'#c8a84c', 'III':'#c9a84c', 'IV':'#b0b8cc', 'V':'#d07030' };

function applyActTheme(actKey) {
  var rgb  = ACT_RGB[actKey]    || ACT_RGB['I'];
  var root = document.documentElement;
  root.style.setProperty('--act-glow-r', rgb[0]);
  root.style.setProperty('--act-glow-g', rgb[1]);
  root.style.setProperty('--act-glow-b', rgb[2]);
  root.style.setProperty('--act-accent', ACT_ACCENT[actKey] || '#c9a84c');
}

function actKeyOf(q) {
  return (q.etape.match(/Acte ([IVX]+)/) || [])[1] || 'I';
}

/* ============================================================
   ÉCRAN DE TRANSITION IMMERSIF
   ============================================================ */
function showTransitionScreen(nextIndex, isResult, onDone) {
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var card    = document.getElementById('question-card');
  var bgOvl   = document.getElementById('bg-overlay');
  var trScreen = document.getElementById('tr-screen');

  /* --- Préparer le contenu de la transition --- */
  if (isResult) {
    setBackground('result');
    document.getElementById('tr-act').textContent     = 'La quête s\'achève';
    document.getElementById('tr-episode').textContent = '';
    document.getElementById('tr-title').textContent   = 'Révélation de ta Guilde';
  } else {
    var q      = QUESTIONS[nextIndex];
    var actKey = actKeyOf(q);
    applyActTheme(actKey);
    setBackground(actKey);
    document.getElementById('tr-act').textContent     = q.etape;
    document.getElementById('tr-episode').textContent = 'Épreuve ' + (nextIndex + 1) + ' / ' + QUESTIONS.length;
    document.getElementById('tr-title').textContent   = q.titre || '';
  }

  /* --- Mode réduit : ignorer les animations, passer directement --- */
  if (reducedMotion) {
    onDone();
    return;
  }

  /* --- Phase 1 : masquer la carte pendant toute la transition
     (que l'on vienne de l'accueil ou d'une autre question, la carte
     ne doit jamais rester visible — même vide — sous l'écran de transition) --- */
  var fromQuest = screens.quest.classList.contains('active');
  card.classList.add('card-exit');

  setTimeout(function() {

    /* --- Phase 2 : alléger l'overlay + afficher l'écran de transition --- */
    bgOvl.classList.add('breathe');
    trScreen.setAttribute('aria-hidden', 'false');
    trScreen.classList.add('visible');

    /* Si on vient de l'accueil, passer sur l'écran questionnaire pendant que la transition le couvre */
    if (!fromQuest) showScreen('quest');

    /* --- Phase 3 : maintenir l'écran de transition --- */
    setTimeout(function() {

      /* Préparer la prochaine question pendant que la transition est encore visible */
      if (!isResult) {
        questionIndex = nextIndex;
        fillCard(QUESTIONS[nextIndex]);
        updateProgress();
        updateBackButton();
      }

      /* --- Phase 4 : faire disparaître l'écran de transition --- */
      trScreen.classList.remove('visible');

      setTimeout(function() {
        trScreen.setAttribute('aria-hidden', 'true');
        bgOvl.classList.remove('breathe');

        /* --- Phase 5 : faire apparaître la carte avec animation entrante --- */
        if (!isResult) {
          card.style.transition = 'none';
          card.classList.remove('card-exit');
          card.classList.add('card-enter');
          card.offsetHeight; /* force reflow */
          card.style.transition = '';
          card.classList.remove('card-enter');
        }

        onDone();
      }, OVERLAY_FADE_DURATION);

    }, TRANSITION_SCREEN_DURATION);

  }, fromQuest ? CARD_FADE_DURATION : 0);
}

/* ============================================================
   REMPLISSAGE DE LA CARTE (sans changement de thème/fond)
   ============================================================ */
function fillCard(q) {
  var titreEl = document.getElementById('question-titre');
  titreEl.textContent = q.titre || '';
  titreEl.style.display = q.titre ? 'block' : 'none';
  document.getElementById('question-text').textContent = q.texte;
  document.getElementById('chapter-label').textContent = q.etape;
  document.getElementById('narrative-banner').classList.add('hidden');

  var container = document.getElementById('choices-container');
  container.innerHTML = '';
  q.choix.forEach(function(choix) {
    var btn = document.createElement('button');
    btn.className = 'choice-card';
    btn.textContent = choix.texte;
    btn.addEventListener('click', function() { selectChoice(choix, btn); });
    container.appendChild(btn);
  });
}

function updateProgress() {
  var total = QUESTIONS.length;
  document.getElementById('progress-bar').style.width = Math.round((questionIndex / total) * 100) + '%';
  document.getElementById('question-counter').textContent = 'Question ' + (questionIndex + 1) + ' / ' + total;
}

function updateBackButton() {
  var btn = document.getElementById('btn-back');
  if (questionIndex > 0) {
    btn.classList.remove('hidden');
  } else {
    btn.classList.add('hidden');
  }
}

/* ============================================================
   BOUTONS
   ============================================================ */
document.getElementById('btn-start').addEventListener('click', function() {
  if (_transitioning) return;
  _transitioning = true;
  resetState();
  showTransitionScreen(0, false, function() {
    _transitioning = false;
  });
});

document.getElementById('btn-back').addEventListener('click', function() {
  if (_transitioning || answerHistory.length === 0) return;
  _transitioning = true;
  var last = answerHistory.pop();
  scores[last.guilde] = Math.max(0, scores[last.guilde] - 1);
  showTransitionScreen(last.questionIndex, false, function() {
    _transitioning = false;
  });
});

document.getElementById('btn-back-result').addEventListener('click', function() {
  if (_transitioning || answerHistory.length === 0) return;
  _transitioning = true;
  var last = answerHistory.pop();
  scores[last.guilde] = Math.max(0, scores[last.guilde] - 1);
  /* Passer sur l'écran questionnaire avant la transition */
  showScreen('quest');
  showTransitionScreen(last.questionIndex, false, function() {
    _transitioning = false;
  });
});

document.getElementById('btn-restart').addEventListener('click', function() {
  resetState();
  setBackground('intro');
  showScreen('intro');
});

/* ============================================================
   SÉLECTION D'UNE RÉPONSE
   ============================================================ */
function selectChoice(choix, clickedBtn) {
  if (_transitioning) return;
  _transitioning = true;

  document.querySelectorAll('.choice-card').forEach(function(b) { b.disabled = true; });
  clickedBtn.classList.add('selected');

  answerHistory.push({ questionIndex: questionIndex, guilde: choix.guilde });
  scores[choix.guilde] += 1;

  var nextIndex = questionIndex + 1;

  if (nextIndex < QUESTIONS.length) {
    showTransitionScreen(nextIndex, false, function() {
      _transitioning = false;
    });
  } else {
    /* Dernière question → transition spéciale vers le résultat */
    document.getElementById('progress-bar').style.width = '100%';
    showTransitionScreen(-1, true, function() {
      showResult();
      _transitioning = false;
    });
  }
}

/* ============================================================
   RÉINITIALISATION
   ============================================================ */
function resetState() {
  scores        = { eveilles: 0, gardiens: 0, batisseurs: 0 };
  questionIndex = 0;
  answerHistory = [];
  _transitioning = false;
}

/* ============================================================
   RÉSULTAT
   ============================================================ */
function showResult() {
  var key = computeGuilde();
  var g   = GUILDES[key];

  document.getElementById('result-emblem').textContent = g.embleme;
  document.getElementById('result-name').textContent   = g.titre;
  document.getElementById('result-tagline').textContent    = '';
  document.getElementById('result-sovereignty').textContent = '';

  var descEl = document.getElementById('result-description');
  descEl.innerHTML = '';
  g.texte.forEach(function(para) {
    var p = document.createElement('p');
    p.style.whiteSpace = 'pre-line';
    p.textContent = para;
    if (para.indexOf('\n') !== -1) p.className = 'guild-highlight';
    descEl.appendChild(p);
  });

  document.querySelector('.actions-title').style.display = 'none';
  document.getElementById('result-actions').style.display = 'none';

  var ctaEl = document.getElementById('result-cta-btn');
  ctaEl.textContent   = g.bouton;
  ctaEl.style.display = 'inline-block';

  document.getElementById('screen-result').setAttribute('data-guilde', key);
  showScreen('result');
}

/* ============================================================
   CALCUL DE LA GUILDE
   Règles de départage :
   Éveillés = Gardiens         → Gardiens
   Gardiens = Bâtisseurs       → Gardiens
   Éveillés = Bâtisseurs       → Éveillés
   Triple égalité              → Gardiens
   ============================================================ */
function computeGuilde() {
  var e = scores.eveilles;
  var g = scores.gardiens;
  var b = scores.batisseurs;

  if (e === g && g === b) return 'gardiens';
  if (e === g && e > b)   return 'gardiens';
  if (g === b && g > e)   return 'gardiens';
  if (e === b && e > g)   return 'eveilles';
  if (e > g && e > b)     return 'eveilles';
  if (g > e && g > b)     return 'gardiens';
  return 'batisseurs';
}

/* ============================================================
   INIT
   ============================================================ */
setBackground('intro');

// Texte du parcours d'inscription. Fichier sans JSX : scripts/voice.mjs le lit aussi pour générer les voix.
// `say` = ce que la voix lit (jamais le prénom : les fichiers audio sont générés à l'avance).


export const OBJECTIFS = [
  ['perte', 'Perdre du gras', 'Affiner ma silhouette sans perdre de muscle', 'belt'],
  ['masse', 'Prendre du muscle', 'Prendre du poids proprement, sans gras en trop', 'dumbbell'],
  ['maintien', 'Garder mon poids', 'Mieux manger et rester en forme', 'balance'],
]

export const AGES = [['18', '18 à 24 ans', 21], ['25', '25 à 34 ans', 30], ['35', '35 à 44 ans', 40], ['45', '45 à 54 ans', 50], ['55', '55 ans et plus', 60]]

export const ACTIVITES = [
  ['1.2', 'Aucune pour l’instant', 'Je compte m’y mettre', 'couch'],
  ['1.375', '1 ou 2 séances', 'Je bouge, sans routine fixe', 'sneaker'],
  ['1.55', '3 ou 4 séances', 'Je m’entraîne régulièrement', 'kettlebell'],
  ['1.725', '5 séances ou plus', 'Le sport fait partie de ma vie', 'bolt'],
]

export const FREINS = [
  ['combien', 'Je ne sais pas combien manger', 'Ton total du jour est calculé au gramme près, repas par repas.', 'plateQ'],
  ['routine', 'Je mange toujours la même chose', 'Tu pioches parmi 669 recettes, triées selon ton objectif et ce que tu manges.', 'loop'],
  ['soir', 'Je craque le soir', 'Ton quota garde de la place pour le soir. Tu manges sans culpabiliser.', 'moon'],
  ['temps', 'Je manque de temps', 'Tu vois d’abord les recettes rapides, et ta liste de courses se fait toute seule.', 'hourglass'],
  ['assez', 'J’ai du mal à manger assez', 'Tes calories sont réparties sur plusieurs repas, avec des recettes riches et faciles à avaler.', 'cutlery'],
  ['lache', 'Je lâche au bout de quelques semaines', 'Ta courbe de poids te montre chaque progrès. Avec la formule Coaching, Myfit suit ta fiche et te relance.', 'battery'],
]

export const TEMPS = [['15', 'Moins de 15 minutes', 'Je veux du rapide', 'timer1'], ['30', '15 à 30 minutes', 'Le temps d’une vraie recette', 'timer2'], ['99', 'J’aime prendre mon temps', 'Cuisiner me détend', 'timer4']]

export const REPAS = [['3', '3 repas', 'Petit-déjeuner, déjeuner, dîner'], ['4', '4 repas', 'Avec une collation'], ['5', '5 repas', 'Avec deux collations'], ['6', '6 repas', 'Le rythme de Myfit en prise de masse']]

export const EXCLUS = [['viande', 'La viande', 'steak'], ['poisson', 'Le poisson et les fruits de mer', 'fish'], ['lait', 'Les produits laitiers', 'milk'], ['gluten', 'Le gluten', 'wheat'], ['rien', 'Je mange de tout', 'plateOk']]

export const ESSAIS = [
  ['jamais', 'Jamais, c’est la première fois', 'Je pars de zéro', 'sprout'],
  ['appli', 'Avec une appli où je note tout', 'Je compte, je saisis, je me lasse', 'phoneList'],
  ['regime', 'Avec un régime strict', 'Des interdits, puis tout revient', 'lock'],
  ['coach', 'Avec un coach', 'J’ai déjà été suivi', 'whistle'],
]

// Questions : `q` (affichée, peut contenir le prénom) et `say` (lue par la voix)
export const Q = {
  prenom: { q: () => 'Pour commencer, comment tu t’appelles ?', say: 'Pour commencer, comment tu t’appelles ?', sub: 'Ton prénom suffit.' },
  objectif: { q: (a) => `${a.prenom}, qu’est-\u2060ce qui t’amène ?`, say: 'Qu’est-ce qui t’amène ?', sub: 'Choisis ce qui compte le plus pour toi en ce moment.' },
  sexe: { q: () => 'Pour calculer ton métabolisme, tu es…', say: 'Pour calculer ton métabolisme, tu es une femme, ou un homme ?', sub: 'À poids égal, les besoins ne sont pas les mêmes. La formule en tient compte.' },
  age: { q: () => 'Quelle est ta tranche d’âge ?', say: 'Quelle est ta tranche d’âge ?', sub: 'Le métabolisme ralentit un peu avec les années : je l’intègre au calcul.' },
  mesures: { q: () => 'Ta taille et ton poids aujourd’hui ?', say: 'Quelles sont ta taille et ton poids, aujourd’hui ? Fais glisser les réglettes.', sub: 'Fais glisser les réglettes. Personne d’autre ne voit ces chiffres sans ton accord.' },
  cible: { q: (a) => (a.objectif === 'masse' ? 'Et quel poids tu vises ?' : 'Et quel poids tu aimerais atteindre ?'), say: 'Et quel poids tu aimerais atteindre ?', sub: 'Vise un objectif réaliste. Tu pourras le changer à tout moment.' },
  activite: { q: () => 'Combien de séances de sport par semaine ?', say: 'Combien de séances de sport fais-tu par semaine ?', sub: 'Fais glisser le curseur. Marche, salle, course, foot : tout compte.' },
  freins: { q: () => 'Ça te parle ?', say: 'Est-ce que ça te parle ? Glisse à droite si c’est toi, à gauche sinon.', sub: 'Glisse à droite si c’est toi, à gauche sinon.' },
  temps: { q: () => 'Combien de temps tu as pour cuisiner un repas ?', say: 'Combien de temps as-tu pour cuisiner un repas ?', sub: 'Je mets en avant les recettes qui tiennent dans ce temps.' },
  repas: { q: () => 'Construis ta journée type.', say: 'Construis ta journée type : combien de repas par jour te conviennent ?', sub: 'Ajoute ou retire un repas. Ton quota se répartit dessus.' },
  exclus: { q: () => 'Touche ce que tu ne manges pas.', say: 'Y a-t-il des aliments que tu ne manges pas ? Touche-les.', sub: 'Je retire les recettes qui en contiennent.' },
  login: { q: (a) => `${a.prenom}, je sauvegarde ton profil.`, say: 'Je sauvegarde ton profil. Entre ton adresse e-mail et choisis un mot de passe.', sub: 'Ton programme se calcule déjà. Crée ton compte pour ne rien perdre.' },
  essai: { q: () => 'Tu as déjà essayé de suivre ton alimentation ?', say: 'As-tu déjà essayé de suivre ton alimentation ?', sub: 'Il n’y a pas de mauvaise réponse.' },
}

// Après chaque réponse : une phrase courte qui conforte le choix, affichée quelques secondes en bas de l'écran.
// `a` contient déjà la nouvelle réponse ; `n` = nombre de recettes qui correspondent (étape exclus).
const one = (n, s, p) => (n > 1 ? p : s)
export const OK = {
  prenom: (a) => `Enchantée, ${a.prenom}. Deux minutes, et ton programme est prêt.`,
  objectif: (a) => ({
    perte: `Bon choix, ${a.prenom} : on vise le gras, et on protège ton muscle.`,
    masse: `Bien vu, ${a.prenom} : on va nourrir tes séances, au gramme près.`,
    maintien: `Bonne base, ${a.prenom} : on garde ton poids, avec des repas qui te plaisent.`,
  })[a.objectif],
  sexe: (a) => `Noté : je calcule tes besoins avec la formule ${a.sexe === 'F' ? 'des femmes' : 'des hommes'}.`,
  age: (a) => (+a.age < 25 ? 'Parfait : à ton âge, le corps répond vite aux bons apports.' : +a.age < 45 ? 'Noté : j’ajuste ton métabolisme à ton âge.' : 'Noté : je garde assez de protéines pour protéger tes muscles.'),
  mesures: (a) => `Merci, ${a.prenom} : c’est la base de tout ton calcul.`,
  cible: (a) => `Objectif noté : je te montre bientôt la date où tu atteins ${String(a.cible).replace('.', ',')} kg.`,
  activite: (a) => ({ 1.2: 'Aucun souci : ton programme marche aussi sans sport.', 1.375: 'Bien : même 1 ou 2 séances comptent dans ton total du jour.', 1.55: 'Bon rythme : tes séances comptent dans ton total du jour.', 1.725: 'Gros rythme : je prévois assez pour bien récupérer.' })[a.activite],
  login: () => 'Compte créé : ton profil est sauvegardé.',
  freins: (a) => (!a.freins.length ? 'Rien ne coince, parfait : on garde ce qui marche.' : one(a.freins.length, `Bien noté, ${a.prenom} : ton programme répond à ce point.`, `Bien noté, ${a.prenom} : ton programme répond à chacun de ces points.`)),
  temps: (a) => ({ 15: 'Parfait : les recettes express passent en premier.', 30: 'Bon équilibre : des recettes rapides et des plats complets.', 99: 'Tant mieux : les recettes les plus gourmandes sont pour toi.' })[a.temps],
  repas: (a) => `${a.repas} repas, noté : ton total se répartit sur ta journée.`,
  exclus: (a, n) => (!a.exclus.length || a.exclus.includes('rien') ? 'Parfait : les 669 recettes sont pour toi.' : `${n} recettes te correspondent : de quoi varier tous les jours.`),
  essai: (a) => ({
    jamais: 'Tu pars sans mauvaises habitudes : c’est une chance.',
    appli: 'Ici, rien à noter : ta semaine est déjà remplie.',
    regime: 'Bonne nouvelle : ici, rien n’est interdit.',
    coach: `Tu sais ce que ça change, ${a.prenom} : Myfit peut te suivre aussi.`,
  })[a.essai],
}

export const LOAD = { say: 'Merci. Je prépare ton programme.' }
export const RESULT = { say: 'Ton programme est prêt. Voici tes chiffres, et ta première journée de repas.' }
// Page preuve. MEMBRES : chiffre de démonstration, à remplacer par le vrai chiffre de Myfit.
export const PROOF = {
  membres: '10 000',
  say: 'Tu ne te lances pas seul. Plus de dix mille personnes ont déjà rejoint le programme de Myfit. Il a un mot pour toi.',
  goal: { perte: 'Perdre du gras sans perdre de muscle : le programme est construit pour ça, au gramme près.', masse: 'Prendre du muscle proprement, c’est ce que Myfit fait lui-même depuis trois ans.', maintien: 'Garder son poids en mangeant mieux : c’est la base de tout le programme.' },
  quote: 'Quand j’ai commencé la musculation, je ne savais pas quoi manger. Je mangeais trop peu les jours d’entraînement, et toujours les mêmes plats. J’ai créé Nutri-Sport pour que tu n’aies plus à deviner. Suis ton programme deux semaines, pèse-toi, et regarde ta courbe : c’est là que tout commence.',
}
export const PRICING = { say: 'Dernière étape : choisis ta formule. Tu peux arrêter quand tu veux.' }
export const DONE = { say: 'Bienvenue dans Nutri-Sport. Ton programme t’attend dans l’app.' }

// Toutes les phrases lues, avec un identifiant stable (= nom du fichier audio)
export function voiceLines() {
  const L = { proof: PROOF.say, load: LOAD.say, result: RESULT.say, pricing: PRICING.say, done: DONE.say }
  for (const [k, v] of Object.entries(Q)) L['q-' + k] = v.say
  return L
}

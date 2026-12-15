// Texte du parcours d'inscription. Fichier sans JSX : scripts/voice.mjs le lit aussi pour générer les voix.
// `say` = ce que la voix lit (jamais le prénom : les fichiers audio sont générés à l'avance).


export const OBJECTIFS = [
  ['perte', 'Perdre du gras', 'Affiner ma silhouette sans perdre de muscle', 'belt'],
  ['masse', 'Prendre du muscle', 'Prendre du poids proprement, sans gras en trop', 'dumbbell'],
  ['maintien', 'Garder mon poids', 'Mieux manger et rester en forme', 'balance'],
]
export const R_OBJECTIF = {
  perte: 'Pour perdre du gras, tu n’as pas besoin de manger moins de tout. Il te faut la bonne quantité, et assez de protéines pour garder ton muscle. C’est exactement ce qu’on va calculer.',
  masse: 'Le muscle se construit autant dans l’assiette qu’à la salle. Sans un léger surplus chaque jour, tes séances ne paient pas. On va chiffrer ce surplus.',
  maintien: 'Garder ton poids en mangeant mieux, c’est un excellent point de départ. On va trouver ton niveau de maintien et le remplir avec des repas qui te plaisent.',
}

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
export const R_FREINS = { say: 'Je t’ai bien entendu. Voilà ce qui change pour toi.', none: 'Rien ne coince ? Parfait. On garde ce qui marche, et on ajoute les bonnes quantités.' }

export const TEMPS = [['15', 'Moins de 15 minutes', 'Je veux du rapide', 'timer1'], ['30', '15 à 30 minutes', 'Le temps d’une vraie recette', 'timer2'], ['99', 'J’aime prendre mon temps', 'Cuisiner me détend', 'timer4']]

export const REPAS = [['3', '3 repas', 'Petit-déjeuner, déjeuner, dîner'], ['4', '4 repas', 'Avec une collation'], ['5', '5 repas', 'Avec deux collations'], ['6', '6 repas', 'Le rythme de Myfit en prise de masse']]

export const EXCLUS = [['viande', 'La viande', 'steak'], ['poisson', 'Le poisson et les fruits de mer', 'fish'], ['lait', 'Les produits laitiers', 'milk'], ['gluten', 'Le gluten', 'wheat'], ['rien', 'Je mange de tout', 'plateOk']]

export const ESSAIS = [
  ['jamais', 'Jamais, c’est la première fois', 'Je pars de zéro', 'sprout'],
  ['appli', 'Avec une appli où je note tout', 'Je compte, je saisis, je me lasse', 'phoneList'],
  ['regime', 'Avec un régime strict', 'Des interdits, puis tout revient', 'lock'],
  ['coach', 'Avec un coach', 'J’ai déjà été suivi', 'whistle'],
]
export const R_ESSAI = {
  jamais: 'Tu pars sans mauvaises habitudes, c’est une chance. Je te guide pas à pas : chaque jour, tu sais quoi manger.',
  appli: 'Tout noter à la main, ça lasse vite. Ici, ta semaine est déjà remplie : tu valides, ou tu changes une recette.',
  regime: 'Un régime strict tient quelques semaines, puis tout revient. Ici, rien n’est interdit : tout est une question de quantités.',
  coach: 'Tu sais ce que ça change d’être suivi. Avec la formule Coaching, Myfit voit ta fiche et te répond directement.',
}

// Questions : `q` (affichée, peut contenir le prénom) et `say` (lue par la voix)
export const Q = {
  prenom: { q: () => 'Pour commencer, comment tu t’appelles ?', say: 'Pour commencer, comment tu t’appelles ?', sub: 'Ton prénom suffit.' },
  objectif: { q: (a) => `Enchantée, ${a.prenom}. Qu’est-ce qui t’amène ?`, say: 'Enchantée. Qu’est-ce qui t’amène ?', sub: 'Choisis ce qui compte le plus pour toi en ce moment.' },
  sexe: { q: () => 'Pour calculer ton métabolisme, tu es…', say: 'Pour calculer ton métabolisme, tu es une femme, ou un homme ?', sub: 'À poids égal, les besoins ne sont pas les mêmes. La formule en tient compte.' },
  age: { q: () => 'Quelle est ta tranche d’âge ?', say: 'Quelle est ta tranche d’âge ?', sub: 'Fais défiler et touche la tienne. Le métabolisme ralentit un peu avec les années : je l’intègre au calcul.' },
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
  const L = { proof: PROOF.say, 'r-freins-none': R_FREINS.none, load: LOAD.say, result: RESULT.say, pricing: PRICING.say, done: DONE.say, 'r-freins': R_FREINS.say }
  for (const [k, v] of Object.entries(Q)) L['q-' + k] = v.say
  for (const [k, v] of Object.entries(R_OBJECTIF)) L['r-objectif-' + k] = v
  for (const [k, v] of Object.entries(R_ESSAI)) L['r-essai-' + k] = v
  for (const [k, , a] of FREINS) L['frein-' + k] = a
  return L
}

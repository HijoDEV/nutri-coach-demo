// Recettes Nutri-Sport (669) : [objectif, repas, nom, minutes, kcal, protéines, glucides, lipides, ingrédients (1 portion), étapes]
import DATA from './recipes.json'

export const MEAL_LABEL = DATA.MEALS // pd, co, de, di, cl
export const MEAL_ORDER = ['pd', 'co', 'de', 'di', 'cl']
export const GOALS = [['masse', 'Prise de masse'], ['perte', 'Perte de poids']]
export const TIPS = DATA.TIPS
// Correspondance repas Nutri-Sport -> repas du programme Nutri Coach
export const TO_PROG = { pd: 'pdj', co: 'cap', de: 'dej', di: 'din', cl: 'cs' }

export const RECIPES = DATA.R.map((r, i) => ({ id: 'r' + i, g: r[0], m: r[1], n: r[2], t: r[3], k: r[4], p: r[5], c: r[6], l: r[7], i: r[8], s: r[9] }))

// « 80 g flocons d'avoine », « 1 banane|bananes », « - 1 pincée de cannelle »
export function ingredient(txt, por = 1) {
  if (txt.startsWith('- ')) return { q: '', label: txt.slice(2), fixed: true }
  const [base, plural] = txt.split('|')
  const m = base.match(/^([\d.,/]+)\s*(g|ml|cl|kg|l)?\s+(.*)$/)
  if (!m) return { q: '', label: base }
  const n = parseFloat(m[1].replace(',', '.')) * por
  const nice = m[2] ? Math.round(n) : Math.round(n * 2) / 2
  let label = m[3]
  if (plural && nice > 1) label = plural
  return { q: String(nice).replace('.', ',') + (m[2] ? ' ' + m[2] : ''), label }
}

// Photo réelle de l'ingrédient principal (aliments de la base Nutri Coach)
const MAP = [
  [/pomme de terre|pommes de terre|potatoes|purée/, 'Pommes de terre cuites'], [/patate douce/, 'Patate douce cuite'],
  [/avoine|muesli|granola/, 'Flocons d’avoine'], [/whey|protéine en poudre|poudre protéinée/, 'Whey protéine'],
  [/beurre de cacahu/, 'Beurre de cacahuète'], [/skyr/, 'Skyr nature'], [/fromage blanc/, 'Fromage blanc 0 %'], [/yaourt/, 'Yaourt grec 0 %'],
  [/blanc d.œuf|blancs d.œufs/, 'Blanc d’œuf'], [/œuf/, 'œufs'], [/poulet/, 'Poulet filet cuit'], [/dinde/, 'Dinde escalope'],
  [/jambon/, 'Jambon blanc'], [/bœuf|steak|haché/, 'Bœuf steak 5 %'], [/porc/, 'Porc filet mignon'], [/saumon/, 'Saumon cuit'],
  [/cabillaud|colin|merlu|poisson blanc/, 'Cabillaud'], [/thon/, 'Thon en boîte au naturel'], [/crevette/, 'Crevettes cuites'], [/tofu/, 'Tofu nature'],
  [/mozzarella/, 'Mozzarella'], [/emmental|gruyère|comté|parmesan|cheddar/, 'Emmental'], [/riz complet/, 'Riz complet cuit'], [/galette.* de riz/, 'Galettes de riz'],
  [/riz/, 'Riz blanc cuit'], [/pâtes|spaghetti|penne|nouilles|tagliatelle|fusilli/, 'Pâtes cuites'], [/quinoa/, 'Quinoa cuit'], [/lentille/, 'Lentilles cuites'],
  [/pois chiche|houmous/, 'Pois chiches cuits'], [/pain|tortilla|wrap|bagel/, 'Pain complet'], [/brocoli/, 'Brocoli'], [/épinard/, 'Épinards'],
  [/courgette/, 'Courgette'], [/haricots verts/, 'Haricots verts'], [/tomate/, 'Tomate'], [/carotte/, 'Carotte'], [/concombre/, 'Concombre'],
  [/champignon/, 'Champignons'], [/banane/, 'Banane'], [/fraise|fruits rouges/, 'Fraises'], [/myrtille/, 'Myrtilles'], [/orange/, 'Orange'],
  [/pomme/, 'Pomme'], [/avocat/, 'Avocat'], [/amande/, 'Amandes'], [/noix(?! de coco)/, 'Noix'], [/chocolat|cacao/, 'Chocolat noir 70 %'],
  [/miel/, 'Miel'], [/huile d.olive/, 'Huile d’olive'], [/lait/, 'Lait demi-écrémé'], [/beurre/, 'Beurre'],
]
export function ingPhoto(txt) { const t = txt.toLowerCase(); return MAP.find(([re]) => re.test(t))?.[1] }
export function recipePhotos(r, max = 3) {
  const out = []
  for (const x of r.i) { if (x.startsWith('- ')) continue; const f = ingPhoto(x); if (f && !out.includes(f)) out.push(f); if (out.length === max) break }
  return out
}

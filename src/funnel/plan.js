// Calculs du parcours : profil -> besoins, recettes compatibles, première journée, projection de poids.
import { calc } from '../lib/nutrition'
import { RECIPES } from '../lib/recipes'
import { AGES } from './script'

const EX = {
  viande: /poulet|dinde|bœuf|boeuf|steak|haché|hache|porc|jambon|bacon|lardon|veau|agneau|chorizo|saucisse|canard|merguez|kebab|viande|bolognaise/,
  poisson: /saumon|thon|cabillaud|colin|merlu|crevette|poisson|sardine|maquereau|truite|surimi|moule|calamar|anchois|fruits de mer/,
  lait: /\blait\b(?! de coco| d.amande| d.avoine| de soja| végétal)|fromage|yaourt|skyr|crème|beurre(?! de cacahu)|mozzarella|emmental|parmesan|feta|féta|ricotta|comté|gruyère|cheddar|mascarpone|whey|lait concentré/,
  gluten: /pâtes|\bpain|farine|tortilla|wrap|semoule|boulgour|\bblé|biscuit|bagel|spaghetti|penne|nouilles|couscous|tagliatelle|fusilli|lasagne|brioche|crêpe|pancake|chapelure|gnocchi/,
}
const okFor = (r, ex) => { if (!ex.length) return true; const t = r.i.join(' ').toLowerCase() + ' ' + r.n.toLowerCase(); return ex.every((k) => !EX[k].test(t)) }

export const OBJ_OF = { perte: 'deficit', masse: 'surplus', maintien: 'maintien' }
export const profile = (a) => ({ sexe: a.sexe, age: AGES.find((x) => x[0] === a.age)?.[2] ?? 30, taille: a.taille, poids: a.poids, activite: +a.activite || 1.375, objectif: OBJ_OF[a.objectif] || 'maintien' })
export const ready = (a) => a.sexe && a.age && a.taille && a.poids && a.activite
export const needs = (a) => (ready(a) ? calc(profile(a), a.poids) : null)

export function matching(a) {
  const ex = (a.exclus || []).filter((x) => x !== 'rien'), tmax = +a.temps || 999
  const goal = (r) => a.objectif === 'masse' ? r.g === 'masse' : a.objectif === 'perte' ? r.g === 'perte' : true
  const all = RECIPES.filter((r) => goal(r) && okFor(r, ex))
  const quick = all.filter((r) => r.t <= tmax)
  return { all, quick }
}

export const SLOTS = { 3: ['pd', 'de', 'di'], 4: ['pd', 'de', 'co2', 'di'], 5: ['pd', 'co', 'de', 'co2', 'di'], 6: ['pd', 'co', 'de', 'co2', 'di', 'cl'] }
const SHARE = { pd: 25, co: 10, de: 32, co2: 10, di: 28, cl: 8 }
export const SLOT_TIME = { pd: '7 h 30', co: '10 h', de: '12 h 30', co2: '16 h 30', di: '19 h 30', cl: '21 h 30' }
export const SLOT_LABEL = { pd: 'Petit-déjeuner', co: 'Collation du matin', de: 'Déjeuner', co2: 'Collation de l’après-midi', di: 'Dîner', cl: 'Collation du soir' }

// Une recette par repas, au plus près de la part du quota, avec un nombre de portions par demi-portion.
export function firstDay(a, K) {
  let slots = [...(SLOTS[a.repas] || SLOTS[4])]
  if ((a.freins || []).includes('soir') && !slots.includes('cl')) { const i = slots.lastIndexOf('co2') >= 0 ? slots.lastIndexOf('co2') : slots.indexOf('co'); if (i >= 0) slots[i] = 'cl' }
  const tot = slots.reduce((s, k) => s + SHARE[k], 0)
  const { all, quick } = matching(a), used = new Set()
  return slots.map((k) => {
    const m = k === 'co2' ? 'co' : k, target = (K * SHARE[k]) / tot
    const pool = (quick.filter((r) => r.m === m).length >= 3 ? quick : all).filter((r) => r.m === m && !used.has(r.id))
    if (!pool.length) return null
    let best = null
    for (const r of pool) {
      const por = Math.min(2, Math.max(0.5, Math.round((target / r.k) * 2) / 2)), gap = Math.abs(r.k * por - target) + (por !== 1 ? r.k * 0.08 : 0)
      if (!best || gap < best.gap) best = { r, por, gap }
    }
    used.add(best.r.id)
    return { slot: k, label: SLOT_LABEL[k], r: best.r, por: best.por, k: Math.round(best.r.k * best.por) }
  }).filter(Boolean)
}

// Projection : 7 700 kcal ≈ 1 kg. Estimation indicative.
export function projection(a, cal) {
  if (a.objectif === 'maintien' || !a.cible) return null
  const delta = a.cible - a.poids, perDay = Math.abs(cal.k - cal.maintien)
  if (!perDay || Math.sign(delta) !== (a.objectif === 'masse' ? 1 : -1)) return null
  const perWeek = (perDay * 7) / 7700, weeks = Math.ceil(Math.abs(delta) / perWeek)
  const end = new Date(); end.setDate(end.getDate() + weeks * 7)
  return { perWeek, weeks, end, delta }
}

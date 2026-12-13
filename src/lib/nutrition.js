export const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
export const MEALS = [['pdj', 'Petit-déjeuner'], ['cm', 'Collation du matin'], ['dej', 'Déjeuner'], ['cap', 'Collation après-midi'], ['din', 'Dîner'], ['cs', 'Collation du soir']]
export const ACT = [[1.2, 'Sédentaire'], [1.375, 'Légèrement actif'], [1.55, 'Actif'], [1.725, 'Très actif']]
export const OBJ = [['deficit', 'Déficit'], ['maintien', 'Maintien'], ['surplus', 'Surplus']]
export const nz = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Mifflin-St Jeor ; déficit -20 %, surplus +12 % ; protéines 2 g/kg, lipides 0,9 g/kg, glucides = reste
export function calc(c, kg) {
  const w = kg || c.poids
  const bmr = 10 * w + 6.25 * c.taille - 5 * c.age + (c.sexe === 'H' ? 5 : -161)
  const maintien = bmr * c.activite
  const k = Math.round(maintien * ({ deficit: 0.8, maintien: 1, surplus: 1.12 }[c.objectif] ?? 1))
  const p = Math.round(2 * w), l = Math.round(0.9 * w)
  return { bmr: Math.round(bmr), maintien: Math.round(maintien), deficit: Math.round(maintien * 0.8), surplus: Math.round(maintien * 1.12), k, p, l, c: Math.max(0, Math.round((k - p * 4 - l * 9) / 4)), w }
}
export const code = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')

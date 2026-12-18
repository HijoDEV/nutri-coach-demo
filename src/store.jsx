import { createContext, useContext, useMemo, useState } from 'react'
import { FOODS } from './lib/foods'
import { code } from './lib/nutrition'

// ---------- Données fictives (en mémoire, réinitialisées au rechargement) ----------
export const TODAY = (new Date().getDay() + 6) % 7 // 0 = lundi, comme l'original
export const iso = (d) => d.toISOString().slice(0, 10)
const daysAgo = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return iso(d) }
const minsAgo = (n) => Date.now() - n * 60000

let uid = 1000
export const nextId = () => ++uid

const food = (n) => { const f = FOODS.find((x) => x.n === n); if (!f) throw new Error('Aliment inconnu : ' + n); return f }
const E = (weekday, meal, n, grams) => { const f = food(n); return { id: nextId(), weekday, meal, food: f.n, grams, p: f.p, c: f.c, l: f.l } }

// Pesées tous les 3-4 jours sur 25 jours, de `a` à `b` kg, avec un léger bruit réaliste.
const OFF = [25, 21, 18, 14, 11, 7, 4, 0]
const NOISE = [0, 0.3, -0.2, 0.2, -0.1, 0.2, -0.1, 0]
const series = (a, b) => OFF.map((o, i) => ({ id: nextId(), day: daysAgo(o), kg: +(a + (b - a) * (i / (OFF.length - 1)) + NOISE[i]).toFixed(1) }))

function week(dayFn) { return [0, 1, 2, 3, 4, 5, 6].flatMap(dayFn) }

function seed() {
  const clients = [
    { id: 'c1', prenom: 'Camille', nom: 'Dubois', plan: 'coaching', sexe: 'F', age: 32, taille: 165, poids: 70.4, activite: 1.375, objectif: 'deficit', invite_code: null, depuis: daysAgo(25) },
    { id: 'c2', prenom: 'Julien', nom: 'Moreau', sexe: 'H', age: 38, taille: 176, poids: 95.8, activite: 1.2, objectif: 'deficit', invite_code: null, depuis: daysAgo(25) },
    { id: 'c3', prenom: 'Thomas', nom: 'Martin', sexe: 'H', age: 27, taille: 182, poids: 72, activite: 1.725, objectif: 'surplus', invite_code: null, depuis: daysAgo(25) },
    { id: 'c4', prenom: 'Sarah', nom: 'Benali', sexe: 'F', age: 41, taille: 170, poids: 63.2, activite: 1.55, objectif: 'maintien', invite_code: null, depuis: daysAgo(25) },
    { id: 'c5', prenom: 'Léa', nom: 'Fontaine', sexe: 'F', age: 24, taille: 160, poids: 52.5, activite: 1.55, objectif: 'surplus', invite_code: 'K7RM4Q', depuis: daysAgo(1) },
  ]
  const weights = {
    c1: series(70.4, 68.1),
    c2: series(95.8, 92.3),
    c3: series(72.0, 73.6),
    c4: [63.2, 63.4, 63.0, 63.3, 63.1, 63.4, 63.2, 63.3].map((kg, i) => ({ id: nextId(), day: daysAgo(OFF[i]), kg })),
    c5: [{ id: nextId(), day: daysAgo(1), kg: 52.5 }],
  }
  const T = TODAY
  const entries = {
    c1: [
      E(T, 'pdj', 'Flocons d’avoine', 50), E(T, 'pdj', 'Skyr nature', 150), E(T, 'pdj', 'Myrtilles', 80),
      E(T, 'cm', 'Pomme', 150), E(T, 'cm', 'Amandes', 20),
      E(T, 'dej', 'Poulet filet cuit', 130), E(T, 'dej', 'Riz complet cuit', 150), E(T, 'dej', 'Brocoli', 150), E(T, 'dej', 'Huile d’olive', 8),
      E(T, 'cap', 'Fromage blanc 0 %', 150),
      E(T, 'din', 'Saumon cuit', 120), E(T, 'din', 'Haricots verts', 200),
      ...week((d) => d === T ? [] : [
        E(d, 'pdj', 'Flocons d’avoine', 50), E(d, 'pdj', 'Skyr nature', 150),
        E(d, 'dej', ['Dinde escalope', 'Cabillaud', 'Poulet filet cuit'][d % 3], 140), E(d, 'dej', d % 2 ? 'Quinoa cuit' : 'Riz complet cuit', 150), E(d, 'dej', d % 2 ? 'Courgette' : 'Brocoli', 150),
        E(d, 'din', d % 2 ? 'œufs' : 'Tofu nature', 120), E(d, 'din', 'Épinards', 150),
      ]),
    ],
    c2: [E(T, 'pdj', 'œufs', 120), E(T, 'pdj', 'Pain complet', 60), E(T, 'dej', 'Bœuf steak 5 %', 150), E(T, 'dej', 'Pommes de terre cuites', 200), E(T, 'dej', 'Haricots verts', 150)],
    c3: [E(T, 'pdj', 'Flocons d’avoine', 100), E(T, 'pdj', 'Lait demi-écrémé', 300), E(T, 'pdj', 'Banane', 120), E(T, 'dej', 'Pâtes cuites', 300), E(T, 'dej', 'Poulet filet cuit', 180), E(T, 'cap', 'Whey protéine', 30), E(T, 'cap', 'Beurre de cacahuète', 30), E(T, 'din', 'Riz blanc cuit', 250), E(T, 'din', 'Saumon cuit', 160)],
    c4: [E(T, 'pdj', 'Yaourt grec 0 %', 170), E(T, 'pdj', 'Fraises', 120), E(T, 'dej', 'Lentilles cuites', 200), E(T, 'dej', 'Tomate', 150), E(T, 'dej', 'Mozzarella', 60), E(T, 'din', 'Cabillaud', 160), E(T, 'din', 'Patate douce cuite', 180)],
    c5: [],
  }
  const M = (sender, body, ago) => ({ id: nextId(), sender, body, ts: minsAgo(ago) })
  const messages = {
    c1: [
      M('coach', 'Bonjour Camille, j’ai ajusté ton programme : un peu plus de protéines au petit-déjeuner pour tenir jusqu’à midi.', 60 * 26),
      M('client', 'Top, merci. Le skyr + avoine ça passe très bien, je n’ai plus faim à 10 h.', 60 * 25),
      M('coach', 'Très bien. Pense à ta pesée vendredi matin, à jeun, même balance.', 60 * 3),
      M('client', 'C’est noté ! Je peux remplacer le saumon par du cabillaud ce soir ?', 42),
    ],
    c2: [M('coach', 'Bravo Julien, -3,5 kg en 4 semaines, c’est le bon rythme.', 60 * 30), M('client', 'Merci coach, je garde le cap.', 60 * 29)],
    c3: [M('client', 'J’ai du mal à finir le riz le soir, je peux le décaler en collation ?', 60 * 5)],
    c4: [M('coach', 'Ton poids est stable, on garde ce plan pour la semaine prochaine.', 60 * 48)],
    c5: [],
  }
  // Accès offerts par Myfit : un code = une inscription gratuite, sans paiement
  const gifts = [{ code: 'FAMILY', label: 'Mes parents', plan: 'coaching', used_by: null, created: daysAgo(2) }]
  return { clients, weights, entries, messages, photos: {}, gifts }
}

// ---------- Store partagé : l'app client et l'espace coach lisent le même état ----------
const Ctx = createContext(null)
export const ME = 'c1' // client de démonstration (Camille) ; remplacé par le compte créé via le parcours d'inscription

export function StoreProvider({ children }) {
  const [s, set] = useState(seed)
  const [me, setMe] = useState(ME)
  const actions = useMemo(() => {
    const patch = (key, cid, fn) => set((st) => ({ ...st, [key]: { ...st[key], [cid]: fn(st[key][cid] || []) } }))
    return {
      updateClient: (cid, p) => set((st) => ({ ...st, clients: st.clients.map((c) => (c.id === cid ? { ...c, ...p } : c)) })),
      addWeight: (cid, day, kg) => patch('weights', cid, (w) => [...w.filter((x) => x.day !== day), { id: nextId(), day, kg }].sort((a, b) => a.day.localeCompare(b.day))),
      delWeight: (cid, id) => patch('weights', cid, (w) => w.filter((x) => x.id !== id)),
      addEntry: (cid, e) => patch('entries', cid, (l) => [...l, { id: nextId(), ...e }]),
      delEntry: (cid, id) => patch('entries', cid, (l) => l.filter((x) => x.id !== id)),
      send: (cid, sender, m) => patch('messages', cid, (l) => [...l, { id: nextId(), sender, ts: Date.now(), ...m }]),
      setPhoto: (cid, kind, url) => set((st) => ({ ...st, photos: { ...st.photos, [cid]: { ...st.photos[cid], [kind]: url } } })),
      addClient: (f) => {
        const id = 'c' + nextId(), inv = code(), poids = +f.poids || 70
        set((st) => ({
          ...st,
          clients: [...st.clients, { id, prenom: f.prenom.trim(), nom: f.nom.trim(), sexe: f.sexe, age: +f.age || 30, taille: +f.taille || 170, poids, activite: +f.activite || 1.55, objectif: f.objectif, invite_code: inv, depuis: iso(new Date()) }],
          weights: { ...st.weights, [id]: [{ id: nextId(), day: iso(new Date()), kg: poids }] },
          entries: { ...st.entries, [id]: [] }, messages: { ...st.messages, [id]: [] },
        }))
        return { id, code: inv }
      },
      newCode: (cid) => { const inv = code(); set((st) => ({ ...st, clients: st.clients.map((c) => (c.id === cid ? { ...c, invite_code: inv } : c)) })); return inv },
      addGift: (label, plan) => { const c = code(); set((st) => ({ ...st, gifts: [{ code: c, label: label.trim(), plan, used_by: null, created: iso(new Date()) }, ...st.gifts] })); return c },
      removeGift: (c) => set((st) => ({ ...st, gifts: st.gifts.filter((g) => g.code !== c) })),
      removeClient: (cid) => set((st) => ({ ...st, clients: st.clients.filter((c) => c.id !== cid) })),
      // Fin du parcours d'inscription : crée le compte, remplit le programme du jour, connecte l'abonné.
      subscribe: (f, day, welcome) => {
        const id = 'c' + nextId(), today = iso(new Date())
        set((st) => ({
          ...st,
          clients: [...st.clients, { id, prenom: f.prenom, nom: '', sexe: f.sexe, age: f.age, taille: f.taille, poids: f.poids, activite: f.activite, objectif: f.objectif, plan: f.plan, email: f.email, cible: f.cible, gift: f.gift || null, invite_code: null, depuis: today }],
          gifts: f.gift ? st.gifts.map((g) => (g.code === f.gift ? { ...g, used_by: id } : g)) : st.gifts,
          weights: { ...st.weights, [id]: [{ id: nextId(), day: today, kg: f.poids }] },
          entries: { ...st.entries, [id]: day.map((e) => ({ id: nextId(), weekday: TODAY, ...e })) },
          messages: { ...st.messages, [id]: welcome ? [{ id: nextId(), sender: 'coach', body: welcome, ts: Date.now() }] : [] },
        }))
        setMe(id)
        return id
      },
    }
  }, [])
  return <Ctx.Provider value={{ ...s, ...actions, me }}>{children}</Ctx.Provider>
}
export const useStore = () => useContext(Ctx)

import { createContext, useContext, useMemo, useState } from 'react'
import { code } from './lib/nutrition'

// ---------- Données en mémoire (réinitialisées au rechargement) ----------
export const TODAY = (new Date().getDay() + 6) % 7 // 0 = lundi, comme l'original
export const iso = (d) => d.toISOString().slice(0, 10)

let uid = 1000
export const nextId = () => ++uid

// Aucune donnée au départ : les comptes sont créés par le questionnaire, ou par Myfit depuis son espace.
function seed() {
  return { clients: [], weights: {}, entries: {}, messages: {}, photos: {}, gifts: [] }
}

// ---------- Store partagé : l'app client et l'espace coach lisent le même état ----------
const Ctx = createContext(null)
export const ME = null // compte connecté : créé par le questionnaire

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

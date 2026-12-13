import { useEffect, useState } from 'react'
import { StoreProvider } from './store'
import Landing from './pages/Landing'
import ClientApp from './pages/ClientApp'
import CoachDash from './pages/CoachDash'

// Seules les URL en « #/… » changent de vue ; les ancres internes (#tarifs…) gardent la vue courante.
const route = (prev = 'landing') => { const h = location.hash; if (h && !h.startsWith('#/')) return prev; return h.startsWith('#/client') ? 'client' : h.startsWith('#/coach') ? 'coach' : 'landing' }
const LINKS = [['landing', '#/', 'Présentation'], ['client', '#/client', 'App client'], ['coach', '#/coach', 'Espace coach']]

export default function App() {
  const [r, setR] = useState(() => route())
  useEffect(() => {
    const h = () => {
      setR((p) => { const n = route(p); if (p !== n) window.scrollTo(0, 0); return n })
      // Ancres internes de la landing (#fonctionnalites…) : défilement doux
      if (!location.hash.startsWith('#/') && location.hash.length > 1) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' })
    }
    addEventListener('hashchange', h); return () => removeEventListener('hashchange', h)
  }, [])
  useEffect(() => { document.title = { landing: 'Nutri Coach · Le suivi nutrition pour coachs', client: 'Nutri Coach · App client', coach: 'Nutri Coach · Espace coach' }[r] }, [r])
  return (
    <StoreProvider>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m?.setAttribute('tabindex', '-1'); m?.focus() }}>Aller au contenu</a>
      {r === 'landing' && <Landing />}
      {r === 'client' && <ClientApp />}
      {r === 'coach' && <CoachDash />}
      <nav className="demo-bar" aria-label="Parties de la démo">
        {LINKS.map(([k, h, n]) => <a key={k} href={h} aria-current={r === k ? 'page' : undefined}>{n}</a>)}
      </nav>
    </StoreProvider>
  )
}

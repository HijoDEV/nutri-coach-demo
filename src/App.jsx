import { useEffect, useState } from 'react'
import { StoreProvider } from './store'
import Landing from './pages/Landing'
import ClientApp from './pages/ClientApp'
import CoachDash from './pages/CoachDash'
import Credits from './pages/Credits'
import Funnel from './pages/Funnel'

// Seules les URL en « #/… » changent de vue ; les ancres internes (#tarifs…) gardent la vue courante.
const route = (prev = 'landing') => { const h = location.hash; if (h && !h.startsWith('#/')) return prev; return h.startsWith('#/commencer') ? 'funnel' : h.startsWith('#/client') ? 'client' : h.startsWith('#/coach') ? 'coach' : h.startsWith('#/credits') ? 'credits' : 'landing' }
const LINKS = [['landing', '#/', 'Accueil'], ['funnel', '#/commencer', 'Inscription'], ['client', '#/client', 'App abonné'], ['coach', '#/coach', 'Espace de Myfit']]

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
  useEffect(() => { document.title = { landing: 'Nutri-Sport · Tes calories, tes recettes, ton programme', client: 'Nutri-Sport · Mon app', coach: 'Nutri-Sport · Espace de Myfit', credits: 'Nutri-Sport · Crédits photos', funnel: 'Nutri-Sport · Ton programme en deux minutes' }[r] }, [r])
  return (
    <StoreProvider>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m?.setAttribute('tabindex', '-1'); m?.focus() }}>Aller au contenu</a>
      {r === 'landing' && <Landing />}
      {r === 'client' && <ClientApp />}
      {r === 'coach' && <CoachDash />}
      {r === 'credits' && <Credits />}
      {r === 'funnel' && <Funnel />}
      {r !== 'funnel' && <nav className="demo-bar" aria-label="Parties de la démo">
        {LINKS.map(([k, h, n]) => <a key={k} href={h} aria-current={r === k ? 'page' : undefined}>{n}</a>)}
      </nav>}
    </StoreProvider>
  )
}

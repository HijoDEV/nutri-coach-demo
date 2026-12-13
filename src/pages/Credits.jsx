import PHOTOS from '../lib/photos.json'
import { Logo } from '../ui'

// Crédits des photos d'aliments (Wikimedia Commons, licences libres)
export default function Credits() {
  const list = Object.entries(PHOTOS).sort((a, b) => a[0].localeCompare(b[0], 'fr'))
  return (
    <div className="credits wrap narrow">
      <a href="#/" aria-label="Nutri Coach, accueil"><Logo /></a>
      <main id="main">
        <h1 className="c-title">Crédits photos</h1>
        <p className="mu">Les photos d’aliments viennent de Wikimedia Commons. Chacune est publiée sous la licence indiquée par son auteur. Les photos ont été recadrées et, pour certaines, détourées.</p>
        <ul className="cr-list">{list.map(([n, p]) => (
          <li key={n}>
            <img src={`/food/${p.f}.webp`} alt="" width="56" height="56" loading="lazy" />
            <span><b>{n}</b><small>{p.a} · {p.lu ? <a href={p.lu} rel="noopener" target="_blank">{p.l}</a> : p.l} · <a href={p.u} rel="noopener" target="_blank">source</a></small></span>
          </li>
        ))}</ul>
      </main>
    </div>
  )
}

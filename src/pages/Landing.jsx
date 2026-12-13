import { useEffect, useRef, useState } from 'react'
import { Icon } from '../icons'
import { calc, OBJ, code } from '../lib/nutrition'
import { FOODS } from '../lib/foods'
import { Logo, Num, Ring, MacroBars, Segmented, MACROS, fmt, FoodImg, photoOf } from '../ui'

/* ---------------- Aliments détourés qui flottent autour du titre ---------------- */
// x, y en % de la zone du hero ; s = largeur en px ; r = rotation ; z = profondeur de la parallaxe ; m = gardé sur mobile
const FLOAT = [
  ['Avocat', 9, 46, 220, -8, 1.2, 1], ['Fraises', 12, 6, 130, 12, .6, 0], ['Champignons', 9, 72, 150, 4, .9, 0], ['Noix', 22, 88, 130, -6, .5, 0],
  ['Orange', 88, 8, 150, 10, .7, 0], ['Pomme', 90, 46, 180, -4, 1.1, 1], ['Banane', 80, 84, 190, 18, .6, 0], ['Amandes', 95, 72, 120, 12, .8, 0],
]
function FoodFloat() {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current; if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(hover: none)').matches) return
    let raf
    const mv = (e) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { el.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3)); el.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3)) }) }
    addEventListener('pointermove', mv); return () => removeEventListener('pointermove', mv)
  }, [])
  return (
    <div className="floats" ref={ref} aria-hidden="true">
      {FLOAT.filter(([n]) => photoOf(n)?.cut).map(([n, x, y, s, r, z, m], i) => (
        <span key={n} className={'fl' + (m ? ' keep' : '')} style={{ left: x + '%', top: y + '%', width: s, '--r': r + 'deg', '--z': z, '--i': i }}>
          <img src={`/food/cut/${photoOf(n).f}.webp`} alt="" decoding="async" />
        </span>
      ))}
    </div>
  )
}

// Boucle des mini-démos : elles rejouent leur animation toutes les quelques secondes.
function useLoop(ms = 5200) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return }
    let t1 = setTimeout(() => setOn(true), 300)
    const t = setInterval(() => { setOn(false); t1 = setTimeout(() => setOn(true), 350) }, ms)
    return () => { clearInterval(t); clearTimeout(t1) }
  }, [ms])
  return on
}

// Inclinaison 3D qui suit la souris
function useTilt(max = 10) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current; if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(hover: none)').matches) return
    let raf
    const mv = (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg') })
    }
    const lv = () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }
    el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv)
    return () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv) }
  }, [max])
  return ref
}

/* ---------------- Téléphone du hero ---------------- */
const CAMILLE = { sexe: 'F', age: 32, taille: 165, activite: 1.375, objectif: 'deficit' }
const BASE = { p: 112.5, c: 118, l: 44.6 }
const SKYR = { p: 16.5, c: 6, l: 0.3 }

function HeroPhone() {
  const cal = calc(CAMILLE, 68.1)
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setAdded((a) => !a), 3200); return () => clearInterval(t)
  }, [])
  const t = added ? { p: BASE.p + SKYR.p, c: BASE.c + SKYR.c, l: BASE.l + SKYR.l } : BASE
  const K = t.p * 4 + t.c * 4 + t.l * 9
  return (
    <div className="hp-screen">
      <div className="hp-top"><Logo small /><span className="av">CD</span></div>
      <p className="hp-date">Aujourd’hui</p>
      <p className="hp-hello">Salut Camille</p>
      <div className="hp-card">
        <div className="hp-row"><Ring value={K} max={cal.k} size={118} stroke={11} /><MacroBars t={t} cal={cal} compact /></div>
      </div>
      <div className="hp-card hp-meal">
        <div className="hp-meal-h"><b>Collation du soir</b><small>{added ? '93 kcal' : 'Vide'}</small></div>
        <div className={'hp-item' + (added ? ' on' : '')}><FoodImg n="Skyr nature" size={34} /><span><b>Skyr nature</b><small>150 g · 93 kcal</small></span></div>
        <div className={'hp-add' + (added ? '' : ' pulse')}><Icon name="plus" size={14} />J’ajoute un aliment</div>
      </div>
      <div className="hp-tabs">{['flame', 'calendar', 'scale', 'basket', 'voice', 'barcode'].map((i, k) => <span key={i} className={k === 1 ? 'on' : ''}><Icon name={i} size={18} /></span>)}</div>
    </div>
  )
}

/* ---------------- Étapes (mini-démos vivantes) ---------------- */
function StepCode({ on }) {
  const [c, setC] = useState('K7RM4Q'), [n, setN] = useState(0)
  useEffect(() => { if (!on) return; setN(0); const t = setInterval(() => setN((x) => (x >= 6 ? x : x + 1)), 140); return () => clearInterval(t) }, [on, c])
  return (
    <div className="mini">
      <div className="mini-field"><small>Prénom</small><b>Camille</b></div>
      <div className="mini-field"><small>Objectif</small><b>Déficit · 68 kg</b></div>
      <div className="mini-code">{c.split('').map((x, i) => <b key={i} className={'num' + (i < n ? ' on' : '')}>{i < n ? x : ''}</b>)}</div>
      <button type="button" className="btn ghost sm" onClick={() => setC(code())}><Icon name="refresh" size={16} />Je génère un code</button>
    </div>
  )
}
function StepCalc() {
  const [o, setO] = useState('deficit'), cal = calc({ ...CAMILLE, objectif: o }, 68)
  return (
    <div className="mini">
      <Segmented label="Objectif" value={o} onChange={setO} options={OBJ} size="sm" />
      <div className="mini-k"><b className="num"><Num v={cal.k} /></b><span>kcal / jour</span></div>
      <div className="stack">{MACROS.map(([k, , col]) => <i key={k} style={{ flexGrow: cal[k] * (k === 'l' ? 9 : 4), background: col }} />)}</div>
      <div className="mini-macros">{MACROS.map(([k, n, col]) => <span key={k} style={{ '--c': col }}>{n}<b>{cal[k]} g</b></span>)}</div>
    </div>
  )
}
function StepProg({ on }) {
  const items = [['Flocons d’avoine', '50 g', 178], ['Skyr nature', '150 g', 93], ['Myrtilles', '80 g', 43]]
  return (
    <div className="mini">
      <div className="mini-meal"><b>Petit-déjeuner</b><small>314 kcal</small></div>
      {items.map(([f, g, k], i) => <div key={f} className={'mini-item' + (on ? ' on' : '')} style={{ transitionDelay: 150 + i * 160 + 'ms' }}><FoodImg n={f} size={34} /><span className="grow">{f}</span><small>{g} · {k} kcal</small></div>)}
      <div className="mini-bar"><span>Quota du jour</span><i><b style={{ width: on ? '92%' : '0%' }} /></i><small>92 %</small></div>
    </div>
  )
}
function StepSuivi({ on }) {
  const pts = [70.4, 70.7, 69.8, 69.9, 69.4, 69.3, 68.4, 68.1]
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${(i / 7) * 280 + 10} ${((71 - v) / 3.2) * 100 + 14}`).join(' ')
  return (
    <div className="mini">
      <div className="mini-kpi"><span>Depuis le début</span><b className="num down">−2,3 kg</b></div>
      <svg viewBox="0 0 300 130" className={'mini-chart' + (on ? ' on' : '')} aria-hidden="true"><path d={d} pathLength="1" /><circle cx="290" cy={((71 - 68.1) / 3.2) * 100 + 14} r="5" /></svg>
      <div className={'mini-msg' + (on ? ' on' : '')}><span className="vplay"><Icon name="play" size={12} /></span><span className="wave">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ height: 4 + Math.abs(Math.sin(i * 1.7)) * 12 }} />)}</span><small>0:12</small></div>
    </div>
  )
}
const STEPS = [
  ['Tu crées la fiche de ton client', 'Prénom, poids, taille, objectif. Nutri Coach génère un code d’accès de six caractères que tu lui envoies par message.', StepCode],
  ['Ses besoins se calculent tout seuls', 'Calories et macros sortent de la formule de Mifflin-St Jeor et se mettent à jour à chaque pesée. Change l’objectif pour voir le résultat.', StepCalc],
  ['Il compose ses repas au gramme près', 'Sept jours, six repas par jour et 51 aliments référencés. Chaque ajout remplit son quota du jour en direct.', StepProg],
  ['Tu suis sa progression sans relancer', 'Sa courbe de poids, ses photos avant et après et ses messages, texte ou vocaux, arrivent sur sa fiche.', StepSuivi],
]
function Step({ t, d, C, i }) {
  const on = useLoop(5200 + i * 400)
  return (
    <li className="row">
      <div className="row-txt"><h3>{t}</h3><p>{d}</p></div>
      <div className="row-demo"><C on={on} /></div>
    </li>
  )
}

/* ---------------- Espace coach : maquette qui se redresse au défilement ---------------- */
function CoachMock() {
  const rows = [['CD', 'Camille Dubois', 'Déficit · 68,1 kg', '−2,3', 1], ['JM', 'Julien Moreau', 'Déficit · 92,3 kg', '−3,5', 1], ['TM', 'Thomas Martin', 'Surplus · 73,6 kg', '+1,6', 1], ['SB', 'Sarah Benali', 'Maintien · 63,3 kg', '+0,1', 0], ['LF', 'Léa Fontaine', 'Code en attente', null, 0]]
  return (
    <div className="cm-wrap" aria-hidden="true">
      <div className="cm">
        <div className="cm-side">
          <Logo small />
          <span className="cm-btn"><Icon name="userPlus" size={14} />J’ajoute un client</span>
          {rows.map(([a, n, s, d, u], i) => <div key={n} className={'cm-row' + (i === 0 ? ' on' : '')}><span className="av">{a}</span><span className="cm-t"><b>{n}</b><small>{s}</small></span>{d ? <small className="cm-d">{d} kg</small> : <small className="cm-d mu">invitée</small>}</div>)}
        </div>
        <div className="cm-main">
          <div className="cm-head"><span className="av lg">CD</span><div><b>CAMILLE DUBOIS</b><small>Femme · 32 ans · 165 cm · Légèrement actif</small></div><small className="cm-status">Compte actif</small></div>
          <div className="cm-kpis">{[['Poids actuel', '68,1', 'kg'], ['Depuis le début', '−2,3', 'kg'], ['Objectif', '1 530', 'kcal'], ['Quota du jour', '92', '%']].map(([a, b, c], i) => <div key={a}><small>{a}</small><b className="num">{b} <span>{c}</span></b></div>)}</div>
          <div className="cm-grid">
            <div className="cm-card"><small>Courbe de poids</small><svg viewBox="0 0 300 110"><path d="M10 18 L50 14 L90 38 L130 35 L170 50 L210 52 L250 78 L290 86" /></svg></div>
            <div className="cm-card"><small>Conversation</small><p className="b them">Je peux remplacer le saumon par du cabillaud ce soir ?</p><p className="b me">Oui, même grammage. Ajoute 5 g d’huile d’olive.</p></div>
          </div>
        </div>
      </div>
    </div>
  )
}

const FAQ = [
  ['Mon client doit-il installer une application ?', 'Non. Nutri Coach s’ouvre dans le navigateur de son téléphone. Il saisit le code que tu lui envoies, crée son mot de passe, et il est dans son espace.'],
  ['D’où viennent les calories et les macros ?', 'De la formule de Mifflin-St Jeor, multipliée par son niveau d’activité. Déficit : −20 %. Surplus : +12 %. Protéines 2 g/kg, lipides 0,9 g/kg, glucides pour le reste. Tout se recalcule à chaque nouvelle pesée.'],
  ['Qui remplit le programme ?', 'Ton client compose ses repas à partir de sa cible, aliment par aliment, au gramme près. Toi, tu vois son quota du jour sur sa fiche et tu ajustes avec lui dans la conversation.'],
  ['Mes clients voient-ils les données des autres ?', 'Non. Chaque client n’a accès qu’à son propre espace. Toi, tu vois l’ensemble de tes clients depuis ton espace coach.'],
  ['Et si mon client perd son code ?', 'Tu génères un nouveau code d’accès en un clic depuis sa fiche. L’ancien ne fonctionne plus.'],
]

export default function Landing() {
  const tilt = useTilt(9)
  const foods = [...FOODS].sort((a, b) => b.p - a.p)
  const top = (f) => [['de protéines', f.p], ['de glucides', f.c], ['de lipides', f.l]].sort((a, b) => b[1] - a[1])[0]
  return (
    <div className="cover">
      <header className="c-nav">
        <div className="wrap c-nav-in">
          <a href="#/" aria-label="Nutri Coach, accueil"><Logo /></a>
          <nav className="c-links" aria-label="Principal"><a href="#etapes">Comment ça marche</a><a href="#questions">Questions</a></nav>
          <div className="c-cta"><a className="btn ghost sm hide-sm" href="#/client">Je teste l’app</a><a className="btn sm" href="#/coach">J’accède à mon espace</a></div>
        </div>
      </header>

      <main id="main">
        <section className="c-hero">
          <FoodFloat />
          <div className="c-hero-txt wrap">
            <h1 className="rise" style={{ '--d': '0ms' }}>Ton client sait quoi manger, <span>et tu vois s’il le fait.</span></h1>
            <p className="c-sub rise" style={{ '--d': '100ms' }}>Nutri Coach calcule ses besoins, l’aide à remplir son programme de la semaine et t’envoie ses pesées et ses messages. Il a son app, tu as la tienne.</p>
            <div className="c-ctas rise" style={{ '--d': '180ms' }}>
              <a className="btn lg" href="#/coach">J’accède à mon espace coach</a>
              <a className="btn ghost lg" href="#/client">Je teste l’app de mes clients</a>
            </div>
          </div>
          <div className="c-stage rise" style={{ '--d': '260ms' }}>
            <div className="hp" ref={tilt}>
              <div className="hp-body"><div className="hp-notch" /><HeroPhone /></div>
              <div className="notif n1"><span className="n-ic"><Icon name="scale" size={16} /></span><div><b>Nouvelle pesée de Camille</b><small>68,1 kg, soit 0,2 kg de moins</small></div></div>
              <div className="notif n2"><span className="n-ic red"><Icon name="voice" size={16} /></span><div><b>Julien t’a laissé un vocal</b><small>12 secondes</small></div></div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-label="Aliments référencés">
          <div className="mq-track">{[0, 1].map((k) => <ul key={k} aria-hidden={k === 1}>{foods.map((f) => { const [lab, v] = top(f); return <li key={f.n}><FoodImg n={f.n} size={64} /><span><b>{f.n}</b>{fmt(v)} g {lab}</span></li> })}</ul>)}</div>
        </div>

        <section id="etapes" className="c-sec wrap">
          <h2 className="c-title">De la fiche client à la première pesée, tout se passe dans Nutri Coach.</h2>
          <ol className="rows">{STEPS.map(([t, d, C], i) => <Step key={t} i={i} t={t} d={d} C={C} />)}</ol>
        </section>

        <section className="c-coach">
          <div className="wrap">
            <h2 className="c-title light">Depuis ton espace, tu vois qui avance, qui stagne et qui t’a écrit.</h2>
            <p className="c-lead light">La fiche de chaque client tient sur un écran : poids, évolution, objectif, quota du jour et conversation.</p>
            <CoachMock />
            <div className="c-coach-cta"><a className="btn lg light" href="#/coach">Je découvre mon espace coach</a></div>
          </div>
        </section>

        <section id="questions" className="c-sec wrap narrow">
          <h2 className="c-title">Questions fréquentes</h2>
          <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}<span className="faq-ic"><Icon name="plus" size={18} /></span></summary><p>{a}</p></details>)}</div>
        </section>

        <section className="c-final">
          <div className="wrap">
            <h2>Montre à tes clients une app à la hauteur de ton accompagnement.</h2>
            <div className="c-ctas"><a className="btn lg light" href="#/coach">J’accède à mon espace coach</a><a className="btn lg outline-light" href="#/client">Je vois l’app de mes clients</a></div>
          </div>
        </section>
      </main>

      <footer className="c-foot wrap">
        <Logo small /><span className="mu small">Le suivi nutrition pour les coachs et leurs clients.</span>
        <nav aria-label="Pied de page"><a href="#/credits">Crédits photos</a><a href="#/">Mentions légales</a><a href="#/">Confidentialité</a><a href="#/">Contact</a></nav>
      </footer>
    </div>
  )
}

import { useState } from 'react'
import { Icon } from '../icons'
import { calc, OBJ } from '../lib/nutrition'
import { Logo, Num, Segmented, MACROS, fmt } from '../ui'

function GoalCard() {
  const [obj, setObj] = useState('deficit'), [kg, setKg] = useState(68)
  const prof = { sexe: 'F', age: 32, taille: 165, activite: 1.375, objectif: obj }
  const cal = calc(prof, kg)
  const tot = cal.p * 4 + cal.c * 4 + cal.l * 9
  return (
    <div className="goal card" aria-label="Exemple de calcul de l’objectif du jour">
      <div className="card-h">
        <div><span className="eyebrow">Objectif du jour</span><p className="mu small">Femme · 32 ans · 165 cm · légèrement active</p></div>
        <span className="pill"><Icon name="flame" size={14} />Calcul en direct</span>
      </div>
      <Segmented label="Objectif" value={obj} onChange={setObj} options={OBJ} />
      <div className="goal-main">
        <div className="goal-k"><b className="num"><Num v={cal.k} /></b><span>kcal / jour</span></div>
        <div className="stepper" role="group" aria-label="Poids">
          <button type="button" aria-label="Retirer 1 kg" onClick={() => setKg((x) => Math.max(40, x - 1))}><Icon name="minus" size={18} /></button>
          <output aria-live="polite"><b>{kg}</b> kg</output>
          <button type="button" aria-label="Ajouter 1 kg" onClick={() => setKg((x) => Math.min(160, x + 1))}><Icon name="plus" size={18} /></button>
        </div>
      </div>
      <div className="stack" role="img" aria-label="Répartition des calories par macronutriment">
        {MACROS.map(([k, , col]) => <i key={k} style={{ flexGrow: cal[k] * (k === 'l' ? 9 : 4), background: col }} />)}
      </div>
      <dl className="goal-macros">
        {MACROS.map(([k, n, col]) => <div key={k}><dt><i className="dot" style={{ background: col }} />{n}</dt><dd><b className="num"><Num v={cal[k]} /></b> g</dd><dd className="mu small">{Math.round((cal[k] * (k === 'l' ? 9 : 4) / tot) * 100)} %</dd></div>)}
      </dl>
      <p className="goal-foot mu small">Maintien <b>{fmt(cal.maintien)} kcal</b> · Mifflin-St Jeor × activité · protéines 2 g/kg, lipides 0,9 g/kg</p>
    </div>
  )
}

const FEATURES = [
  ['flame', 'Besoins calculés', 'Âge, taille, poids, activité, objectif : les calories et les macros se calculent seules, et se recalculent à chaque pesée.'],
  ['calendar', 'Programme 7 jours', 'Six repas par jour, plus de 50 aliments référencés, grammes au choix. Le quota du jour se remplit en direct.'],
  ['scale', 'Courbe de poids', 'Chaque pesée trace la courbe et met à jour l’objectif. Tu vois la tendance, pas juste un chiffre.'],
  ['camera', 'Photos avant / après', 'Ton client dépose ses photos dans son espace. Tu les retrouves sur sa fiche, côte à côte.'],
  ['voice', 'Messages et vocaux', 'Une conversation par client, texte ou vocal. Fini les fils WhatsApp où tout se mélange.'],
  ['barcode', 'Scan code-barres', 'Un produit du commerce ? Ton client scanne, les valeurs nutritionnelles s’affichent.'],
]

const STEPS = [
  ['userPlus', 'Tu crées ton client', 'Prénom, poids, taille, objectif. Ses besoins sont calculés immédiatement.'],
  ['key', 'Tu lui envoies son code', 'Un code à 6 caractères, ou un lien direct. Il crée son compte en 30 secondes.'],
  ['trend', 'Il suit, tu ajustes', 'Il remplit son programme, se pèse, t’écrit. Tu vois tout depuis ton espace.'],
]

const PLANS = [
  ['Solo', 'Pour démarrer avec tes premiers clients.', ['Jusqu’à [N] clients', 'Calcul des besoins et programme 7 jours', 'Suivi du poids et photos', 'Messages texte et vocaux']],
  ['Coach', 'Pour un portefeuille de clients actif.', ['Jusqu’à [N] clients', 'Tout Solo, plus :', 'Scan code-barres', 'Liste de courses automatique', 'Support prioritaire']],
  ['Studio', 'Pour les cabinets et les équipes.', ['Clients illimités', 'Tout Coach, plus :', 'Plusieurs coachs', 'Ta marque sur l’app client']],
]

export default function Landing() {
  const [menu, setMenu] = useState(false)
  return (
    <div className="landing">
      <header className="l-nav">
        <div className="wrap l-nav-in">
          <a href="#/" aria-label="Nutri Coach, accueil"><Logo /></a>
          <nav className={'l-links' + (menu ? ' open' : '')} aria-label="Principal">
            <a href="#fonctionnalites" onClick={() => setMenu(false)}>Fonctionnalités</a>
            <a href="#comment" onClick={() => setMenu(false)}>Comment ça marche</a>
            <a href="#coach" onClick={() => setMenu(false)}>Espace coach</a>
            <a href="#tarifs" onClick={() => setMenu(false)}>Tarifs</a>
          </nav>
          <div className="l-cta">
            <a className="btn ghost sm hide-sm" href="#/client">App client</a>
            <a className="btn sm" href="#/coach">Espace coach</a>
            <button type="button" className="icon-btn menu-btn" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}><Icon name={menu ? 'x' : 'grid'} /></button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap">
          <div className="hero-txt">
            <span className="eyebrow red">Coaching nutrition</span>
            <h1>Tes clients suivent leur programme. <em>Toi, tu suis tes clients.</em></h1>
            <p className="lead">Nutri Coach calcule les besoins de chaque client, construit son programme sur 7 jours et rassemble pesées, photos et messages. Une app pour toi, une app pour eux.</p>
            <div className="hero-cta">
              <a className="btn lg" href="#/coach">Ouvrir l’espace coach<Icon name="arrow" size={18} /></a>
              <a className="btn ghost lg" href="#/client"><Icon name="phone" size={18} />Voir l’app client</a>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" size={16} />Calcul Mifflin-St Jeor</li>
              <li><Icon name="check" size={16} />Accès client par code</li>
              <li><Icon name="check" size={16} />Mobile et ordinateur</li>
            </ul>
          </div>
          <GoalCard />
        </section>

        <section id="fonctionnalites" className="section wrap">
          <div className="sec-h"><span className="eyebrow">Fonctionnalités</span><h2>Tout le suivi au même endroit</h2><p className="lead">Plus de tableur, plus de PDF à renvoyer chaque semaine. Ton client ouvre son app, tout y est.</p></div>
          <div className="features">
            {FEATURES.map(([i, t, d]) => <article key={t} className="feat"><span className="feat-ic"><Icon name={i} size={24} /></span><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </section>

        <section id="comment" className="section wrap">
          <div className="sec-h"><span className="eyebrow">Comment ça marche</span><h2>Trois étapes, zéro friction</h2></div>
          <ol className="steps">
            {STEPS.map(([i, t, d], n) => <li key={t}><span className="step-n num">0{n + 1}</span><span className="feat-ic"><Icon name={i} size={22} /></span><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
          <div className="code-demo" aria-hidden="true"><span className="mu small">Code d’accès</span>{'K7RM4Q'.split('').map((c, i) => <b key={i} className="num">{c}</b>)}</div>
        </section>

        <section id="coach" className="section dark">
          <div className="wrap coach-sec">
            <div>
              <span className="eyebrow red">Espace coach</span>
              <h2>Une fiche claire pour chaque client</h2>
              <p className="lead">Poids actuel, évolution, objectif calorique, quota du jour, photos et conversation. En un coup d’œil, tu sais qui avance et qui a besoin d’un message.</p>
              <ul className="ticks">
                <li><Icon name="check" size={18} />Courbe de poids et écart depuis le début</li>
                <li><Icon name="check" size={18} />Quota du jour : ce qu’il a prévu de manger</li>
                <li><Icon name="check" size={18} />Nouveau code d’accès en un clic</li>
              </ul>
              <a className="btn lg light" href="#/coach">Explorer l’espace coach<Icon name="arrow" size={18} /></a>
            </div>
            <div className="mock" aria-hidden="true">
              <div className="mock-side">
                {[['CD', 'Camille D.', '−2,3 kg'], ['JM', 'Julien M.', '−3,5 kg'], ['TM', 'Thomas M.', '+1,6 kg'], ['SB', 'Sarah B.', '+0,1 kg']].map(([a, n, d], i) => <div key={n} className={'mock-row' + (i === 0 ? ' on' : '')}><span className="av">{a}</span><span>{n}</span><small>{d}</small></div>)}
              </div>
              <div className="mock-main">
                <div className="mock-kpis">{[['Poids', '68,1 kg'], ['Évolution', '−2,3 kg'], ['Objectif', '1 530 kcal']].map(([a, b]) => <div key={a}><small>{a}</small><b className="num">{b}</b></div>)}</div>
                <svg viewBox="0 0 300 90" width="100%"><path d="M0 18 L40 28 L80 26 L120 44 L160 46 L200 58 L240 62 L300 74" fill="none" stroke="#ff4a3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div className="mock-bars">{[['var(--prot-d)', 82], ['var(--gluc)', 64], ['var(--lip-d)', 91]].map(([c, w], i) => <i key={i}><b style={{ width: w + '%', background: c }} /></i>)}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="tarifs" className="section wrap">
          <div className="sec-h"><span className="eyebrow">Tarifs</span><h2>Un prix simple, sans engagement</h2></div>
          <div className="plans">
            {PLANS.map(([n, d, f], i) => (
              <article key={n} className={'plan' + (i === 1 ? ' hl' : '')}>
                {i === 1 && <span className="pill red">Le plus choisi</span>}
                <h3>{n}</h3><p className="mu">{d}</p>
                <p className="price"><b className="num">[PRIX]</b> <span>€ / mois</span></p>
                <ul>{f.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
                <a className={'btn' + (i === 1 ? '' : ' ghost')} href="#/coach">Commencer</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap">
          <div className="cta-band">
            <h2>Prêt à montrer à tes clients une app à ton niveau ?</h2>
            <a className="btn lg light" href="#/coach">Ouvrir l’espace coach<Icon name="arrow" size={18} /></a>
          </div>
        </section>
      </main>

      <footer className="l-foot">
        <div className="wrap l-foot-in">
          <div><Logo small /><p className="mu small">Le suivi nutrition pour les coachs et leurs clients.</p></div>
          <nav aria-label="Pied de page"><a href="#fonctionnalites">Fonctionnalités</a><a href="#tarifs">Tarifs</a><a href="#/client">App client</a><a href="#/coach">Espace coach</a></nav>
          <nav aria-label="Légal"><a href="#/">Mentions légales</a><a href="#/">Confidentialité</a><a href="#/">Contact</a></nav>
        </div>
        <div className="wrap mu small copy">© {new Date().getFullYear()} Nutri Coach</div>
      </footer>
    </div>
  )
}

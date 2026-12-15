import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../icons'
import { QIcon } from '../funnel/icons'
import { Q, OBJECTIFS, R_OBJECTIF, AGES, ACTIVITES, FREINS, R_FREINS, TEMPS, REPAS, EXCLUS, ESSAIS, R_ESSAI, LOAD, RESULT, PRICING, DONE } from '../funnel/script'
import { speak, stop, onSpeaking, hasVoice } from '../funnel/voice'
import { needs, matching, firstDay, projection, profile, ready } from '../funnel/plan'
import { PLANS, perDay, eur, planById } from '../lib/plans'
import { TO_PROG } from '../lib/recipes'
import { useStore } from '../store'
import { Logo, Ring, MacroBars, Num, fmt } from '../ui'
import { Stack } from './Recipes'
import { IPhone } from '../phone'

const QUESTIONS = ['prenom', 'objectif', 'r-objectif', 'sexe', 'age', 'mesures', 'cible', 'activite', 'freins', 'r-freins', 'temps', 'repas', 'exclus', 'essai', 'r-essai']
const flowOf = (a) => ['intro', ...QUESTIONS.filter((s) => !(s === 'cible' && a.objectif === 'maintien')), 'load', 'result', 'pricing', 'pay', 'done']
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const fdateLong = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const kg = (n) => fmt(n, n % 1 ? 1 : 0) + ' kg'

// Lignes lues à chaque écran : { id du fichier audio, texte pour la synthèse du navigateur }
function linesFor(step, a) {
  if (Q[step]) return [{ id: 'q-' + step, text: Q[step].q(a) }]
  if (step === 'r-objectif') return [{ id: 'r-objectif-' + a.objectif, text: R_OBJECTIF[a.objectif] }]
  if (step === 'r-essai') return [{ id: 'r-essai-' + a.essai, text: R_ESSAI[a.essai] }]
  if (step === 'r-freins') return [{ id: 'r-freins', text: R_FREINS.say }, ...FREINS.filter(([k]) => a.freins.includes(k)).map(([k, , t]) => ({ id: 'frein-' + k, text: t }))]
  const S = { load: LOAD, result: RESULT, pricing: PRICING, done: DONE }[step]
  return S ? [{ id: step, text: S.say }] : []
}

/* ---------- Éléments de réponse ---------- */
function Wave({ on }) { return <span className={'vwave' + (on ? ' on' : '')} aria-hidden="true"><i /><i /><i /><i /><i /></span> }

function Choice({ options, value, onPick, cols }) {
  return (
    <div className={'fopts' + (cols ? ' cols' : '')} role="radiogroup">
      {options.map(([v, t, s, ic, n], k) => (
        <button type="button" key={v} role="radio" aria-checked={value === v} className={'opt' + (value === v ? ' on' : '')} onClick={() => onPick(v)}>
          {(ic || n) && <QIcon name={ic} n={n} />}
          <span className="opt-t"><b>{t}</b>{s && <small>{s}</small>}</span>
          <kbd aria-hidden="true">{k + 1}</kbd>
        </button>
      ))}
    </div>
  )
}
function Multi({ options, value, onChange, none }) {
  const tog = (v) => {
    if (v === none) return onChange(value.includes(v) ? [] : [v])
    const x = value.filter((y) => y !== none)
    onChange(x.includes(v) ? x.filter((y) => y !== v) : [...x, v])
  }
  return (
    <div className="fopts" role="group">
      {options.map(([v, t, , ic]) => (
        <button type="button" key={v} aria-pressed={value.includes(v)} className={'opt multi' + (value.includes(v) ? ' on' : '')} onClick={() => tog(v)}>
          <QIcon name={ic} />
          <span className="opt-t"><b>{t}</b></span>
          <span className="tick" aria-hidden="true"><Icon name="check" size={16} /></span>
        </button>
      ))}
    </div>
  )
}
function Dial({ label, unit, value, min, max, step = 1, onChange }) {
  const id = 'd-' + label
  const clamp = (v) => Math.min(max, Math.max(min, Math.round(v / step) * step))
  return (
    <div className="dial">
      <label htmlFor={id}>{label}</label>
      <div className="dial-row">
        <button type="button" className="dial-b" aria-label={`${label} : moins`} onClick={() => onChange(clamp(value - step))}><Icon name="minus" size={20} /></button>
        <output className="dial-v num" htmlFor={id}>{fmt(value, step < 1 && value % 1 ? 1 : 0)}<small>{unit}</small></output>
        <button type="button" className="dial-b" aria-label={`${label} : plus`} onClick={() => onChange(clamp(value + step))}><Icon name="plus" size={20} /></button>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} style={{ '--p': ((value - min) / (max - min)) * 100 + '%' }} aria-valuetext={`${fmt(value, 1)} ${unit}`} />
    </div>
  )
}

/* ---------- Aperçu en direct : le programme se construit dans l'iPhone ---------- */
function Live({ a }) {
  const cal = needs(a)
  const day = cal && a.repas ? firstDay(a, cal.k) : []
  const n = a.exclus.length ? matching(a).all.length : null
  const obj = OBJECTIFS.find((o) => o[0] === a.objectif)
  return (
    <div className="f-phone" aria-hidden="true">
      <div className="hp">
        <IPhone screenClass="live">
          <div className="hp-top"><Logo small /><span className="av">{(a.prenom || '?')[0].toUpperCase()}</span></div>
          <p className="hp-date">Ton programme</p>
          <p className="hp-hello">{a.prenom ? `Salut ${a.prenom}` : 'Salut'}</p>
          {obj && <span className="pill red lv-pill">{obj[1]}</span>}
          <div className="hp-card">
            {cal ? <div className="hp-row"><Ring value={cal.k} max={cal.k} size={112} stroke={10} caption="kcal par jour" /><MacroBars t={{ p: cal.p, c: cal.c, l: cal.l }} cal={cal} compact /></div>
              : <div className="lv-wait"><span className="ring-ph" /><p>Tes calories apparaissent ici dès que j’ai ton profil.</p></div>}
          </div>
          {day.length === 0 && <div className="hp-card lv-ghost"><b>Ta journée</b>{[0, 1, 2, 3].map((k) => <div key={k}><i /><span><i /><i /></span></div>)}</div>}
          {day.length > 0 && <div className="hp-card lv-day">{day.slice(0, 4).map((d) => <div key={d.slot} className="lv-meal"><Stack r={d.r} size={24} /><span><small>{d.label}</small><b>{d.r.n}</b></span></div>)}</div>}
          {n !== null && <p className="lv-n"><b className="num">{n}</b> recettes pour toi</p>}
        </IPhone>
      </div>
    </div>
  )
}

/* ---------- Analyse ---------- */
function Loading({ a, onDone }) {
  const act = ACTIVITES.find((x) => x[0] === a.activite)
  const steps = [
    'Je calcule ton métabolisme de base',
    `J’ajoute ton activité : ${act ? act[1].toLowerCase() : 'ton rythme'}`,
    'Je fixe tes protéines à 2 g par kilo',
    'Je trie les 669 recettes selon tes goûts',
    `Je remplis ta première journée de ${a.repas} repas`,
  ]
  const [k, setK] = useState(0)
  useEffect(() => {
    if (k >= steps.length) { const t = setTimeout(onDone, 500); return () => clearTimeout(t) }
    const t = setTimeout(() => setK(k + 1), reduced() ? 250 : 750); return () => clearTimeout(t)
  }, [k])
  return (
    <div className="f-load">
      <h1 tabIndex={-1} className="f-q">{a.prenom}, je prépare ton programme.</h1>
      <div className="load-bar" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={k}><i style={{ width: (k / steps.length) * 100 + '%' }} /></div>
      <ol className="load-list" aria-live="polite">{steps.map((s, i) => <li key={s} className={i < k ? 'ok' : i === k ? 'cur' : ''}><span className="ld-ic">{i < k ? <Icon name="check" size={16} /> : <i />}</span>{s}</li>)}</ol>
    </div>
  )
}

/* ---------- Résultat ---------- */
function Curve({ a, pr }) {
  const W = 520, H = 170, pad = 28, n = Math.min(pr.weeks, 52)
  const pts = Array.from({ length: n + 1 }, (_, i) => [i, a.poids + (a.cible - a.poids) * (1 - Math.pow(1 - i / n, 1.35))])
  const lo = Math.min(a.poids, a.cible) - 1, hi = Math.max(a.poids, a.cible) + 1
  const X = (i) => pad + (i / n) * (W - pad * 2), Y = (v) => pad / 2 + (1 - (v - lo) / (hi - lo)) * (H - pad * 1.6)
  const d = pts.map(([i, v], k) => (k ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ')
  return (
    <svg className="curve" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`De ${kg(a.poids)} aujourd’hui à ${kg(a.cible)} vers le ${fdateLong(pr.end)}`}>
      <path d={`${d} L${X(n)} ${H - pad / 2} L${X(0)} ${H - pad / 2}Z`} className="curve-a" />
      <path d={d} className="curve-l" />
      <circle cx={X(0)} cy={Y(a.poids)} r="5" className="curve-p0" /><circle cx={X(n)} cy={Y(a.cible)} r="6" className="curve-p1" />
      <text x={X(0)} y={Y(a.poids) - 12} className="curve-t">{kg(a.poids)}</text>
      <text x={X(n)} y={Y(a.cible) - 14} textAnchor="end" className="curve-t b">{kg(a.cible)}</text>
      <text x={X(0)} y={H - 2} className="curve-x">Aujourd’hui</text>
      <text x={X(n)} y={H - 2} textAnchor="end" className="curve-x">{pr.end.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</text>
    </svg>
  )
}
function Result({ a, cal, day, onNext }) {
  const pr = projection(a, cal), total = day.reduce((s, d) => s + d.k, 0)
  const said = FREINS.filter(([k]) => a.freins.includes(k))
  const { all } = matching(a)
  return (
    <div className="f-res">
      <h1 tabIndex={-1} className="f-q big">{a.prenom}, voici ton programme.</h1>
      <div className="res-grid">
        <section className="res-box">
          <h2 className="res-h">Tes chiffres du jour</h2>
          <div className="res-k"><Ring value={cal.k} max={cal.k} size={150} stroke={13} caption="kcal par jour" /><MacroBars t={{ p: cal.p, c: cal.c, l: cal.l }} cal={cal} /></div>
          <p className="mu small">Ton maintien est de {fmt(cal.maintien)} kcal. {a.objectif === 'perte' ? 'Tu manges 20 % en dessous pour puiser dans tes réserves.' : a.objectif === 'masse' ? 'Tu manges 12 % au-dessus pour construire du muscle.' : 'Tu manges à ton maintien.'}</p>
        </section>
        <section className="res-box">
          {pr ? <>
            <h2 className="res-h">Ton objectif : {kg(a.cible)} vers le {fdateLong(pr.end)}</h2>
            <Curve a={a} pr={pr} />
            <p className="mu small">Estimation au rythme de {fmt(pr.perWeek, 1)} kg par semaine, si tu suis ton quota. Elle se recalcule à chaque pesée.</p>
          </> : <>
            <h2 className="res-h">Ton cap : garder {kg(a.poids)}</h2>
            <p className="res-big num"><Num v={all.length} /> <small>recettes à ton maintien</small></p>
            <p className="mu small">Tes calories se recalculent à chaque pesée : si ton poids bouge, ton quota suit.</p>
          </>}
        </section>
        {said.length > 0 && <section className="res-box wide">
          <h2 className="res-h">Ce que tu m’as dit, ce que ton programme fait</h2>
          <ul className="said">{said.map(([k, t, ans, ic]) => <li key={k}><QIcon name={ic} size={36} /><div><b>« {t} »</b><span>{ans}</span></div></li>)}</ul>
        </section>}
        <section className="res-box wide">
          <div className="res-h2"><h2 className="res-h">Ta première journée</h2><span className="pill">{fmt(total)} kcal sur {fmt(cal.k)}</span></div>
          <ul className="res-day">{day.map((d) => (
            <li key={d.slot}><Stack r={d.r} size={40} /><span className="grow"><small>{d.label}</small><b>{d.r.n}</b><em>{d.por === 1 ? '1 portion' : fmt(d.por, d.por % 1 ? 1 : 0) + ' portions'} · {d.r.t} min</em></span><b className="num">{fmt(d.k)} kcal</b></li>
          ))}</ul>
        </section>
      </div>
      <div className="f-sticky"><button type="button" className="btn lg" onClick={onNext}>Je débloque mon programme</button></div>
    </div>
  )
}

/* ---------- Formules ---------- */
function Pricing({ a, onPick }) {
  const rec = a.essai === 'coach' || a.freins.includes('lache') ? 'coaching' : 'programme'
  const why = rec === 'coaching' ? (a.essai === 'coach' ? 'Tu as déjà été suivi : Myfit reprend ce rôle.' : 'Tu lâches souvent au bout de quelques semaines : Myfit te relance.') : 'Tes calories, ta semaine et ta liste de courses, prêtes chaque jour.'
  return (
    <div className="f-price">
      <h1 tabIndex={-1} className="f-q big">{a.prenom}, ton programme est prêt. Choisis ta formule.</h1>
      <p className="f-sub">Sans engagement : tu arrêtes quand tu veux, depuis ton profil.</p>
      <div className="fp-grid">{PLANS.map((p) => {
        const on = p.id === rec, d = perDay(p.m)
        return (
          <div key={p.id} className={'fp' + (on ? ' rec' : '')}>
            {on && <span className="plan-tag">Recommandée pour toi</span>}
            <h2>{p.n}</h2>
            <p className="mu">{on ? why : p.d}</p>
            <p className="fp-day"><b className="num">{fmt(d, 2)}&nbsp;€</b><span>par jour</span></p>
            <p className="fp-vs">{p.vs}</p>
            <p className="fp-m">Soit {eur(p.m)} par mois</p>
            <ul>{p.items.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
            <button type="button" className={'btn lg block' + (on ? '' : ' ghost')} onClick={() => onPick(p.id)}>Je choisis {p.n}</button>
          </div>
        )
      })}</div>
      <p className="plans-note"><img src="/myfit.jpg" alt="" width="32" height="32" />Tu suis déjà l’accompagnement de Myfit ? La formule Coaching est incluse : entre ton code d’accès dans l’app.</p>
      <p className="mu small c">Prix de démonstration, à valider avec Myfit.</p>
    </div>
  )
}

function Pay({ a, plan, setPlan, onDone }) {
  const [email, setEmail] = useState(''), [err, setErr] = useState('')
  const p = planById(plan)
  const go = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setErr('Vérifie ton adresse e-mail : il manque un élément.'); return }
    onDone(email.trim())
  }
  return (
    <form className="f-pay" onSubmit={go} noValidate>
      <h1 tabIndex={-1} className="f-q">Je crée ton compte, {a.prenom}.</h1>
      <div className="pay-sum">
        <div><small className="mu">Ta formule</small><b>{p.n}</b></div>
        <div className="r"><b className="num">{fmt(perDay(p.m), 2)} € <small>par jour</small></b><small className="mu">{eur(p.m)} par mois</small></div>
      </div>
      <div className="pay-switch" role="radiogroup" aria-label="Formule">{PLANS.map((x) => <button key={x.id} type="button" role="radio" aria-checked={plan === x.id} className={plan === x.id ? 'on' : ''} onClick={() => setPlan(x.id)}>{x.n}</button>)}</div>
      <label className="fld big"><span>Ton adresse e-mail</span><input type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} aria-invalid={!!err} aria-describedby="pay-err" placeholder="prenom@exemple.fr" /></label>
      <p id="pay-err" className="err small" role="alert">{err}</p>
      <ul className="pay-list">
        <li><Icon name="check" size={16} />Ton programme est rempli dès ce soir.</li>
        <li><Icon name="check" size={16} />Tu changes de formule quand tu veux.</li>
        <li><Icon name="check" size={16} />Sans engagement : tu arrêtes en deux clics.</li>
      </ul>
      <button type="submit" className="btn lg block">Je démarre ma formule {p.n}</button>
      <p className="pay-demo">Démonstration : aucun paiement n’est demandé et aucune carte n’est enregistrée.</p>
    </form>
  )
}

/* ---------- Parcours ---------- */
const START = { prenom: '', objectif: '', sexe: '', age: '', taille: 170, poids: 70, cible: null, activite: '', freins: [], temps: '', repas: '', exclus: [], essai: '' }

export default function Funnel() {
  const { subscribe } = useStore()
  const [a, setA] = useState(START)
  const [i, setI] = useState(0), [dir, setDir] = useState(1)
  const [voice, setVoice] = useState(hasVoice())
  const [talk, setTalk] = useState(false)
  const [plan, setPlan] = useState('programme')
  const flow = useMemo(() => flowOf(a), [a.objectif])
  const step = flow[i]
  const qn = QUESTIONS.filter((s) => flow.includes(s)), qi = qn.indexOf(step)
  const head = useRef()
  const up = (p) => setA((x) => ({ ...x, ...p }))
  const cal = ready(a) ? needs(a) : null
  const day = useMemo(() => (cal && a.repas ? firstDay(a, cal.k) : []), [cal?.k, a.repas, a.exclus, a.temps, a.freins])

  useEffect(() => onSpeaking(setTalk), [])
  useEffect(() => () => stop(), [])
  useEffect(() => {
    head.current?.focus({ preventScroll: true }); document.querySelector('.f-body')?.scrollTo?.({ top: 0 }); window.scrollTo(0, 0)
    if (voice && step !== 'intro') speak(linesFor(step, a)); else stop()
  }, [step])

  const next = () => { setDir(1); setI((k) => Math.min(flow.length - 1, k + 1)) }
  const back = () => { setDir(-1); setI((k) => Math.max(0, k - 1)) }
  const pick = (k) => (v) => { up({ [k]: v }); setTimeout(next, reduced() ? 0 : 260) }
  const toggleVoice = () => { const v = !voice; setVoice(v); if (!v) stop(); else if (step !== 'intro') speak(linesFor(step, a)) }

  // Raccourcis clavier : 1 à 9 pour répondre
  const opts = { objectif: OBJECTIFS, sexe: [['F'], ['H']], age: AGES, activite: ACTIVITES, temps: TEMPS, repas: REPAS, essai: ESSAIS }[step]
  useEffect(() => {
    if (!opts) return
    const h = (e) => { if (e.target.tagName === 'INPUT' || e.altKey || e.ctrlKey || e.metaKey) return; const n = +e.key; if (n >= 1 && n <= opts.length) pick(step)(opts[n - 1][0]) }
    addEventListener('keydown', h); return () => removeEventListener('keydown', h)
  }, [step])

  const finish = (email) => {
    const pf = profile(a)
    const entries = day.map((d) => ({ meal: TO_PROG[d.r.m], food: d.r.n, grams: 100 * d.por, p: d.r.p, c: d.r.c, l: d.r.l, rid: d.r.id, por: d.por }))
    const welcome = plan === 'coaching' ? `Salut ${a.prenom}, c’est Myfit. J’ai reçu ta fiche : ${fmt(cal.k)} kcal par jour, ${a.repas} repas. Ta journée est prête dans Programme. Écris-moi ici si une recette ne te va pas.` : null
    subscribe({ ...pf, prenom: a.prenom.trim(), plan, email, cible: a.cible }, entries, welcome)
    next()
  }

  const R = (t) => <h1 ref={head} tabIndex={-1} className="f-q">{t}</h1>
  const Sub = ({ k }) => Q[k]?.sub ? <p className="f-sub">{Q[k].sub}</p> : null
  const delta = a.cible != null ? a.cible - a.poids : 0
  const cibleOk = a.objectif === 'masse' ? delta > 0 : delta < 0
  const nMatch = a.exclus.length ? matching(a).all.length : null

  let body
  switch (step) {
    case 'intro': body = (
      <div className="f-intro">
        <h1 ref={head} tabIndex={-1} className="f-q big">Ton programme, construit pour toi en deux minutes.</h1>
        <p className="f-sub">Je te pose quelques questions sur ton objectif, ton rythme et tes goûts. À la fin, tu sais combien manger chaque jour, et tu vois ta première journée de repas.</p>
        <div className="f-ctas">
          <button type="button" className="btn lg" onClick={() => { setVoice(true); next() }}><Icon name="voice" size={20} />Je commence avec la voix</button>
          <button type="button" className="btn ghost lg" onClick={() => { setVoice(false); next() }}>Je préfère lire</button>
        </div>
        <p className="by"><img src="/myfit.jpg" alt="" width="40" height="40" /><span>Questionnaire conçu par <b>Myfit</b>, coach nutrition et sport.</span></p>
      </div>
    ); break
    case 'prenom': body = (
      <form onSubmit={(e) => { e.preventDefault(); if (a.prenom.trim()) next() }}>
        {R(Q.prenom.q(a))}<Sub k="prenom" />
        <label className="sr" htmlFor="f-prenom">Ton prénom</label>
        <input id="f-prenom" className="f-input" autoComplete="given-name" autoCapitalize="words" maxLength={30} value={a.prenom} onChange={(e) => up({ prenom: e.target.value.replace(/^\s+/, '') })} placeholder="Ton prénom" autoFocus />
        <button type="submit" className="btn lg f-next" disabled={!a.prenom.trim()}>Je continue</button>
      </form>
    ); break
    case 'objectif': body = <>{R(Q.objectif.q(a))}<Sub k="objectif" /><Choice options={OBJECTIFS} value={a.objectif} onPick={pick('objectif')} /></>; break
    case 'r-objectif': case 'r-essai': body = (
      <div className="f-react">
        <p className="react-who"><Wave on={talk} /><span>{step === 'r-objectif' ? 'Ton objectif' : 'Ton parcours'}</span></p>
        <h1 ref={head} tabIndex={-1} className="f-say">{step === 'r-objectif' ? R_OBJECTIF[a.objectif] : R_ESSAI[a.essai]}</h1>
        <button type="button" className="btn lg f-next" onClick={next}>Je continue</button>
      </div>
    ); break
    case 'sexe': body = <>{R(Q.sexe.q(a))}<Sub k="sexe" /><Choice cols options={[['F', 'Une femme', '', 'femme'], ['H', 'Un homme', '', 'homme']]} value={a.sexe} onPick={pick('sexe')} /></>; break
    case 'age': body = <>{R(Q.age.q(a))}<Sub k="age" /><Choice options={AGES.map(([v, t]) => [v, t])} value={a.age} onPick={pick('age')} /></>; break
    case 'mesures': body = (
      <>{R(Q.mesures.q(a))}<Sub k="mesures" />
        <div className="dials"><Dial label="Taille" unit="cm" value={a.taille} min={140} max={210} onChange={(v) => up({ taille: v })} /><Dial label="Poids" unit="kg" value={a.poids} min={40} max={180} step={0.5} onChange={(v) => up({ poids: v })} /></div>
        <button type="button" className="btn lg f-next" onClick={() => { if (a.cible == null || a.objectif === 'maintien') up({ cible: a.objectif === 'masse' ? a.poids + 4 : a.objectif === 'perte' ? Math.round(a.poids * 0.92) : null }); next() }}>Je continue</button>
      </>
    ); break
    case 'cible': body = (
      <>{R(Q.cible.q(a))}<Sub k="cible" />
        <div className="dials one"><Dial label="Poids visé" unit="kg" value={a.cible ?? a.poids} min={40} max={180} step={0.5} onChange={(v) => up({ cible: v })} /></div>
        <p className={'f-delta' + (cibleOk ? '' : ' err')} aria-live="polite">{cibleOk ? `Soit ${kg(Math.abs(delta))} à ${a.objectif === 'masse' ? 'prendre' : 'perdre'}.` : a.objectif === 'masse' ? 'Pour une prise de muscle, vise un poids au-dessus de ton poids actuel.' : 'Pour perdre du gras, vise un poids en dessous de ton poids actuel.'}</p>
        <button type="button" className="btn lg f-next" disabled={!cibleOk} onClick={next}>Je continue</button>
      </>
    ); break
    case 'activite': body = <>{R(Q.activite.q(a))}<Sub k="activite" /><Choice options={ACTIVITES} value={a.activite} onPick={pick('activite')} /></>; break
    case 'freins': body = (
      <>{R(Q.freins.q(a))}<Sub k="freins" /><Multi options={FREINS} value={a.freins} onChange={(v) => up({ freins: v })} />
        <button type="button" className="btn lg f-next" disabled={!a.freins.length} onClick={next}>Je continue</button></>
    ); break
    case 'r-freins': body = (
      <div className="f-react">
        <p className="react-who"><Wave on={talk} /><span>Ce qui change pour toi</span></p>
        <h1 ref={head} tabIndex={-1} className="f-say sm">{R_FREINS.say}</h1>
        <ul className="said">{FREINS.filter(([k]) => a.freins.includes(k)).map(([k, t, ans, ic]) => <li key={k}><QIcon name={ic} size={36} /><div><b>« {t} »</b><span>{ans}</span></div></li>)}</ul>
        <button type="button" className="btn lg f-next" onClick={next}>Je continue</button>
      </div>
    ); break
    case 'temps': body = <>{R(Q.temps.q(a))}<Sub k="temps" /><Choice options={TEMPS} value={a.temps} onPick={pick('temps')} /></>; break
    case 'repas': body = <>{R(Q.repas.q(a))}<Sub k="repas" /><Choice cols options={REPAS.map(([v, t, s]) => [v, t, s, null, +v])} value={a.repas} onPick={pick('repas')} /></>; break
    case 'exclus': body = (
      <>{R(Q.exclus.q(a))}<Sub k="exclus" /><Multi options={EXCLUS.map(([v, t, ic]) => [v, t, '', ic])} value={a.exclus} none="rien" onChange={(v) => up({ exclus: v })} />
        <p className="f-delta" aria-live="polite">{nMatch !== null ? <><b className="num">{nMatch}</b> recettes te correspondent.</> : ' '}</p>
        <button type="button" className="btn lg f-next" disabled={!a.exclus.length} onClick={next}>Je continue</button></>
    ); break
    case 'essai': body = <>{R(Q.essai.q(a))}<Sub k="essai" /><Choice options={ESSAIS} value={a.essai} onPick={pick('essai')} /></>; break
    case 'load': body = <Loading a={a} onDone={next} />; break
    case 'result': body = <Result a={a} cal={cal} day={day} onNext={next} />; break
    case 'pricing': body = <Pricing a={a} onPick={(p) => { setPlan(p); next() }} />; break
    case 'pay': body = <Pay a={a} plan={plan} setPlan={setPlan} onDone={finish} />; break
    case 'done': body = (
      <div className="f-done">
        <span className="done-ic"><Icon name="check" size={34} /></span>
        <h1 ref={head} tabIndex={-1} className="f-q big">Bienvenue, {a.prenom}.</h1>
        <p className="f-sub">Ta formule {planById(plan).n} est active. Ta première journée est déjà dans ton programme{plan === 'coaching' ? ', et Myfit t’a laissé un message' : ''}.</p>
        <a className="btn lg" href="#/client">J’ouvre mon app</a>
      </div>
    ); break
  }

  const wide = ['load', 'result', 'pricing', 'pay', 'done'].includes(step)
  // Les écrans qui gèrent leur titre eux-mêmes
  useEffect(() => { if (wide) document.querySelector('.f-main h1')?.focus({ preventScroll: true }) }, [step])

  return (
    <div className={'funnel' + (wide ? ' wide' : '')}>
      <header className="f-top">
        <a href="#/" aria-label="Nutri-Sport, je quitte et reviens à l’accueil" className="f-logo"><Logo small /></a>
        {i > 0 && step !== 'done' && step !== 'load' ? <button type="button" className="f-back" onClick={back} aria-label="Question précédente"><Icon name="back" size={20} /></button> : <span className="f-back ph" />}
        <div className="f-prog" role="progressbar" aria-label="Avancement" aria-valuemin={0} aria-valuemax={qn.length} aria-valuenow={qi >= 0 ? qi + 1 : step === 'intro' ? 0 : qn.length}>
          <i style={{ width: (qi >= 0 ? (qi + 1) / qn.length : step === 'intro' ? 0 : 1) * 100 + '%' }} />
        </div>
        <button type="button" className={'f-voice' + (voice ? ' on' : '')} aria-pressed={voice} onClick={toggleVoice}>
          {voice ? <Wave on={talk} /> : <Icon name="mute" size={18} />}<span className="f-vt">{voice ? 'Voix activée' : 'Voix coupée'}</span>
        </button>
      </header>
      <main id="main" className="f-main">
        <div className={'f-body' + (wide ? '' : ' split')}>
          <div className={'f-step ' + (dir > 0 ? 'fwd' : 'bwd')} key={step}>{body}</div>
          {!wide && step !== 'intro' && <Live a={a} />}
          {step === 'intro' && <div className="f-phone intro-phone" aria-hidden="true"><div className="hp"><IPhone screenClass="live"><div className="hp-top"><Logo small /><span className="av">?</span></div><p className="hp-date">Ton programme</p><p className="hp-hello">Salut</p><div className="hp-card"><div className="lv-wait"><span className="ring-ph" /><p>Tes calories apparaissent ici dès que j’ai ton profil.</p></div></div></IPhone></div></div>}
        </div>
      </main>
    </div>
  )
}

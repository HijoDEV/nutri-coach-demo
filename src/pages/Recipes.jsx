import { useMemo, useState } from 'react'
import { Icon } from '../icons'
import { nz, DAYS } from '../lib/nutrition'
import { useStore, TODAY } from '../store'
import { RECIPES, MEAL_LABEL, MEAL_ORDER, GOALS, TO_PROG, ingredient, ingPhoto, recipePhotos } from '../lib/recipes'
import { FoodImg, Segmented, fmt, mealName } from '../ui'

// Pile de photos des ingrédients principaux
export function Stack({ r, size = 44 }) {
  return <span className="stack-ph" aria-hidden="true">{recipePhotos(r).map((f) => <FoodImg key={f} n={f} size={size} />)}</span>
}

export function RecipeCard({ r, onOpen }) {
  return (
    <button type="button" className="rc" onClick={() => onOpen(r)}>
      <Stack r={r} />
      <span className="rc-t"><b>{r.n}</b><small>{MEAL_LABEL[r.m]} · {r.t} min</small></span>
      <span className="rc-k"><b className="num">{r.k}</b><small>kcal</small></span>
      <span className="rc-m"><i>P <b>{r.p}</b></i><i>G <b>{r.c}</b></i><i>L <b>{r.l}</b></i></span>
    </button>
  )
}

function Detail({ r, cid, onBack }) {
  const { addEntry } = useStore()
  const [por, setPor] = useState(1), [day, setDay] = useState(TODAY), [cook, setCook] = useState(-1), [done, setDone] = useState('')
  const add = () => {
    addEntry(cid, { weekday: day, meal: TO_PROG[r.m], food: r.n, grams: 100 * por, p: r.p, c: r.c, l: r.l, rid: r.id, por })
    setDone(`C’est ajouté à « ${mealName(TO_PROG[r.m])} », ${DAYS[day].toLowerCase()}.`)
  }
  if (cook >= 0) return (
    <div className="cook">
      <div className="cook-h"><button type="button" className="icon-btn" aria-label="Quitter le mode cuisine" onClick={() => setCook(-1)}><Icon name="x" size={20} /></button><span className="mu small">Étape {cook + 1} sur {r.s.length}</span></div>
      <div className="cook-bar"><i style={{ width: ((cook + 1) / r.s.length) * 100 + '%' }} /></div>
      <p className="cook-s" aria-live="polite">{r.s[cook]}</p>
      <div className="cook-nav">
        <button type="button" className="btn ghost" disabled={cook === 0} onClick={() => setCook(cook - 1)}>Étape précédente</button>
        <button type="button" className="btn" onClick={() => setCook(cook < r.s.length - 1 ? cook + 1 : -1)}>{cook < r.s.length - 1 ? 'Étape suivante' : 'J’ai terminé'}</button>
      </div>
    </div>
  )
  return (
    <div className="rd">
      <button type="button" className="link" onClick={onBack}><Icon name="back" size={16} />Toutes les recettes</button>
      <div className="rd-ph"><Stack r={r} size={64} /></div>
      <h1 className="pg-t">{r.n}</h1>
      <p className="mu small">{MEAL_LABEL[r.m]} · {r.t} min · {r.s.length} étapes</p>
      <section className="card">
        <div className="rd-k"><b className="num">{fmt(r.k * por)}</b><span>kcal</span>
          <div className="por" role="group" aria-label="Nombre de portions">
            <button type="button" className="icon-btn sm" aria-label="Une portion de moins" disabled={por <= 1} onClick={() => setPor(por - 1)}><Icon name="minus" size={16} /></button>
            <span aria-live="polite">{por} portion{por > 1 ? 's' : ''}</span>
            <button type="button" className="icon-btn sm" aria-label="Une portion de plus" disabled={por >= 6} onClick={() => setPor(por + 1)}><Icon name="plus" size={16} /></button>
          </div>
        </div>
        <dl className="kv3"><div><dt>Protéines</dt><dd>{r.p * por} g</dd></div><div><dt>Glucides</dt><dd>{r.c * por} g</dd></div><div><dt>Lipides</dt><dd>{r.l * por} g</dd></div></dl>
      </section>
      <section className="card">
        <div className="card-h"><h3>Ingrédients</h3></div>
        <ul className="ing">{r.i.map((x) => { const g = ingredient(x, por), f = ingPhoto(x); return <li key={x}>{f ? <FoodImg n={f} size={36} /> : <span className="ing-dot" />}<span className="grow">{g.label}</span><b>{g.q}</b></li> })}</ul>
      </section>
      <section className="card">
        <div className="card-h"><h3>Préparation</h3><button type="button" className="btn ghost sm" onClick={() => setCook(0)}><Icon name="play" size={14} />Je cuisine</button></div>
        <ol className="steps">{r.s.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>
      <section className="card">
        <div className="card-h"><h3>Dans mon programme</h3></div>
        <label className="fld"><span>Jour</span><select value={day} onChange={(e) => { setDay(+e.target.value); setDone('') }}>{DAYS.map((d, i) => <option key={d} value={i}>{d}{i === TODAY ? ' (aujourd’hui)' : ''}</option>)}</select></label>
        <button type="button" className="btn block" onClick={add}><Icon name="plus" size={18} />Je l’ajoute à mon {mealName(TO_PROG[r.m]).toLowerCase()}</button>
        {done && <p className="ok-msg" role="status"><Icon name="check" size={16} />{done}</p>}
      </section>
    </div>
  )
}

export default function Recettes({ c }) {
  const [g, setG] = useState(c.objectif === 'surplus' ? 'masse' : 'perte'), [m, setM] = useState('all'), [q, setQ] = useState(''), [lim, setLim] = useState(20), [cur, setCur] = useState(null)
  const list = useMemo(() => RECIPES.filter((r) => r.g === g && (m === 'all' || r.m === m) && (!q || nz(r.n).includes(nz(q)))), [g, m, q])
  const open = (r) => { setCur(r); document.querySelector('.app-main')?.scrollTo({ top: 0 }) }
  if (cur) return <Detail r={cur} cid={c.id} onBack={() => setCur(null)} />
  return (
    <>
      <h1 className="pg-t">Recettes</h1>
      <Segmented label="Objectif" value={g} onChange={(v) => { setG(v); setLim(20) }} options={GOALS} />
      <div className="chips" role="group" aria-label="Repas">
        {[['all', 'Tous'], ...MEAL_ORDER.map((k) => [k, MEAL_LABEL[k]])].map(([k, n]) => <button type="button" key={k} className={'chip' + (m === k ? ' on' : '')} aria-pressed={m === k} onClick={() => { setM(k); setLim(20) }}>{n}</button>)}
      </div>
      <label className="field search"><span className="sr">Je cherche une recette</span><Icon name="search" size={18} /><input placeholder="Je cherche une recette" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      <p className="mu small" aria-live="polite">{list.length} recette{list.length > 1 ? 's' : ''}</p>
      <div className="rc-list">{list.slice(0, lim).map((r) => <RecipeCard key={r.id} r={r} onOpen={open} />)}</div>
      {list.length > lim && <button type="button" className="btn ghost block" onClick={() => setLim(lim + 20)}>J’en vois plus</button>}
    </>
  )
}

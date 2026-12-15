// Types de réponses du parcours : réglette, carrousel, curseur à crans, cartes à glisser, journée type, photos.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Icon } from '../icons'
import { QIcon } from './icons'
import { sfx } from './sfx'
import { fmt } from '../ui'
import { SLOTS, SLOT_LABEL, SLOT_TIME } from './plan'
import PHOTOS from '../lib/photos.json'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* Réglette : on fait glisser une règle graduée sous une aiguille */
export function Ruler({ label, unit, value, min, max, step = 1, major = 10, onChange }) {
  const ref = useRef(), PX = 12, n = Math.round((max - min) / step), last = useRef(value), [half, setHalf] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current, h = el.clientWidth / 2
    setHalf(h)
    requestAnimationFrame(() => { el.scrollLeft = ((value - min) / step) * PX })
  }, [])
  const onScroll = () => {
    const k = Math.round(ref.current.scrollLeft / PX), v = +(min + Math.min(n, Math.max(0, k)) * step).toFixed(1)
    if (v !== last.current) { last.current = v; sfx.tick(); onChange(v) }
  }
  const go = (v) => { v = Math.min(max, Math.max(min, v)); ref.current.scrollTo({ left: ((v - min) / step) * PX, behavior: reduced() ? 'auto' : 'smooth' }) }
  const key = (e) => {
    const d = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step, PageDown: -major * step, PageUp: major * step }[e.key]
    if (d) { e.preventDefault(); go(value + d) }
  }
  return (
    <div className="ruler glass">
      <div className="ru-top">
        <span>{label}</span>
        <output className="num">{fmt(value, value % 1 ? 1 : 0)}<small>{unit}</small></output>
      </div>
      <div className="ru-wrap">
        <div className="ru-track" ref={ref} onScroll={onScroll} tabIndex={0} role="slider" aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-valuetext={`${fmt(value, 1)} ${unit}`} onKeyDown={key}>
          <div className="ru-ticks" style={{ paddingInline: Math.max(0, half - PX / 2) }}>
            {Array.from({ length: n + 1 }, (_, k) => {
              const big = k % major === 0, v = min + k * step
              return <i key={k} className={big ? 'big' : k % (major / 2) === 0 ? 'mid' : ''}>{big && <b>{fmt(v)}</b>}</i>
            })}
          </div>
        </div>
        <span className="ru-needle" aria-hidden="true" />
      </div>
      <div className="ru-btns">
        <button type="button" onClick={() => go(value - step)} aria-label={`${label} : moins`}><Icon name="minus" size={18} /></button>
        <button type="button" onClick={() => go(value + step)} aria-label={`${label} : plus`}><Icon name="plus" size={18} /></button>
      </div>
    </div>
  )
}

/* Carrousel : on fait défiler des cartes, on touche la sienne */
export function Carousel({ options, value, onPick, label }) {
  const ref = useRef()
  useEffect(() => { const i = Math.max(0, options.findIndex((o) => o[0] === value)); ref.current?.children[i]?.scrollIntoView({ inline: 'center', block: 'nearest' }) }, [])
  return (
    <div className="car" ref={ref} role="radiogroup" aria-label={label}>
      {options.map(([v, big, small], k) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} className={'car-c glass' + (value === v ? ' on' : '')} onClick={() => onPick(v)} style={{ '--i': k }}>
          <b className="num">{big}</b><span>{small}</span>
          <span className="opt-ok" aria-hidden="true"><Icon name="check" size={16} /></span>
        </button>
      ))}
    </div>
  )
}

/* Curseur à crans : l'illustration change avec la position */
export function StopSlider({ stops, value, onChange, label }) {
  const i = Math.max(0, stops.findIndex((s) => s[0] === value)), cur = stops[i]
  return (
    <div className="stops">
      <div className="st-card glass" key={cur[0]}>
        <span className="st-ic"><QIcon name={cur[3]} size={56} /></span>
        <div><b>{cur[1]}</b><span>{cur[2]}</span></div>
        <span className="st-bars" aria-hidden="true">{stops.map((_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</span>
      </div>
      <input className="st-range" type="range" min={0} max={stops.length - 1} step={1} value={i} aria-label={label} aria-valuetext={cur[1]}
        onChange={(e) => { sfx.toggle(); onChange(stops[+e.target.value][0]) }} style={{ '--p': (i / (stops.length - 1)) * 100 + '%' }} />
      <div className="st-labels" aria-hidden="true">{stops.map((s, k) => <button type="button" tabIndex={-1} key={s[0]} className={k === i ? 'on' : ''} onClick={() => { sfx.toggle(); onChange(s[0]) }}>{s[4]}</button>)}</div>
    </div>
  )
}

/* Cartes à glisser : à droite « c'est moi », à gauche « pas moi » */
export function SwipeDeck({ items, onDone }) {
  const [i, setI] = useState(0), [dx, setDx] = useState(0), [fly, setFly] = useState(0)
  const picks = useRef([]), start = useRef(null)
  const decide = (yes) => {
    if (fly || i >= items.length) return
    yes ? sfx.select() : sfx.untoggle()
    if (yes) picks.current.push(items[i][0])
    setFly(yes ? 1 : -1)
    setTimeout(() => {
      setFly(0); setDx(0)
      if (i + 1 >= items.length) onDone(picks.current); else setI(i + 1)
    }, reduced() ? 0 : 280)
  }
  const down = (e) => { if (fly) return; start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (start.current != null) setDx(e.clientX - start.current) }
  const up = () => { if (start.current == null) return; start.current = null; if (dx > 90) decide(true); else if (dx < -90) decide(false); else setDx(0) }
  useEffect(() => {
    const h = (e) => { if (e.key === 'ArrowRight') decide(true); if (e.key === 'ArrowLeft') decide(false) }
    addEventListener('keydown', h); return () => removeEventListener('keydown', h)
  })
  const it = items[i], nx = items[i + 1]
  const x = fly ? fly * 520 : dx
  return (
    <div className="deck">
      <div className="deck-stage">
        {nx && <div className="deck-card glass back" aria-hidden="true"><span className="deck-ic"><QIcon name={nx[3]} size={64} /></span><b>{nx[1]}</b></div>}
        {it && (
          <div className={'deck-card glass' + (start.current != null ? ' drag' : '')} key={it[0]} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            style={{ transform: `translateX(${x}px) rotate(${x / 18}deg)`, transition: start.current != null ? 'none' : undefined }}>
            <span className="stamp yes" style={{ opacity: Math.max(0, Math.min(1, x / 90)) }}>C’est moi</span>
            <span className="stamp no" style={{ opacity: Math.max(0, Math.min(1, -x / 90)) }}>Pas moi</span>
            <span className="deck-ic"><QIcon name={it[3]} size={64} /></span>
            <b aria-live="polite">{it[1]}</b>
            <small>{i + 1} sur {items.length}</small>
          </div>
        )}
      </div>
      <div className="deck-btns">
        <button type="button" className="deck-b no" onClick={() => decide(false)}><Icon name="x" size={22} />Pas moi</button>
        <button type="button" className="deck-b yes" onClick={() => decide(true)}><Icon name="check" size={22} />C’est moi</button>
      </div>
    </div>
  )
}

/* Journée type : on ajoute ou retire des repas sur une ligne de temps */
export function DayBuilder({ n, onChange }) {
  const set = (v) => { if (v < 3 || v > 6) { sfx.error(); return } ; v > n ? sfx.toggle() : sfx.untoggle(); onChange(v) }
  const slots = SLOTS[n]
  return (
    <div className="dayb glass">
      <div className="db-head">
        <button type="button" className="db-b" onClick={() => set(n - 1)} aria-label="Un repas de moins" disabled={n <= 3}><Icon name="minus" size={22} /></button>
        <p aria-live="polite"><b className="num">{n}</b><span>repas par jour</span></p>
        <button type="button" className="db-b" onClick={() => set(n + 1)} aria-label="Un repas de plus" disabled={n >= 6}><Icon name="plus" size={22} /></button>
      </div>
      <ol className="db-line">
        {['pd', 'co', 'de', 'co2', 'di', 'cl'].map((k) => {
          const on = slots.includes(k)
          return (
            <li key={k} className={on ? 'on' : ''} aria-hidden={!on}>
              <span className="db-t">{SLOT_TIME[k]}</span>
              <span className="db-dot" />
              <span className="db-n">{SLOT_LABEL[k]}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* Photos à toucher : ce que tu ne manges pas */
export const PH = { viande: 'Poulet filet cuit', poisson: 'Saumon cuit', lait: 'Fromage blanc 0 %', gluten: 'Pain complet' }
export function PhotoToggles({ options, value, onChange, none, onNone }) {
  const tog = (v) => {
    if (v === none) { sfx.select(); onChange([v]); onNone?.(); return }
    const x = value.filter((y) => y !== none), had = x.includes(v)
    had ? sfx.untoggle() : sfx.toggle()
    onChange(had ? x.filter((y) => y !== v) : [...x, v])
  }
  return (
    <div className="ptog">
      {options.filter(([v]) => v !== none).map(([v, t]) => {
        const on = value.includes(v), p = PHOTOS[PH[v]]
        return (
          <button key={v} type="button" aria-pressed={on} className={'pt glass' + (on ? ' on' : '')} onClick={() => tog(v)}>
            {p && <img src={`/food/${p.f}.webp`} alt="" width="240" height="240" loading="lazy" />}
            <span className="pt-x" aria-hidden="true"><Icon name="x" size={18} /></span>
            <b>{on ? 'Sans ' + t.replace(/^(La |Le |Les )/, '').toLowerCase() : t}</b>
          </button>
        )
      })}
      {options.filter(([v]) => v === none).map(([v, t, ic]) => (
        <button key={v} type="button" aria-pressed={value.includes(v)} className={'pt-all glass' + (value.includes(v) ? ' on' : '')} onClick={() => tog(v)}>
          <span className="opt-ic"><QIcon name={ic} size={30} /></span><b>{t}</b><span className="opt-ok" aria-hidden="true"><Icon name="check" size={16} /></span>
        </button>
      ))}
    </div>
  )
}

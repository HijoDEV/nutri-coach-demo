// Icônes du parcours, dessinées une par une sur une grille 40 px.
// Trait encre 2 px ; `.a` = aplat rouge clair, `.r` = détail rouge.
const pie = (f) => {
  if (f >= 1) return <circle className="red" cx="20" cy="23" r="10" />
  const a = f * 2 * Math.PI, x = 20 + 10 * Math.sin(a), y = 23 - 10 * Math.cos(a)
  return <path className="red" d={`M20 23V13A10 10 0 ${f > 0.5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`} />
}
const timer = (f) => <>{pie(f)}<circle cx="20" cy="23" r="12" /><path d="M16.5 5.5h7M20 5.5V11M30 11.5l2-2" /></>

const I = {
  belt: <><rect className="red" x="4" y="15" width="32" height="10" rx="3" /><rect x="4" y="15" width="32" height="10" rx="3" /><rect x="13" y="11.5" width="11" height="17" rx="3" fill="var(--surface)" /><path d="M18.5 16v8" /><circle className="dot" cx="29" cy="20" r="1.1" /><circle className="dot" cx="33" cy="20" r="1.1" /><path className="r" d="M8.5 9.5 11 12M8.5 30.5 11 28" /></>,
  dumbbell: <><path d="M14 20h12M3.5 20H6M34 20h2.5" /><rect className="red" x="6" y="11" width="5" height="18" rx="1.6" /><rect className="red" x="29" y="11" width="5" height="18" rx="1.6" /><rect x="6" y="11" width="5" height="18" rx="1.6" /><rect x="29" y="11" width="5" height="18" rx="1.6" /><rect x="11" y="14" width="3" height="12" rx="1" /><rect x="26" y="14" width="3" height="12" rx="1" /></>,
  balance: <><path d="M20 9v23M13 32.5h14M7 13.5h26" /><circle cx="20" cy="9" r="2" /><path d="M7 13.5 3.5 23M7 13.5l3.5 9.5M33 13.5 29.5 23M33 13.5l3.5 9.5" /><path className="red" d="M3 23h8a4 4 0 0 1-8 0ZM29 23h8a4 4 0 0 1-8 0Z" /><path d="M3 23h8a4 4 0 0 1-8 0ZM29 23h8a4 4 0 0 1-8 0Z" /></>,
  femme: <><circle className="red" cx="20" cy="15" r="8" /><circle cx="20" cy="15" r="8" /><path d="M20 23v11M15.5 29.5h9" /></>,
  homme: <><circle className="red" cx="17" cy="23" r="8" /><circle cx="17" cy="23" r="8" /><path d="M22.7 17.3 32 8M25 8h7v7" /></>,
  couch: <><path d="M8 20v-4.5A3.5 3.5 0 0 1 11.5 12h17a3.5 3.5 0 0 1 3.5 3.5V20" /><rect className="red" x="10" y="21" width="20" height="7" rx="1.5" /><rect x="4" y="19" width="6" height="10" rx="2.5" /><rect x="30" y="19" width="6" height="10" rx="2.5" /><path d="M10 28h20M7 29v3.5M33 29v3.5" /></>,
  sneaker: <><path className="red" d="M4.5 27h31v2.5a2 2 0 0 1-2 2h-27a2 2 0 0 1-2-2Z" /><path d="M4.5 27V15.5l7.5-1.5 4 5h5.5c6 0 11 2.5 13.5 8" /><path d="M4.5 27h31v2.5a2 2 0 0 1-2 2h-27a2 2 0 0 1-2-2Z" /><path className="r" d="m13.5 18.5 2.5-1.5M15.5 21.5l2.5-1.5" /></>,
  kettlebell: <><path d="M13.5 17.5v-4a6.5 6.5 0 0 1 13 0v4" /><circle className="red" cx="20" cy="25" r="9.5" /><circle cx="20" cy="25" r="9.5" /><path className="hl" d="M15.5 24a4.5 4.5 0 0 1 3-3.5" /></>,
  bolt: <><path className="red" d="M23 4 10 22.5h8.5L16 36l14-19.5h-8.5Z" /><path d="M23 4 10 22.5h8.5L16 36l14-19.5h-8.5Z" /></>,
  plateQ: <><circle cx="20" cy="20" r="14" /><circle className="red" cx="20" cy="20" r="9" /><path className="w" d="M16.8 17.4a3.3 3.3 0 1 1 4.9 2.9c-1.1.6-1.7 1.3-1.7 2.6" /><circle cx="20" cy="26.5" r="1.2" fill="#fff" stroke="none" /></>,
  loop: <><circle className="red" cx="20" cy="20" r="6" /><circle cx="20" cy="20" r="6" /><path d="M32.5 16A13 13 0 0 0 8.4 14" /><path d="M7.5 24a13 13 0 0 0 24.1 2" /><path className="r" d="M8 8.5v5.8h5.8M32 31.5v-5.8h-5.8" /></>,
  moon: <><path className="red" d="M27 7.5a13 13 0 1 0 6 19A11 11 0 0 1 27 7.5Z" /><path d="M27 7.5a13 13 0 1 0 6 19A11 11 0 0 1 27 7.5Z" /><path className="r" d="M32 7v4M30 9h4M35 15v2.6M33.7 16.3h2.6" /></>,
  hourglass: <><path d="M11 5.5h18M11 34.5h18" /><path d="M13 5.5c0 8 14 8.5 14 14.5S13 26.5 13 34.5M27 5.5c0 8-14 8.5-14 14.5s14 6.5 14 14.5" /><path className="red" d="M15 32.5 20 26.5l5 6Z" /><path className="a" d="M16 8c1.5 3.5 6.5 5 8 0Z" /><path className="r" d="M20 21.5v3" /></>,
  cutlery: <><path d="M10 5.5v8a3.5 3.5 0 0 0 7 0v-8M13.5 5.5v29" /><ellipse className="red" cx="27" cy="12" rx="4.5" ry="6.5" /><ellipse cx="27" cy="12" rx="4.5" ry="6.5" /><path d="M27 18.5v16" /></>,
  battery: <><rect x="4.5" y="12" width="28" height="16" rx="3.5" /><path d="M35.5 17v6" /><rect className="red" x="8" y="15.5" width="5" height="9" rx="1.2" /><path className="r" d="M23 15.5l-4 5h5l-4 5" /></>,
  timer1: timer(0.25), timer2: timer(0.5), timer4: timer(1),
  steak: <><path className="a" d="M8 15c0-6 9-9 17-7 8.5 2.2 10 12.5 4.8 17.4C26 29 22.5 33.5 15.5 32.5 9 31.5 8.5 25 10.5 21 8.5 19.2 8 17 8 15Z" /><path d="M8 15c0-6 9-9 17-7 8.5 2.2 10 12.5 4.8 17.4C26 29 22.5 33.5 15.5 32.5 9 31.5 8.5 25 10.5 21 8.5 19.2 8 17 8 15Z" /><circle cx="22.5" cy="17" r="3.5" fill="var(--surface)" /></>,
  fish: <><path className="a" d="M5 20c5-8 16.5-9.5 24-0 -7.5 9.5-19 8-24 0Z" /><path d="M5 20c5-8 16.5-9.5 24 0-7.5 9.5-19 8-24 0Z" /><path d="M29 20l6.5-6.5v13Z" /><circle className="dot" cx="11.5" cy="18.5" r="1.2" /><path className="r" d="M18 15.5c1.5 3 1.5 6 0 9" /></>,
  milk: <><path d="M12 14.5 16 8h8l4 6.5V33a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 12 33Z" /><path d="M12 14.5h16M17 8V4.5h6V8" /><path className="red" d="M15.5 21h9v7.5h-9z" /><path d="M15.5 21h9v7.5h-9z" /></>,
  wheat: <><path d="M20 35V6" /><g className="a"><path d="M20 13c-4.5-.5-7-3.5-7-7 3.5 0 7 2.5 7 7ZM20 13c4.5-.5 7-3.5 7-7-3.5 0-7 2.5-7 7ZM20 20c-4.5-.5-7-3.5-7-7 3.5 0 7 2.5 7 7ZM20 20c4.5-.5 7-3.5 7-7-3.5 0-7 2.5-7 7ZM20 27c-4.5-.5-7-3.5-7-7 3.5 0 7 2.5 7 7ZM20 27c4.5-.5 7-3.5 7-7-3.5 0-7 2.5-7 7Z" /></g><path d="M20 13c-4.5-.5-7-3.5-7-7 3.5 0 7 2.5 7 7ZM20 13c4.5-.5 7-3.5 7-7-3.5 0-7 2.5-7 7ZM20 20c-4.5-.5-7-3.5-7-7 3.5 0 7 2.5 7 7ZM20 20c4.5-.5 7-3.5 7-7-3.5 0-7 2.5-7 7ZM20 27c-4.5-.5-7-3.5-7-7 3.5 0 7 2.5 7 7ZM20 27c4.5-.5 7-3.5 7-7-3.5 0-7 2.5-7 7Z" /></>,
  plateOk: <><circle cx="20" cy="20" r="14" /><circle className="red" cx="20" cy="20" r="9" /><path className="w" d="m15.5 20.5 3 3 6-6.5" /></>,
  sprout: <><path d="M20 34V19" /><path className="a" d="M20 23c0-6.5-5.5-10-12-9.5 0 6.5 5 9.5 12 9.5Z" /><path d="M20 23c0-6.5-5.5-10-12-9.5 0 6.5 5 9.5 12 9.5Z" /><path className="red" d="M20 19c0-6.5 5.5-10.5 12-10 0 6.5-5 10-12 10Z" /><path d="M20 19c0-6.5 5.5-10.5 12-10 0 6.5-5 10-12 10Z" /><path d="M12 34.5h16" /></>,
  phoneList: <><rect x="11.5" y="4.5" width="17" height="31" rx="4" /><rect className="a" x="14.5" y="9" width="11" height="21" rx="1.5" /><path d="M17 14h6M17 19h6M17 24h3.5" /><path d="M18 32.5h4" /></>,
  lock: <><path d="M14 18v-4a6 6 0 0 1 12 0v4" /><rect className="red" x="9.5" y="18" width="21" height="16" rx="3.5" /><rect x="9.5" y="18" width="21" height="16" rx="3.5" /><circle cx="20" cy="24.5" r="1.8" fill="#fff" /><path d="M20 26.3v3" /></>,
  ruler: <><rect className="a" x="3.5" y="13" width="33" height="14" rx="3" /><rect x="3.5" y="13" width="33" height="14" rx="3" /><path d="M9 13v5M14 13v3.5M24 13v3.5M29 13v5" /><path className="r" d="M19 13v7" /><circle className="red" cx="19" cy="22.5" r="1.6" /></>,
  profile: <><rect x="5" y="8" width="30" height="24" rx="4" /><circle className="red" cx="14.5" cy="18" r="4" /><path className="a" d="M8.5 28.5a6 6 0 0 1 12 0Z" /><path d="M8.5 28.5a6 6 0 0 1 12 0M24 16h6.5M24 21h6.5M24 26h4" /></>,
  target: <><circle cx="18" cy="22" r="12.5" /><circle className="a" cx="18" cy="22" r="7.5" /><circle cx="18" cy="22" r="7.5" /><circle className="red" cx="18" cy="22" r="3" /><path d="M18 22 33 7" /><path className="r" d="M27.5 6.5h6v6" /></>,
  whistle: <><circle className="red" cx="15" cy="24" r="8.5" /><path d="M23.5 24A8.5 8.5 0 1 1 15 15.5h19.5V22H24" /><circle cx="15" cy="24" r="2.5" fill="#fff" /><path className="r" d="M34.5 15.5c1.5-4 0-8-4-9.5" /></>,
}
export const meals = (n) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return [20 + 11.5 * Math.cos(a), 20 + 11.5 * Math.sin(a)] })
  return <><circle cx="20" cy="20" r="3.2" className="red" />{pts.map(([x, y], i) => <g key={i}><circle className="a" cx={x} cy={y} r="4.2" /><circle cx={x} cy={y} r="4.2" /></g>)}</>
}

// Dégradés partagés, posés une fois dans la page
export function QDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="qg-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a45" /><stop offset="1" stopColor="#d93a0b" /></linearGradient>
        <linearGradient id="qg-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6da" /><stop offset="1" stopColor="#ffc7ae" /></linearGradient>
      </defs>
    </svg>
  )
}

export function QIcon({ name, n, size = 40 }) {
  return (
    <svg className="qi" width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {n ? meals(n) : I[name]}
    </svg>
  )
}

// Jeu d'icônes Nutri Coach : grille 24 px, trait 1.75, bouts et angles arrondis.
const P = {
  flame: <><path d="M12 21a6 6 0 0 0 6-6c0-3.6-2.4-5.6-3.5-8.6-.6 2-1.6 3.1-2.6 3.6C11.6 7.2 10.2 4.6 9.6 3 7.9 6 6 8.6 6 12.2V15a6 6 0 0 0 6 6Z" /><path d="M12 21a2.4 2.4 0 0 1-2.4-2.4c0-1.4.9-2.2 1.5-3.4.7.9 1.4 1.4 2.3 2.1.6.5 1 1 1 1.6A2.4 2.4 0 0 1 12 21Z" /></>,
  plate: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M8 3v4M16 3v4M3.5 10h17M8 14h1.5M11.25 14h1.5M14.5 14h1.5M8 17h1.5M11.25 17h1.5" /></>,
  scale: <><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><path d="M8 10a5 5 0 0 1 8 0" /><path d="m12 11.5 1.6-2.6" /></>,
  camera: <><path d="M4 8.6A2.6 2.6 0 0 1 6.6 6h1.7l1.5-2.2h4.4L15.7 6h1.7A2.6 2.6 0 0 1 20 8.6v8a2.6 2.6 0 0 1-2.6 2.6H6.6A2.6 2.6 0 0 1 4 16.6Z" /><circle cx="12" cy="12.6" r="3.4" /></>,
  voice: <><path d="M20.5 11.5a8 8 0 0 1-11.9 7L4 20l1.4-4.3A8 8 0 1 1 20.5 11.5Z" /><path d="M9 10.5v2M11 9v5M13 8v7M15 10v3" /></>,
  barcode: <><path d="M4 8V6.5A2.5 2.5 0 0 1 6.5 4H8M16 4h1.5A2.5 2.5 0 0 1 20 6.5V8M20 16v1.5a2.5 2.5 0 0 1-2.5 2.5H16M8 20H6.5A2.5 2.5 0 0 1 4 17.5V16" /><path d="M8 8.5v7M10.5 8.5v7M13.5 8.5v7M16 8.5v7" /></>,
  basket: <><path d="M3.5 9.5h17l-1.6 8.4A2.6 2.6 0 0 1 16.4 20H7.6a2.6 2.6 0 0 1-2.5-2.1Z" /><path d="m8 9.5 2.5-5.5M16 9.5 13.5 4M9.5 13v3.5M14.5 13v3.5" /></>,
  userPlus: <><circle cx="10" cy="8" r="3.5" /><path d="M3.5 20a6.5 6.5 0 0 1 13 0M19 8.5v6M16 11.5h6" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M15.5 4.6a3.5 3.5 0 0 1 0 6.8M17.5 13.8A6.5 6.5 0 0 1 21.5 20" /></>,
  key: <><circle cx="8" cy="15.5" r="4" /><path d="m10.9 12.6 8.6-8.6M16.5 7l2.5 2.5M14 9.5l1.6 1.6" /></>,
  trend: <><path d="m3 17 5.5-5.5 4 4L21 7" /><path d="M15 7h6v6" /></>,
  send: <><path d="M4.5 11.8 20 4.5l-4.2 15-4-6.2Z" /><path d="M11.8 13.3 20 4.5" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M15 5.5 8.5 12l6.5 6.5" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  copy: <><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5" /><path d="M15.5 8.5V6.5A2.5 2.5 0 0 0 13 4H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2" /></>,
  trash: <><path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 12.4A1.7 1.7 0 0 0 8.7 21h6.6a1.7 1.7 0 0 0 1.7-1.6L18 7M10 11v6M14 11v6" /></>,
  refresh: <><path d="M20 12a8 8 0 1 1-2.4-5.7" /><path d="M20 4v5h-5" /></>,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r=".8" /></>,
  play: <path d="M8 5.5v13l10.5-6.5Z" />,
  pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
  stop: <rect x="6.5" y="6.5" width="11" height="11" rx="2" />,
  image: <><rect x="3.5" y="4.5" width="17" height="15" rx="3" /><circle cx="9" cy="9.5" r="1.6" /><path d="m4 17 5-4.5 4 3.5 2.5-2 4.5 4" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>,
  phone: <><rect x="6.5" y="3" width="11" height="18" rx="3" /><path d="M10.5 18h3" /></>,
  speaker: <><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4Z" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /></>,
  mute: <><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4Z" /><path d="m16.5 9.5 5 5M21.5 9.5l-5 5" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></>,
}

export function Icon({ name, size = 20, className = '', ...rest }) {
  return (
    <svg className={'ic ' + className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      {P[name]}
    </svg>
  )
}

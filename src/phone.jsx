// iPhone réaliste : cadre titane, bordure noire, Dynamic Island, barre d'état, barre d'accueil.
export function StatusBar() {
  return (
    <div className="hp-status" aria-hidden="true"><b>9:41</b><span>
      <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
      <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1.1-1.2A9.6 9.6 0 0 0 7.5.5 9.6 9.6 0 0 0 .9 3.1L2 4.3a8 8 0 0 1 5.5-2.1Zm0 3.3c1.2 0 2.3.4 3.2 1.2l1.1-1.2a6.3 6.3 0 0 0-8.6 0l1.1 1.2c.9-.8 2-1.2 3.2-1.2Zm0 3.2c-.4 0-.8.1-1.1.4l1.1 1.4 1.1-1.4c-.3-.3-.7-.4-1.1-.4Z" /></svg>
      <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="16" height="8" rx="2" /><path d="M24 4v4c.8-.3 1.3-1.1 1.3-2S24.8 4.3 24 4Z" opacity=".45" /></svg>
    </span></div>
  )
}

export function IPhone({ children, screenClass = '' }) {
  return (
    <div className="hp-body">
      <i className="hp-btn act" /><i className="hp-btn vup" /><i className="hp-btn vdn" /><i className="hp-btn pwr" />
      <div className="hp-bezel">
        <div className="hp-notch" />
        <div className={'hp-screen ' + screenClass}>
          <StatusBar />
          {children}
          <i className="hp-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

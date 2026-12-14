import { useState } from 'react'
import { CONFIG } from '../config.js'
import { burstAt } from '../fx.js'

// The back-of-the-notebook game from school: FLAMES. It always lands on love.
const OUT = ['E', 'F', 'S', 'A', 'M']
export default function Footer() {
  const [n, setN] = useState(0)
  const play = (e) => {
    const el = e.currentTarget
    for (let k = 1; k <= 5; k++) setTimeout(() => { setN(k); if (k === 5) burstAt(el, 'heart', 50) }, k * 600)
  }
  return (
    <footer className="fm">
      <p className="fm-names">{CONFIG.her} <span>♥</span> {CONFIG.him}</p>
      <div className="fm-letters">{[...'FLAMES'].map((c) => <b key={c} className={OUT.slice(0, n).includes(c) ? 'x' : n === 5 ? 'win' : ''}>{c}</b>)}</div>
      {n === 0 ? <button className="btn" onClick={play}>Play it like we did in school</button>
        : <p className="fm-result">{n < 5 ? 'Counting…' : 'L is for love. I checked, it was never going to be anything else.'}</p>}
      {CONFIG.credit && <small>{CONFIG.credit}</small>}
    </footer>
  )
}

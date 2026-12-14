import { useState } from 'react'
import { CONFIG } from '../config.js'
import { burst, chime } from '../fx.js'

// A red thread between us. She slides to bring us closer, and the letter unfolds on the way.
export default function Finale() {
  const [v, setV] = useState(0)
  const L = CONFIG.letter
  const done = v >= 100
  const lines = ['There is a red thread between you and me. Slide, and pull me closer.', ...L]
  const move = (e) => { const x = +e.target.value; if (x >= 100 && !done) chime(); setV(done ? 100 : x) }
  const show = () => {
    for (let i = 0; i < 12; i++) setTimeout(() => burst(innerWidth * (0.1 + Math.random() * 0.8), innerHeight * (0.1 + Math.random() * 0.5), 'heart', 60), i * 300)
  }
  return (
    <section className={`th ${done ? 'met' : ''}`} data-mood="finale" style={{ '--v': v / 100 }}>
      <h2>One last thing</h2>
      <div className="th-line" aria-hidden="true">
        <span className="th-thread" />
        <img className="th-her" src="/images/her.webp" alt="" /><img className="th-him" src="/images/him.webp" alt="" />
        <span className="th-heart">♥</span>
      </div>
      {!done ? <>
        <p className="th-text" key={Math.ceil(v / 25)}>{lines[Math.min(4, Math.ceil(v / 25))]}</p>
        <input className="th-range" type="range" min="0" max="100" value={v} onChange={move} aria-label="Pull us closer" />
      </> : (
        <div className="th-end">
          <img src="/images/us.webp" alt="Us" />
          <p className="th-text">No more distance. Not this year, not any year.</p>
          <h3 className="script">Happy Birthday, {CONFIG.her}</h3>
          <p>Happy New Year, my love.<br />Forever yours, {CONFIG.him}</p>
          <button className="btn" onClick={show}>Shower us with hearts</button>
        </div>
      )}
    </section>
  )
}

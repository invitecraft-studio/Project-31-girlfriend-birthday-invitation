import { useRef, useState } from 'react'
import { CONFIG, img } from '../config.js'
import { burstAt } from '../fx.js'
import { Rise } from '../ui.jsx'

// Pull the ribbon, a locket rises; open it, then tear out the love tickets.
export default function Scratch() {
  const [s, setS] = useState(0)
  const [used, setUsed] = useState([])
  const y = useRef(null), box = useRef(null)
  const open = () => { if (!s) { setS(1); burstAt(box.current, 'confetti', 80) } }
  return (
    <section className="sec gift" data-mood="scratch">
      <div className="wrap center">
        <Rise lines={['A little gift,', 'tied with love']} />
        <div className={`gbox s${s}`} ref={box}>
          <button className="locket" disabled={!s} aria-label="Open the locket" onClick={() => { setS(2); burstAt(box.current, 'heart', 40) }}>
            <span className="half"><img src={img(5)} alt="" /></span>
            <span className="cover">♥</span>
          </button>
          <button className="parcel" aria-label="Pull the ribbon"
            onPointerDown={(e) => (y.current = e.clientY)} onPointerUp={open} onClick={open}>
            <span className="lid" /><span className="ribbon" /><span className="bow">🎀</span>
          </button>
        </div>
        <p className="lead">{s === 0 ? 'Tap the bow to untie it.' : s === 1 ? 'Now open the locket.' : CONFIG.scratchLine}</p>
        {s === 2 && (
          <div className="tickets">
            {CONFIG.promises.map((p, k) => (
              <button key={p} className={`ticket ${used.includes(k) ? 'used' : ''}`} style={{ '--i': k }} onClick={(e) => { setUsed((u) => [...u, k]); burstAt(e.currentTarget, 'heart', 14) }}>
                <span>{p}</span><small>{used.includes(k) ? 'Claimed. I’m on my way.' : 'Tap to claim'}</small>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

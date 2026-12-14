import { useRef, useState } from 'react'
import { CONFIG } from '../config.js'
import { chime, burstAt } from '../fx.js'

// A sealed cream envelope. Press and hold the wax seal to break it.
export default function Gate({ onOpen }) {
  const [st, setSt] = useState('idle')
  const t = useRef(null), ref = useRef(null)
  const start = () => {
    if (st !== 'idle') return
    setSt('holding')
    t.current = setTimeout(() => {
      setSt('broken'); chime(); burstAt(ref.current, 'heart', 40)
      setTimeout(() => { setSt('broken leaving'); onOpen() }, 3600)
      setTimeout(() => setSt('gone'), 5000)
    }, 1400)
  }
  const stop = () => { if (st === 'holding') { clearTimeout(t.current); setSt('idle') } }
  return (
    <div className={`gt ${st}`}>
      <p className="gt-top">For {CONFIG.her}, and only {CONFIG.her}</p>
      <div className="env">
        <div className="env-back" />
        <div className="env-letter"><p>Happy Birthday, my {CONFIG.her}.</p><small>Come in. I saved you a seat next to me.</small></div>
        <div className="env-front" />
        <div className="env-flap" />
        <button ref={ref} className="seal" aria-label="Press and hold to break the seal"
          onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => !e.repeat && (e.key === 'Enter' || e.key === ' ') && start()} onKeyUp={stop}>J ♥ A</button>
      </div>
      <p className="gt-hint">{st === 'idle' ? 'Press and hold the seal' : st === 'holding' ? 'Don’t let go…' : ''}</p>
    </div>
  )
}

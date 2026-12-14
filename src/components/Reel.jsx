import { useState } from 'react'
import { CONFIG, img } from '../config.js'
import { Rise } from '../ui.jsx'

// Our album: tap a page to turn it.
export default function Reel() {
  const [i, setI] = useState(0)
  const F = CONFIG.frames, end = i === F.length
  return (
    <section className="album" data-mood="reel">
      <Rise lines={['From the back bench', 'to forever']} className="album-h" />
      <button className="book" onClick={() => setI(end ? 0 : i + 1)} aria-label="Turn the page">
        <span className="page last"><b className="script">and we are still writing it ♥</b></span>
        {F.map((f, k) => (
          <span className={`page ${k < i ? 'turned' : ''}`} key={f.era} style={{ zIndex: F.length - k }}>
            <img src={img(f.img)} alt={f.era} /><b>{f.era}</b><em>{f.text}</em>
          </span>
        ))}
      </button>
      <p>{end ? 'Tap to start again' : `Tap to turn the page (${i + 1} of ${F.length})`}</p>
    </section>
  )
}

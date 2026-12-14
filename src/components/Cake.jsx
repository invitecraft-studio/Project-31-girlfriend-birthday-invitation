import { useState } from 'react'
import { burstAt } from '../fx.js'
import { Rise } from '../ui.jsx'

// Letters for later: she opens whichever one she needs, today or any day of the year.
const NOTES = [
  ['you miss me', 'Close your eyes and remember the walk home. I am still right beside you, matching your steps.'],
  ['you’ve had a bad day', 'Come here. You don’t have to explain anything. Put your head on my shoulder and let the day end.'],
  ['you can’t sleep', 'Call me. I will talk about nothing at all until your eyes get heavy, and I won’t hang up first.'],
  ['you’re angry with me', 'I’m sorry. Even when we argue, I am on your side. Tell me everything, I’m listening.'],
  ['you doubt yourself', 'I have watched you since school. You are kinder and stronger than you know. I have never doubted you once.'],
]

export default function Cake() {
  const [open, setOpen] = useState(null)
  const [read, setRead] = useState([])
  const pick = (k, el) => {
    setOpen(open === k ? null : k)
    if (open !== k) { burstAt(el, 'heart', 14); setRead((r) => (r.includes(k) ? r : [...r, k])) }
  }
  return (
    <section className="ow" data-mood="cake">
      <Rise lines={['Letters for', 'the days ahead']} />
      <p>Open the one you need. They’ll wait here all year.</p>
      <div className="ow-list">
        {NOTES.map(([when, note], k) => (
          <button key={when} className={`ow-env ${open === k ? 'open' : ''} ${read.includes(k) ? 'read' : ''}`} style={{ '--k': k }} aria-expanded={open === k} onClick={(e) => pick(k, e.currentTarget)}>
            <span className="ow-head"><i>♥</i>Open when {when}</span>
            <span className="ow-body"><span><em>{note}</em></span></span>
          </button>
        ))}
      </div>
      {read.length === NOTES.length && <p className="ow-ps">P.S. You never need a reason. Just come to me.</p>}
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../config.js'
import { useSeen, burst, burstAt } from '../fx.js'
import { Rise } from '../ui.jsx'

// The first message of the year, typed out live. She can reply.
export default function Chat() {
  const L = CONFIG.chat
  const [ref, seen] = useSeen(0.3)
  const [n, setN] = useState(0), [typing, setTyping] = useState(false), [r, setR] = useState(0)
  const box = useRef(null), t = useRef([])
  useEffect(() => {
    if (!seen) return
    let i = 0
    const go = () => {
      if (i >= L.length) return
      setTyping(true)
      t.current.push(setTimeout(() => { setTyping(false); i++; setN(i); t.current.push(setTimeout(go, 450)) }, 1000))
    }
    t.current.push(setTimeout(go, 500))
    return () => t.current.forEach(clearTimeout)
  }, [seen])
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }) }, [n, typing, r])
  const reply = (e) => {
    if (r) return
    burstAt(e.currentTarget, 'heart', 24); setR(1)
    setTimeout(() => setR(2), 900)
    setTimeout(() => setTyping(true), 1800)
    setTimeout(() => { setTyping(false); setR(3); burst(innerWidth / 2, innerHeight / 2, 'heart', 60) }, 2900)
  }
  return (
    <section className="sec chat" data-mood="chat">
      <div className="wrap center">
        <p className="eyebrow">12:00 AM · 1 January</p>
        <Rise lines={['The first message', 'of the year']} />
        <div ref={ref} className={`phone rv rv-zoom ${seen ? 'seen' : ''}`}>
          <div className="ph-top"><span className="av">A</span><div><b>{CONFIG.him} ♥</b><small>online</small></div></div>
          <div className="msgs" ref={box}>
            {L.slice(0, n).map((m) => <p className="b him" key={m}>{m}</p>)}
            {r >= 2 && <p className="b her">{CONFIG.replyHer}</p>}
            {typing && <p className="b him typing"><i /><i /><i /></p>}
            {r >= 3 && <p className="b him">{CONFIG.replyHim}</p>}
          </div>
          <div className="ph-bar">
            {n === L.length && !r ? <button className="reply" onClick={reply}>Tap to reply 💌</button> : <span>{r ? 'sent ✓✓' : '…'}</span>}
          </div>
        </div>
      </div>
    </section>
  )
}

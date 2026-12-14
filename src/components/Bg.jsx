import { useEffect } from 'react'
// Each section declares a data-mood; the page background melts into that mood as you scroll.
const MOODS = {
  dawn: ['#ffd9d0', '#f6a9c0', '#3a1330'],
  board: ['#12302c', '#0a1f24', '#f4efe0'],
  reel: ['#fbf5e8', '#e6d3ae', '#4a2a1a'],
  chat: ['#e9e0ff', '#ffd6e6', '#2a1a3d'],
  scratch: ['#fff1d6', '#ffc9a8', '#3b1d24'],
  cake: ['#dcebf8', '#fdeaf0', '#3d2b4a'],
  finale: ['#fffaf6', '#ffe3e8', '#5a1a33'],
}
const H = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37 + 11) % 100, s: 12 + ((i * 7) % 20), t: 14 + ((i * 5) % 12), d: -((i * 3.1) % 16), dx: ((i % 5) - 2) * 40,
}))
export default function Bg() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      const m = MOODS[e.target.dataset.mood]; if (!m) return
      const s = document.documentElement.style
      s.setProperty('--a', m[0]); s.setProperty('--b', m[1]); s.setProperty('--ink', m[2])
    }), { rootMargin: '-45% 0px -45% 0px' })
    document.querySelectorAll('[data-mood]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <>
      <div className="bg" />
      <div className="hearts" aria-hidden="true">
        {H.map((h, i) => <i key={i} style={{ '--x': `${h.x}%`, '--s': `${h.s}px`, '--t': `${h.t}s`, '--d': `${h.d}s`, '--dx': `${h.dx}px` }}>♥</i>)}
      </div>
    </>
  )
}

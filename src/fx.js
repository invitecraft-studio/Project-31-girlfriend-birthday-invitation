import { useEffect, useRef, useState } from 'react'
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const burst = (x, y, kind = 'heart', n = 30) => window.dispatchEvent(new CustomEvent('fx', { detail: { x, y, kind, n } }))
export const burstAt = (el, kind, n) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, kind, n) }
export function useScroll(cb) {
  const ref = useRef(cb); ref.current = cb
  useEffect(() => {
    let t = false
    const run = () => { t = false; ref.current() }
    const on = () => { if (!t) { t = true; requestAnimationFrame(run) } }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); on()
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
}
export function useSeen(th = 0.2) {
  const ref = useRef(null); const [seen, set] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect() } }, { threshold: th })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return [ref, seen]
}
// a soft school-bell chime (needs a tap first, which the gate gives us)
export function chime() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)()
    ;[784, 1175, 1568].forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 0.18
      o.type = 'sine'; o.frequency.value = f
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4)
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + 2.5)
    })
  } catch {}
}

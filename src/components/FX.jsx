import { useEffect, useRef } from 'react'
const COL = ['#ff7aa2', '#ffd27a', '#ffffff', '#b79bff', '#7fd6ff']
export default function FX() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d')
    let w, h, ps = [], raf
    const rs = () => { const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0) }
    rs(); addEventListener('resize', rs)
    const on = (e) => {
      const { x: px, y: py, kind, n } = e.detail
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, s = Math.random() * (kind === 'fire' ? 7 : 5) + 1.5
        ps.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (kind === 'heart' ? 2.5 : 0), g: kind === 'fire' ? 0.06 : 0.12, l: 1, dl: 0.011 + Math.random() * 0.01, s: Math.random() * 8 + 7, r: Math.random() * 6, c: COL[i % 5], k: kind })
      }
    }
    addEventListener('fx', on)
    const loop = () => {
      x.clearRect(0, 0, w, h); ps = ps.filter((p) => p.l > 0)
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.985; p.l -= p.dl; p.r += 0.1
        x.globalAlpha = Math.max(p.l, 0); x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.k === 'heart' ? 0 : p.r)
        if (p.k === 'heart') { const k = p.s * 0.5; x.beginPath(); x.moveTo(0, k); x.bezierCurveTo(-k * 2, -k * 0.3, -k, -k * 1.8, 0, -k * 0.6); x.bezierCurveTo(k, -k * 1.8, k * 2, -k * 0.3, 0, k); x.fill() }
        else if (p.k === 'fire') { x.beginPath(); x.arc(0, 0, 2.2, 0, 6.283); x.fill() }
        else x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
        x.restore()
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); removeEventListener('fx', on) }
  }, [])
  return <canvas ref={ref} className="fx" aria-hidden="true" />
}

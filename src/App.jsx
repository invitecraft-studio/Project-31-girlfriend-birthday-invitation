import { useEffect, useState } from 'react'
import Bg from './components/Bg.jsx'
import FX from './components/FX.jsx'
import Gate from './components/Gate.jsx'
import Hero from './components/Hero.jsx'
import Report from './components/Report.jsx'
import Reel from './components/Reel.jsx'
import Chat from './components/Chat.jsx'
import Scratch from './components/Scratch.jsx'
import Cake from './components/Cake.jsx'
import Finale from './components/Finale.jsx'
import Footer from './components/Footer.jsx'
import { useScroll, clamp } from './fx.js'

export default function App() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('lock', !open)
    document.body.classList.toggle('lock', !open)
    if (open) scrollTo(0, 0)
  }, [open])
  useScroll(() => {
    const h = document.documentElement, b = document.getElementById('bar')
    if (b) b.style.transform = `scaleX(${clamp(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight))})`
  })
  return (
    <>
      <Bg />
      <div id="bar" />
      <FX />
      <Gate onOpen={() => setOpen(true)} />
      <main>
        <Hero open={open} />
        <Report />
        <Reel />
        <Chat />
        <Scratch />
        <Cake />
        <Finale />
        <Footer />
      </main>
    </>
  )
}

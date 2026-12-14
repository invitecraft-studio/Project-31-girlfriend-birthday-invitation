import { CONFIG, img } from '../config.js'

export default function Hero({ open }) {
  return (
    <header className={`hero ${open ? 'in' : ''}`} data-mood="dawn">
      <div className="hero-bg" style={{ backgroundImage: `url(${img(2)})` }} aria-hidden="true" />
      <span className="big" aria-hidden="true">01·01</span>
      <div className="arch-wrap">
        <div className="orbit" aria-hidden="true">
          <div className="orb o1"><img src={img(1)} alt="" /></div>
          <div className="orb o2"><img src={img(11)} alt="" /></div>
          <div className="orb o3"><img src={img(5)} alt="" /></div>
        </div>
        <div className="arch"><img src={img(2)} alt={CONFIG.her} /></div>
      </div>
      <div className="h-copy">
        <p className="eyebrow">for {CONFIG.her} · from {CONFIG.him}</p>
        <h1 aria-label={`Happy Birthday, ${CONFIG.her}`}>
          <span className="mk"><span style={{ '--d': '.5s' }}>Happy</span></span>
          <span className="mk"><span style={{ '--d': '.65s' }}>Birthday,</span></span>
          <span className="mk nm"><span className="script grad" style={{ '--d': '.85s' }}>{CONFIG.her}</span></span>
        </h1>
        <p className="sub">The year begins today, and so does my favourite person’s day.</p>
        <p className="chip"><i />{CONFIG.him} ♥ {CONFIG.her} · since the school days</p>
      </div>
      <span className="scrollcue" aria-hidden="true" />
    </header>
  )
}

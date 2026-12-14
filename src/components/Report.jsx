import { CONFIG, img } from '../config.js'
import { useSeen, burstAt } from '../fx.js'
import { Rise } from '../ui.jsx'

// A school report card, graded by the boy on the last bench.
export default function Report() {
  const [ref, seen] = useSeen(0.25)
  return (
    <section className="sec board" data-mood="board">
      <div className="wrap center">
        <p className="eyebrow chalk">{CONFIG.him}’s class · term: forever</p>
        <Rise lines={['Jaanu’s', 'Report Card']} className="chalk-h" />
        <div className={`card ${seen ? 'seen' : ''}`} ref={ref}>
          <figure className="clip"><img src={img(3)} alt="" loading="lazy" /><i /></figure>
          <h3>Student: {CONFIG.her}<small>Class: my heart · Year: every year</small></h3>
          <div className="rows">
            {CONFIG.report.map((r, i) => (
              <div className="row" key={r.sub} style={{ '--i': i }} onClick={(e) => burstAt(e.currentTarget.querySelector('.grade'), 'heart', 12)}>
                <span>{r.sub}</span><b className="grade">{r.grade}</b>
              </div>
            ))}
          </div>
          <p className="remark"><u>Teacher’s remark:</u> {CONFIG.remark}</p>
          <p className="sig">— {CONFIG.him}</p>
          <span className="stamp">Passed with love</span>
        </div>
      </div>
    </section>
  )
}

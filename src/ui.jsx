import { useSeen } from './fx.js'
export function Rv({ as: T = 'div', v = 'up', d = 0, className = '', style, children, ...r }) {
  const [ref, seen] = useSeen(0.15)
  return <T ref={ref} className={`rv rv-${v} ${seen ? 'seen' : ''} ${className}`} style={{ '--d': `${d}s`, ...style }} {...r}>{children}</T>
}
export function Rise({ lines, className = '', as: T = 'h2' }) {
  const [ref, seen] = useSeen(0.3)
  return <T ref={ref} className={`rise ${seen ? 'seen' : ''} ${className}`}>{lines.map((l, i) => <span className="mk" key={i}><span style={{ '--d': `${i * 0.14}s` }}>{l}</span></span>)}</T>
}

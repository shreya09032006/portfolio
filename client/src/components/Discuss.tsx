import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { EMAIL, PROJECTS } from '../data/projects'

export default function Discuss() {
  const [i, setI] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const last = useRef(0)
  const N = PROJECTS.length
  const go = useCallback((d: number) => setI((v) => (v + d + N) % N), [N])

  /* only the visible slide plays its video */
  useEffect(() => {
    root.current?.querySelectorAll('video').forEach((v, k) => {
      if (k === i) v.play().catch(() => {})
      else v.pause()
    })
  }, [i])

  /* wheel, arrow keys and swipe all move the slideshow sideways */
  useEffect(() => {
    const wheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      const t = performance.now()
      if (Math.abs(d) < 14 || t - last.current < 700) return
      last.current = t
      go(d > 0 ? 1 : -1)
    }
    const key = (e: KeyboardEvent) => {
      if (document.querySelector('.lb')) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') go(1)
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') go(-1)
    }
    let tx = 0
    const ts = (e: TouchEvent) => { tx = e.touches[0].clientX }
    const te = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - tx
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    }
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('keydown', key)
    window.addEventListener('touchstart', ts, { passive: true })
    window.addEventListener('touchend', te, { passive: true })
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('keydown', key)
      window.removeEventListener('touchstart', ts)
      window.removeEventListener('touchend', te)
    }
  }, [go])

  return (
    <div className="dp" ref={root}>
      <div className="dp-head">
        <p className="pg-kicker pg-in" style={{ '--d': 0 } as CSSProperties}>Let’s build something · pick a project</p>
        <h1 className="pg-title pg-in" style={{ '--d': 1 } as CSSProperties}>DISCUSS A PROJECT</h1>
      </div>

      <div className="dp-view">
        <div className="dp-track" style={{ transform: `translateX(${-i * 100}%)` }}>
          {PROJECTS.map((p, k) => (
            <section className={'dp-slide' + (k === i ? ' on' : '')} key={p.title} aria-hidden={k !== i}>
              <div className="dp-media">
                <video src={p.v} muted loop playsInline preload={k === 0 ? 'auto' : 'metadata'} />
              </div>
              <div className="dp-info">
                <span className="dp-count">{String(k + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
                <h2>{p.title}</h2>
                <ul>{p.rows.map((r) => <li key={r}>{r}</li>)}</ul>
                <p>{p.text}</p>
                <a className="dp-cta" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Project: ' + p.title)}`}>
                  Discuss this project <i>→</i>
                </a>
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="dp-ctl">
        <button className="dp-arrow" onClick={() => go(-1)} aria-label="Previous project">←</button>
        <div className="dp-dots">
          {PROJECTS.map((p, k) => (
            <button key={p.title} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={p.title} />
          ))}
        </div>
        <button className="dp-arrow" onClick={() => go(1)} aria-label="Next project">→</button>
      </div>
    </div>
  )
}

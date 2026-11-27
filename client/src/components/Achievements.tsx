import { useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as RPointerEvent } from 'react'
import { CERTS } from '../data/academics'
import Lightbox from './Lightbox'

export default function Achievements() {
  const stage = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<{ i: number; rect: DOMRect | null } | null>(null)

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const el = stage.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }
  const leave = () => {
    stage.current?.style.setProperty('--px', '0')
    stage.current?.style.setProperty('--py', '0')
  }

  return (
    <div className="ach">
      <div className="pg-bgword" aria-hidden>TOPPER</div>

      <div className="ach-head">
        <p className="pg-kicker pg-in" style={{ '--d': 0 } as CSSProperties}>Recognition · Computer Engineering Department</p>
        <h1 className="pg-title pg-in" style={{ '--d': 1 } as CSSProperties}>ACHIEVEMENTS</h1>
        <p className="pg-script pg-in" style={{ '--d': 3 } as CSSProperties}>academic topper, two years running</p>
      </div>

      <div className="ach-stage" ref={stage} onPointerMove={move} onPointerLeave={leave}>
        {CERTS.map((c, i) => (
          <figure className={'cert-wrap cw' + i} key={c.src} style={{ '--i': i } as CSSProperties}>
            <button
              className="cert"
              onClick={(e) => setView({ i, rect: e.currentTarget.querySelector('img')!.getBoundingClientRect() })}
              aria-label={`Open ${c.level} certificate`}
            >
              <img src={c.src} alt={`Certificate of Achievement, ${c.level} ${c.year}`} draggable={false} />
              <span className="cert-shine" />
              <span className="medal">
                <i>RANK</i>
                <b>{c.rank}</b>
              </span>
              <span className="cert-view">View certificate ↗</span>
            </button>
            <figcaption className="cert-cap">
              <b>Academic Topper · {c.level}</b>
              <span>{c.year} · {c.dept}</span>
              <small>{c.hod}, {c.hodRole}</small>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="ach-line pg-in" style={{ '--d': 9 } as CSSProperties}>
        <div className="al-track"><i /></div>
        <div className="al-node on"><span /><b>2024–25</b><small>First Year · Rank 2</small></div>
        <div className="al-node on"><span /><b>2025–26</b><small>Second Year · Rank 2</small></div>
        <div className="al-node next"><span /><b>2026–27</b><small>Third Year · in progress</small></div>
      </div>

      {view && (
        <Lightbox
          items={CERTS.map((c) => ({
            src: c.src,
            title: `Academic Topper · ${c.level}`,
            sub: `${c.year} · Rank ${c.rank} · ${c.dept}`,
          }))}
          index={view.i}
          from={view.rect}
          onIndex={(i) => setView({ i, rect: null })}
          onClose={() => setView(null)}
        />
      )}
    </div>
  )
}

import { useState } from 'react'
import type { CSSProperties, PointerEvent as RPointerEvent } from 'react'
import { EXPS } from '../data/experience'
import Lightbox from './Lightbox'

export default function Experience() {
  const [view, setView] = useState<{ i: number; rect: DOMRect | null } | null>(null)

  const tilt = (e: RPointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg')
    el.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg')
  }
  const untilt = (e: RPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty('--ry', '0deg')
    e.currentTarget.style.setProperty('--rx', '0deg')
  }

  return (
    <div className="xp">
      <div className="xp-head">
        <p className="pg-kicker pg-in" style={{ '--d': 0 } as CSSProperties}>Internships · 2026</p>
        <h1 className="pg-title pg-in" style={{ '--d': 1 } as CSSProperties}>EXPERIENCE</h1>
        <p className="pg-script pg-in" style={{ '--d': 3 } as CSSProperties}>learning on the job</p>
        <div className="xp-stats">
          {[
            ['2', 'Internships'],
            ['38', 'Days at RCF'],
            ['5/5', 'Very Good ratings'],
            ['ML', 'CodeAlpha program'],
          ].map(([b, s], i) => (
            <div className="xp-stat pg-in" style={{ '--d': 4 + i } as CSSProperties} key={s}>
              <b>{b}</b>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <ol className="xp-rail">
        {EXPS.map((x, i) => (
          <li className={'xp-row ' + x.ratio} key={x.org} style={{ '--i': i } as CSSProperties}>
            <span className="xp-dot" />
            <article className="xp-card">
              <div className="xp-info">
                <div className="xp-top">
                  <span className="xp-period">{x.period}</span>
                  <span className="xp-len">{x.length}</span>
                  <span className="xp-mode">{x.mode}</span>
                </div>
                <h2>{x.role}</h2>
                <p className="xp-org">{x.org}</p>
                <p className="xp-place">{x.place}</p>
                <p className="xp-blurb">{x.blurb}</p>
                {x.checks && (
                  <ul className="xp-checks" aria-label="Training report: all rated Very Good">
                    {x.checks.map((c) => (
                      <li key={c}><i>✓</i>{c}</li>
                    ))}
                  </ul>
                )}
                <div className="xp-tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <small className="xp-signed">{x.signed}</small>
              </div>
              <button
                className="xp-cert"
                onPointerMove={tilt}
                onPointerLeave={untilt}
                onClick={(e) => setView({ i, rect: e.currentTarget.querySelector('img')!.getBoundingClientRect() })}
                aria-label={`Open ${x.org} certificate`}
              >
                <img src={x.img} alt={`${x.org} internship certificate`} draggable={false} />
                <span className="xp-view">View certificate ↗</span>
              </button>
            </article>
          </li>
        ))}
      </ol>

      {view && (
        <Lightbox
          items={EXPS.map((x) => ({ src: x.img, title: x.role + ' · ' + x.org, sub: x.period + ' · ' + x.length }))}
          index={view.i}
          from={view.rect}
          onIndex={(i) => setView({ i, rect: null })}
          onClose={() => setView(null)}
        />
      )}
    </div>
  )
}

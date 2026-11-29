import { useState } from 'react'
import type { CSSProperties, PointerEvent as RPointerEvent } from 'react'
import { CERTS, HACK } from '../data/academics'
import Lightbox from './Lightbox'

type Item = {
  img: string
  alt: string
  period: string
  chip: string
  mode: string
  title: string
  org: string
  place: string
  blurb: string
  tags: string[]
  signed?: string
  links?: { label: string; href: string }[]
  lb: { title: string; sub: string }
}

const ITEMS: Item[] = [
  ...CERTS.map((c): Item => ({
    img: c.src,
    alt: `Certificate of Achievement, ${c.level} ${c.year}`,
    period: c.year,
    chip: 'Rank ' + c.rank,
    mode: c.level,
    title: 'Academic Topper',
    org: 'Pillai College of Engineering',
    place: `${c.level} · ${c.dept} Department`,
    blurb: `Declared the academic topper of ${c.level} and ranked ${c.rank === '2' ? '2nd' : c.rank} in the ${c.dept} Department for the academic year ${c.year}.`,
    tags: ['Academic Topper', 'Rank ' + c.rank, c.dept],
    signed: `Signed by ${c.hod}, ${c.hodRole}`,
    lb: { title: `Academic Topper · ${c.level}`, sub: `${c.year} · Rank ${c.rank} · ${c.dept}` },
  })),
  {
    img: HACK.src,
    alt: `${HACK.title} certificate of achievement`,
    period: '26–27 Sep 2026',
    chip: HACK.badge,
    mode: 'Hackathon',
    title: HACK.title,
    org: 'Pillai University · Tech Alegria 2026',
    place: 'Dr. K. M. Vasudevan Pillai’s Campus, New Panvel',
    blurb: HACK.line + ' at HackCelestial 3.0, the hackathon of Tech Alegria 2026. Watch the project demo or browse the code below.',
    tags: ['Hackathon', 'Top team', 'Tech Alegria 2026'],
    links: [
      { label: '▶ Watch project video', href: HACK.video },
      { label: '⌥ View GitHub repo', href: HACK.repo },
    ],
    lb: { title: HACK.title, sub: HACK.line + ' · ' + HACK.sub },
  },
]

export default function Achievements() {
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
        <p className="pg-kicker pg-in" style={{ '--d': 0 } as CSSProperties}>Recognition · Computer Engineering Department</p>
        <h1 className="pg-title pg-in" style={{ '--d': 1 } as CSSProperties}>ACHIEVEMENTS</h1>
        <p className="pg-script pg-in" style={{ '--d': 3 } as CSSProperties}>academic topper, two years running</p>
      </div>

      <ol className="xp-rail">
        {ITEMS.map((x, i) => (
          <li className="xp-row landscape" key={x.img} style={{ '--i': i } as CSSProperties}>
            <span className="xp-dot" />
            <article className="xp-card">
              <div className="xp-info">
                <div className="xp-top">
                  <span className="xp-period">{x.period}</span>
                  <span className="xp-len">{x.chip}</span>
                  <span className="xp-mode">{x.mode}</span>
                </div>
                <h2>{x.title}</h2>
                <p className="xp-org">{x.org}</p>
                <p className="xp-place">{x.place}</p>
                <p className="xp-blurb">{x.blurb}</p>
                <div className="xp-tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div>
                {x.links && (
                  <div className="hack-links hack-left">
                    {x.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    ))}
                  </div>
                )}
                {x.signed && <small className="xp-signed">{x.signed}</small>}
              </div>
              <button
                className="xp-cert"
                onPointerMove={tilt}
                onPointerLeave={untilt}
                onClick={(e) => setView({ i, rect: e.currentTarget.querySelector('img')!.getBoundingClientRect() })}
                aria-label={`Open ${x.title} certificate`}
              >
                <img src={x.img} alt={x.alt} draggable={false} />
                <span className="xp-view">View certificate ↗</span>
              </button>
            </article>
          </li>
        ))}
      </ol>

      {view && (
        <Lightbox
          items={ITEMS.map((x) => ({ src: x.img, title: x.lb.title, sub: x.lb.sub }))}
          index={view.i}
          from={view.rect}
          onIndex={(i) => setView({ i, rect: null })}
          onClose={() => setView(null)}
        />
      )}
    </div>
  )
}

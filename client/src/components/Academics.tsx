import { useEffect, useState } from 'react'
import type { CSSProperties, PointerEvent as RPointerEvent } from 'react'
import { CGPA, ROMAN, SEMS, TOTAL_SEMS } from '../data/academics'
import Lightbox from './Lightbox'
import type { PageId } from './Pages'

function useSmall() {
  const q = '(max-width:820px)'
  const [m, setM] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const mq = matchMedia(q)
    const f = () => setM(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return m
}

function useCount(to: number, dur = 1500, delay = 700, dec = 2) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf = 0
    const t0 = performance.now() + delay
    const f = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / dur))
      setV(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(f)
    }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [to, dur, delay])
  return v.toFixed(dec)
}

/* school marks (as % / 10) then SGPI across all 8 semesters; the ones not written yet sit hollow on the baseline */
const SCHOOL = [
  { lab: 'X', v: 8.98, txt: '89.80%' },
  { lab: 'XII', v: 8.983, txt: '89.83%' },
]
function Spark() {
  const small = useSmall()
  const W = small ? 560 : 1200, H = small ? 230 : 160, px = small ? 30 : 46, py = 40
  const min = 8.8, max = 10.1
  const NS = SCHOOL.length, N = NS + TOTAL_SEMS
  const X = (i: number) => px + (i * (W - px * 2)) / (N - 1)
  const Y = (v: number) => H - py - ((v - min) / (max - min)) * (H - py * 2)
  const items = [
    ...SCHOOL.map((p) => ({ lab: p.lab, v: p.v, txt: p.txt, school: true })),
    ...SEMS.map((m, i) => ({ lab: ROMAN[i], v: m.sgpi, txt: m.sgpi.toFixed(2), school: false })),
  ]
  const pts = items.map((it, i) => [X(i), Y(it.v)] as const)
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')
  const area = line + ` L${pts[pts.length - 1][0]} ${H - py + 14} L${pts[0][0]} ${H - py + 14} Z`
  const last = pts[pts.length - 1]
  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Class X, Class XII and SGPI by semester">
      <defs>
        <linearGradient id="spfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1c453" stopOpacity=".38" />
          <stop offset="1" stopColor="#f1c453" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[9, 9.5, 10].map((g) => (
        <g key={g}>
          <line x1={px - 12} x2={W - 4} y1={Y(g)} y2={Y(g)} className="sp-grid" />
          <text x={W - 2} y={Y(g) - 6} textAnchor="end" className="sp-axis">{g.toFixed(1)}</text>
        </g>
      ))}
      <path d={area} fill="url(#spfill)" className="sp-area" />
      <path d={line} pathLength={1} className="sp-line" />
      <line x1={last[0]} y1={H - py + 14} x2={X(N - 1)} y2={H - py + 14} className="sp-ghostline" />
      {Array.from({ length: N }).map((_, i) => {
        const it = items[i]
        return (
          <g key={i} className="sp-pt" style={{ '--d': i } as CSSProperties}>
            {it ? (
              <>
                <circle cx={X(i)} cy={Y(it.v)} r="6.5" className={'sp-dot' + (it.school ? ' sp-school' : '')} />
                <text x={X(i)} y={Y(it.v) - 15} textAnchor="middle" className={'sp-val' + (it.school ? ' sp-schoolval' : '')}>{it.txt}</text>
              </>
            ) : (
              <circle cx={X(i)} cy={H - py + 14} r="5.5" className="sp-hollow" />
            )}
            <text x={X(i)} y={H - 4} textAnchor="middle" className="sp-lab">{it ? it.lab : ROMAN[i - NS]}</text>
          </g>
        )
      })}
    </svg>
  )
}

type Props = { go: (page: PageId, el: HTMLElement) => void }

export default function Academics({ go }: Props) {
  const [view, setView] = useState<{ i: number; rect: DOMRect | null } | null>(null)
  const cg = useCount(CGPA, 1600, 800, 2)
  const done = useCount(SEMS.length, 900, 900, 0)
  const x12 = useCount(89.83, 1500, 1100, 2)
  const x10 = useCount(89.8, 1500, 1200, 2)

  const tilt = (e: RPointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg')
    el.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg')
    el.style.setProperty('--gx', (x * 100 + 50).toFixed(1) + '%')
    el.style.setProperty('--gy', (y * 100 + 50).toFixed(1) + '%')
  }
  const untilt = (e: RPointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }

  return (
    <div className="ac">
      <div className="ac-left">
        <p className="pg-kicker pg-in" style={{ '--d': 0 } as CSSProperties}>Pillai College of Engineering · B.Tech Computer Engineering</p>
        <h1 className="pg-title pg-in" style={{ '--d': 1 } as CSSProperties}>ACADEMICS</h1>
        <p className="pg-script pg-in" style={{ '--d': 3 } as CSSProperties}>semester by semester</p>

        <div className="ac-stats">
          <div className="stat stat-big pg-in" style={{ '--d': 4 } as CSSProperties}>
            <b>{cg}</b>
            <span>CGPA</span>
            <small>credit-weighted, {SEMS.length} semesters</small>
          </div>
          <div className="stat pg-in" style={{ '--d': 5 } as CSSProperties}>
            <b>{done}<i>/{TOTAL_SEMS}</i></b>
            <span>Semesters done</span>
          </div>
          <div className="stat pg-in" style={{ '--d': 6 } as CSSProperties}>
            <b>10.00</b>
            <span>SGPI in Sem IV &amp; V</span>
          </div>
          <button className="stat stat-link pg-in" style={{ '--d': 7 } as CSSProperties} onClick={(e) => go('achievements', e.currentTarget)}>
            <b>2×</b>
            <span>Academic topper</span>
            <small>see achievements →</small>
          </button>
        </div>

        <div className="ac-school">
          {[
            { lab: 'Class XII', val: x12, pct: 89.83, d: 8 },
            { lab: 'Class X', val: x10, pct: 89.8, d: 9 },
          ].map((r) => (
            <div className="school pg-in" style={{ '--d': r.d, '--p': r.pct + '%' } as CSSProperties} key={r.lab}>
              <span>{r.lab}</span>
              <b>{r.val}<i>%</i></b>
              <em />
            </div>
          ))}
        </div>

      </div>

      <div className="ac-right">
      <div className="ac-grid">
        {Array.from({ length: TOTAL_SEMS }).map((_, i) => {
          const s = SEMS[i]
          const st = { '--i': i } as CSSProperties
          if (!s)
            return (
              <div className="sem-wrap" style={st} key={i}>
                <div className="sem empty">
                  <span className="sem-no">{ROMAN[i]}</span>
                  <span className="sem-soon"><i />Upcoming</span>
                  <span className="sem-hold">Space kept for Semester {ROMAN[i]}</span>
                </div>
              </div>
            )
          return (
            <div className="sem-wrap" style={st} key={i}>
              <button
                className="sem"
                onPointerMove={tilt}
                onPointerLeave={untilt}
                onClick={(e) => setView({ i, rect: e.currentTarget.querySelector('img')!.getBoundingClientRect() })}
                aria-label={`Open Semester ${s.roman} grade card`}
              >
                <span className="sem-glare" />
                <span className="sem-img">
                  <img src={s.img} alt={`Semester ${s.roman} grade card`} loading="lazy" draggable={false} />
                  <span className="sem-view">View grade card ↗</span>
                </span>
                <span className="sem-meta">
                  <span className="sem-no">{s.roman}</span>
                  <span className="sem-txt"><b>{s.pct.toFixed(2)}%</b><small>{s.held}</small></span>
                  <span className="sem-score"><b>{s.sgpi.toFixed(2)}</b><small>SGPI</small></span>
                </span>
              </button>
            </div>
          )
        })}
      </div>
      </div>

      <div className="ac-spark pg-in" style={{ '--d': 8 } as CSSProperties}>
          <div className="ac-spark-h"><span>Academic trend<em className="ac-note"> · Class X &amp; XII shown as % ÷ 10</em></span><span>{SEMS.length} of {TOTAL_SEMS} semesters</span></div>
          <Spark />
        </div>

      {view && (
        <Lightbox
          items={SEMS.map((s) => ({
            src: s.img,
            title: `Semester ${s.roman} · ${s.year}`,
            sub: `${s.held} · SGPI ${s.sgpi.toFixed(2)} · ${s.pct.toFixed(2)}% · ${s.marks} · ${s.credits} credits`,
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

import { PROJECTS } from '../data/projects'

/* Each project as a mini "discuss a project" page that lives on the laptop screen.
   Built at 1440x974 and scaled down to the screen with CSS. */
export default function ScreenShots() {
  return (
    <>
      {PROJECTS.map((p, k) => (
        <div className="shot" data-i={k} key={p.title}>
          <div className="shot-in">
            <p className="sh-kick">LET’S BUILD SOMETHING · PICK A PROJECT</p>
            <h1 className="sh-title">DISCUSS A PROJECT</h1>
            <div className="sh-grid">
              <div className="sh-media">
                <img style={{ background: p.bg }} src={p.img} alt="" draggable={false} />
              </div>
              <div className="sh-info">
                <span className="sh-count">{String(k + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
                <h2>{p.title}</h2>
                <ul className="sh-rows">{p.rows.map((r) => <li key={r}>{r}</li>)}</ul>
                <p>{p.long}</p>
                <ul className="sh-facts">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="sh-stack">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="sh-links">
                  {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" data-k={l.kind} tabIndex={-1}>{l.label}</a>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

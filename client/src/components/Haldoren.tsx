import { useEffect, useRef } from 'react'
import './haldoren.css'
import { initHaldoren } from './heroEngine'

/**
 * Haldoren "Laptop Dive" hero.
 * Markup lives here; all motion (entrance, dive, case switching) is in ./haldoren.ts
 * and is started/stopped by the effect below.
 */
export default function Haldoren() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    return initHaldoren(host)
  }, [])

  return (
    <div className="stage" id="stage" ref={ref}>
      <div className="frame" id="frame">
        <div className="plate" id="plate" />
        <div className="caseplate" id="caseplate" />

        <svg
          className="wm pre"
          id="wm"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          aria-label="Shreya Mhatre"
        >
          <defs>
            <linearGradient id="wmg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset=".5" stopColor="#f1f5f3" stopOpacity=".9" />
              <stop offset="1" stopColor="#d7e6de" stopOpacity=".28" />
            </linearGradient>
          </defs>
          <text x="14" y="214" textLength="1412" lengthAdjust="spacingAndGlyphs" fill="url(#wmg)">
            SHREYA MHATRE
          </text>
        </svg>

        {/* your cutout: client/public/me.webp */}
        <img className="cut" id="cut" alt="" src="/me.webp" />

        <div className="lapw" id="lapw">
          <div className="lap" id="lap">
            <div className="shadow" />
            <div className="lid" />
            <div className="glass" />
            <div className="screen" id="screen">
              <video muted loop playsInline crossOrigin="anonymous" preload="auto" data-i="0" />
              <video muted loop playsInline crossOrigin="anonymous" preload="none" data-i="1" />
              <video muted loop playsInline crossOrigin="anonymous" preload="none" data-i="2" />
              <div className="flash" id="flash" />
            </div>
            <div className="base" />
          </div>
        </div>

        <div className="badge pre" id="badge">
          <img alt="" id="badgeImg" />
          <div className="fb">
            <div className="strap" />
            <div className="clip" />
            <div className="sleeve" />
            <div className="blank" />
          </div>
          <div className="card">
            <h4>
              AI-ML &amp;
              <br />
              CLOUD ENGINEER
            </h4>
            <div className="yr">2026</div>
            <div className="role">ENGINEER // PORTFOLIO</div>
            <div className="ph" />
            <div className="row"><span>NAME</span><b>Shreya Mhatre</b></div>
            <div className="row"><span>FOCUS</span><b>AI-ML &amp; Cloud Engineer</b></div>
            <div className="row"><span>COLLEGE</span><b>Pillai College of Engineering</b></div>
            <div className="row"><span>EMAIL</span><b>mhatreshreya111@gmail.com</b></div>
          </div>
          <div className="hit" />
        </div>

        <div className="script pre" id="script">AI-ML &amp;<br />Cloud Engineer</div>
        <div className="screen-hit" id="screenHit" />
      </div>

      <div className="ui" id="ui">
        <svg
          className="m-only m-wm pre"
          id="mwm"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wmg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset=".5" stopColor="#f1f5f3" stopOpacity=".9" />
              <stop offset="1" stopColor="#d7e6de" stopOpacity=".3" />
            </linearGradient>
          </defs>
          <text x="10" y="210" textLength="1420" lengthAdjust="spacingAndGlyphs" fill="url(#wmg2)">
            SHREYA MHATRE
          </text>
        </svg>
        <div className="m-only m-script pre" id="mscript" aria-hidden="true">AI-ML &amp;<br />Cloud Engineer</div>
        <div className="m-only m-badge pre" id="mbadge" aria-hidden="true" />

        <div className="navrow">
          <button className="tag t1 pre" id="t1">my studio</button>
          <a className="tag t4 pre" id="t4" href="#discuss">discuss a project</a>
          <a className="tag t3 pre" id="t3" href="#academics">academics</a>
          <a className="tag t7 pre" id="t7" href="#achievements">achievements</a>
          <a className="tag t5 pre" id="t5" href="#experience">experience</a>
          <a className="tag t6 pre" id="t6" href="#contact">contact</a>
        </div>

        <button className="logo" id="logo">SHREYA MHATRE</button>

        <div className="hint pre" id="hint">
          <span className="line" />
          <span>scroll into the work</span>
        </div>

        <div className="ticket" id="ticket">
          <i className="hole a" /><i className="hole b" /><i className="hole c" /><i className="hole d" />
          <h2 id="tTitle" />
          <div className="rows" id="tRows"><div /><div /><div /></div>
        </div>
        <div className="desc" id="desc">
          <div className="k" id="dKey" />
          <p id="dText" />
          <div className="num" id="dNum" />
        </div>

        <button className="nav-case prev" id="prev" aria-label="previous case">
          <span className="c">
            <svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </span>
          <span className="l">previous <br />case</span>
        </button>
        <button className="nav-case next" id="next" aria-label="next case">
          <span className="c">
            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
          <span className="l">next <br />case</span>
        </button>
      </div>
    </div>
  )
}

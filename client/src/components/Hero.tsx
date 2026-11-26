import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { assets, content } from '../content'

const EASE_DRAWER = 'cubic-bezier(0.76, 0, 0.24, 1)'

const delay = (ms: number) => ({ animationDelay: `${ms}ms` })

export default function Hero() {
  const [open, setOpen] = useState(false)

  // lock page scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const linkCls = 'transition-opacity duration-300 hover:opacity-60'

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-black font-hn text-cream">
      {/* BG image */}
      <img
        src={assets.background}
        alt=""
        className="anim-fade-in absolute inset-0 h-full w-full object-cover"
      />

      {/* Marquee name */}
      <div
        className="anim-fade-up absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
        style={delay(500)}
      >
        <div className="marquee flex w-max whitespace-nowrap font-display text-[16vh] leading-none tracking-tight text-cream sm:text-[26vh]">
          <span className="pr-[6vw]">{content.fullName}&nbsp;</span>
          <span className="pr-[6vw]" aria-hidden="true">
            {content.fullName}&nbsp;
          </span>
        </div>
      </div>

      {/* Cream rule */}
      <div
        className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-cream sm:inset-x-10 sm:bottom-28"
        style={delay(1200)}
      />

      {/* Desktop + mobile footer */}
      <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed text-cream sm:z-10 sm:px-10 sm:pb-8 sm:text-sm">
        <div className="anim-fade-up" style={delay(1400)}>
          {content.footerLeft.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="anim-fade-up text-right" style={delay(1550)}>
          {content.footerRight.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </footer>

      {/* Front portrait (cutout) */}
      <img
        src={assets.portrait}
        alt="Portrait"
        className="anim-rise-in pointer-events-none absolute inset-x-0 top-0 z-20 w-full object-cover max-sm:h-[calc(100%-5.5rem)] sm:inset-0 sm:h-full"
        style={delay(300)}
      />

      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <a
          href="#"
          className="anim-fade-up font-hn text-lg tracking-wide text-cream"
          style={delay(800)}
        >
          {content.brand}
        </a>

        <div className="hidden items-start gap-16 sm:flex lg:gap-24">
          <span className="anim-fade-up text-sm text-cream" style={delay(900)}>
            {content.year}
          </span>
          <nav className="flex flex-col gap-0.5 text-sm">
            {content.nav.map((label, i) => (
              <a
                key={label}
                href="#"
                className={`anim-fade-up text-cream ${linkCls}`}
                style={delay(1000 + i * 80)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-0.5 text-sm">
            {content.social.map((label, i) => (
              <a
                key={label}
                href="#"
                className={`anim-fade-up text-cream ${linkCls}`}
                style={delay(1150 + i * 80)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Hamburger (mobile) — outside the header so it stays above the drawer */}
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="anim-fade-up absolute right-[17px] top-[17px] z-50 flex h-10 w-10 items-center justify-center sm:hidden"
        style={delay(900)}
      >
        <span className="relative block h-4 w-6">
          <span
            className="absolute left-0 top-0 block h-[1.5px] w-full bg-cream"
            style={{
              transform: open ? 'translateY(7.25px) rotate(45deg)' : 'none',
              transition: `transform 500ms ${EASE_DRAWER}`,
            }}
          />
          <span
            className="absolute left-0 top-1/2 block h-[1.5px] w-full -translate-y-1/2 bg-cream"
            style={{ opacity: open ? 0 : 1, transition: 'opacity 300ms ease' }}
          />
          <span
            className="absolute bottom-0 left-0 block h-[1.5px] w-full bg-cream"
            style={{
              transform: open ? 'translateY(-7.25px) rotate(-45deg)' : 'none',
              transition: `transform 500ms ${EASE_DRAWER}`,
            }}
          />
        </span>
      </button>

      {/* Mobile drawer */}
      <div className="sm:hidden">
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
            open ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />
        <aside
          inert={!open}
          aria-hidden={!open}
          className="fixed right-0 top-0 z-40 flex h-full w-[80%] max-w-sm flex-col justify-center gap-12 bg-[#141414] px-8 py-10 text-cream"
          style={{
            transform: open ? 'translateX(0)' : 'translateX(100%)',
            transition: `transform 600ms ${EASE_DRAWER}`,
          }}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute right-6 top-6 text-cream"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'rotate(0deg)' : 'rotate(90deg)',
              transition: `opacity 500ms ease ${open ? 300 : 0}ms, transform 500ms ${EASE_DRAWER} ${
                open ? 300 : 0
              }ms`,
            }}
          >
            <X size={26} strokeWidth={1.5} />
          </button>

          <div>
            <p
              className="mb-5 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-700"
              style={{
                transitionDelay: open ? '250ms' : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(1rem)',
              }}
            >
              {content.drawer.nav}
            </p>
            <nav className="flex flex-col gap-2">
              {content.nav.map((label, i) => (
                <a
                  key={label}
                  href="#"
                  onClick={() => setOpen(false)}
                  className="text-4xl transition-all duration-700"
                  style={{
                    transitionDelay: open ? `${300 + i * 80}ms` : '0ms',
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0)' : 'translateY(1.5rem)',
                  }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p
              className="mb-4 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-700"
              style={{
                transitionDelay: open ? '500ms' : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(1rem)',
              }}
            >
              {content.drawer.social}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {content.social.map((label, i) => (
                <a
                  key={label}
                  href="#"
                  className="transition-all duration-700"
                  style={{
                    transitionDelay: open ? `${550 + i * 60}ms` : '0ms',
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0)' : 'translateY(1rem)',
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

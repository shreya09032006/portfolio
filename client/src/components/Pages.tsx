import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Academics from './Academics'
import Achievements from './Achievements'
import Discuss from './Discuss'
import Experience from './Experience'
import Contact from './Contact'
import './pages.css'

export type PageId = 'academics' | 'achievements' | 'discuss' | 'experience' | 'contact'
type Layer = { id: PageId; key: number; x: number; y: number; closing?: boolean }
type NavItem = { id: string; label: string; page?: PageId }

const NAV: NavItem[] = [
  { id: 'studio', label: 'my studio' },
  { id: 'discuss', label: 'discuss a project', page: 'discuss' },
  { id: 'academics', label: 'academics', page: 'academics' },
  { id: 'achievements', label: 'achievements', page: 'achievements' },
  { id: 'experience', label: 'experience', page: 'experience' },
  { id: 'contact', label: 'contact', page: 'contact' },
]

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const reach = (x: number, y: number) => Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.06

type LayerProps = {
  layer: Layer
  onItem: (it: NavItem, el: HTMLElement) => void
  go: (page: PageId, el: HTMLElement) => void
  onRevealed: (key: number) => void
  onClosed: () => void
}

function LayerView({ layer, onItem, go, onRevealed, onClosed }: LayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [initClip] = useState(() => (reduce() ? undefined : `circle(0px at ${layer.x}px ${layer.y}px)`))

  /* reveal: a circle of this page grows out of the button you pressed */
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduce()) { el.style.clipPath = 'none'; onRevealed(layer.key); return }
    const a = el.animate(
      [{ clipPath: `circle(0px at ${layer.x}px ${layer.y}px)` }, { clipPath: `circle(${reach(layer.x, layer.y)}px at ${layer.x}px ${layer.y}px)` }],
      { duration: 1000, easing: 'cubic-bezier(.75,0,.2,1)', fill: 'forwards' },
    )
    a.finished.then(() => { el.style.clipPath = 'none'; a.cancel(); onRevealed(layer.key) }).catch(() => {})
    return () => a.cancel()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  /* close: the circle shrinks back into "my studio" */
  useEffect(() => {
    const el = ref.current
    if (!el || !layer.closing) return
    if (reduce()) { onClosed(); return }
    const a = el.animate(
      [{ clipPath: `circle(${reach(layer.x, layer.y)}px at ${layer.x}px ${layer.y}px)` }, { clipPath: `circle(0px at ${layer.x}px ${layer.y}px)` }],
      { duration: 800, easing: 'cubic-bezier(.7,0,.25,1)', fill: 'forwards' },
    )
    a.finished.then(() => onClosed()).catch(() => {})
    return () => a.cancel()
  }, [layer.closing]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="pg" ref={ref} style={{ clipPath: initClip }}>
      <div className="pg-fx" aria-hidden><i /><i /><i /></div>
      <div className="pg-scroll">
        {layer.id === 'academics' ? <Academics go={go} /> : layer.id === 'discuss' ? <Discuss /> : layer.id === 'experience' ? <Experience /> : layer.id === 'contact' ? <Contact /> : <Achievements />}
      </div>
      {layer.id === 'academics' && (
        <button className="pg-hint" onClick={(e) => go('achievements', e.currentTarget)}>
          scroll down · achievements <i>↓</i>
        </button>
      )}
      {layer.id === 'achievements' && (
        <button className="pg-hint" onClick={(e) => go('experience', e.currentTarget)}>
          scroll down · experience <i>↓</i>
        </button>
      )}
      {layer.id === 'experience' && (
        <button className="pg-hint" onClick={(e) => go('contact', e.currentTarget)}>
          scroll down · contact <i>↓</i>
        </button>
      )}
      <div className="navrow pg-nav">
        {NAV.map((it, i) => (
          <button
            key={it.id}
            className={'tag pg-tag' + (it.page === layer.id ? ' on' : '')}
            style={{ animationDelay: 0.45 + i * 0.07 + 's' }}
            onClick={(e) => onItem(it, e.currentTarget)}
          >
            {it.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Pages() {
  const [layers, setLayers] = useState<Layer[]>([])
  const ref = useRef(layers)
  ref.current = layers
  const lock = useRef(false)
  const keyN = useRef(0)
  const navT = useRef(0)

  const open = useCallback((id: PageId, x: number, y: number) => {
    if (lock.current) return
    const top = ref.current[ref.current.length - 1]
    if (top && top.id === id) return
    lock.current = true
    navT.current = performance.now()
    setLayers((l) => [...l, { id, key: ++keyN.current, x, y }])
  }, [])

  const revealed = useCallback((key: number) => {
    setLayers((l) => l.filter((L) => L.key >= key))
    lock.current = false
  }, [])

  const close = useCallback((x: number, y: number) => {
    if (lock.current || !ref.current.length) return
    lock.current = true
    navT.current = performance.now()
    setLayers((l) => l.map((L, i) => (i === l.length - 1 ? { ...L, closing: true, x, y } : L)))
  }, [])

  const goCase = useRef(false)
  const closed = useCallback(() => {
    setLayers([])
    lock.current = false
    if (goCase.current) {
      goCase.current = false
      setTimeout(() => (window as any).__hal?.toCaseSoon?.(), 120)
    }
  }, [])

  const center = (el: HTMLElement) => {
    const r = el.getBoundingClientRect()
    return [r.left + r.width / 2, r.top + r.height / 2] as const
  }
  const onItem = useCallback((it: NavItem, el: HTMLElement) => {
    const [x, y] = center(el)
    if (it.id === 'studio') {
      /* the laptop page sits under the overlay: send it home first so it never flashes while we reveal */
      const h = (window as any).__hal
      if (h && h.mode === 'case') { h.toHero(); setTimeout(() => close(x, y), 750) } else close(x, y)
    }
    else if (it.id === 'discuss') { if (ref.current.length) { goCase.current = true; close(x, y) } }
    else if (it.page) open(it.page, x, y)
  }, [open, close])
  const go = useCallback((page: PageId, el: HTMLElement) => { const [x, y] = center(el); open(page, x, y) }, [open])

  /* hero nav buttons announce themselves with this event */
  useEffect(() => {
    const h = (e: Event) => {
      const d = (e as CustomEvent).detail
      open(d.page, d.x, d.y)
    }
    window.addEventListener('hal:nav', h)
    return () => window.removeEventListener('hal:nav', h)
  }, [open])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !ref.current.length || document.querySelector('.lb')) return
      const first = document.querySelector('.pg-nav .tag') as HTMLElement | null
      const [x, y] = first ? center(first) : [60, 30]
      close(x, y)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [close])

  /* scroll / swipe / arrow keys move through the pages: studio > ... > academics > achievements */
  useEffect(() => {
    const ORDER: PageId[] = ['academics', 'achievements', 'experience', 'contact']
    let lastScroll = 0
    const scroller = () => {
      const all = document.querySelectorAll('.pg-scroll')
      return (all[all.length - 1] as HTMLElement) || null
    }
    const edges = (s: HTMLElement) => ({
      top: s.scrollTop <= 1,
      bottom: s.scrollTop + s.clientHeight >= s.scrollHeight - 2,
    })
    const step = (dir: 1 | -1) => {
      const L = ref.current[ref.current.length - 1]
      if (!L || lock.current || L.closing || L.id === 'discuss') return
      const now = performance.now()
      if (now - navT.current < 1300) return
      const i = ORDER.indexOf(L.id)
      const W = innerWidth, H = innerHeight
      if (dir > 0) {
        if (i < ORDER.length - 1) open(ORDER[i + 1], W / 2, H)
      } else {
        if (i > 0) open(ORDER[i - 1], W / 2, 0)
        else close(W / 2, 0)
      }
    }
    const onScroll = () => { lastScroll = performance.now() }
    const wheel = (e: WheelEvent) => {
      if (!ref.current.length || document.querySelector('.lb')) return
      const s = scroller()
      if (!s || Math.abs(e.deltaY) < 14) return
      if (performance.now() - lastScroll < 260) return
      const ed = edges(s)
      if (e.deltaY > 0 && ed.bottom) step(1)
      else if (e.deltaY < 0 && ed.top) step(-1)
    }
    let ty = 0
    const ts = (e: TouchEvent) => { ty = e.touches[0].clientY }
    const te = (e: TouchEvent) => {
      if (!ref.current.length || document.querySelector('.lb')) return
      const s = scroller()
      if (!s) return
      const dy = e.changedTouches[0].clientY - ty
      if (Math.abs(dy) < 70) return
      const ed = edges(s)
      if (dy < 0 && ed.bottom) step(1)
      else if (dy > 0 && ed.top) step(-1)
    }
    const key = (e: KeyboardEvent) => {
      if (!ref.current.length || document.querySelector('.lb')) return
      const s = scroller()
      if (!s) return
      const down = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' '
      const up = e.key === 'ArrowUp' || e.key === 'PageUp'
      if (!down && !up) return
      e.preventDefault()
      const ed = edges(s)
      if (down) { if (ed.bottom) step(1); else s.scrollBy({ top: e.key === 'ArrowDown' ? 140 : s.clientHeight * 0.85, behavior: 'smooth' }) }
      else { if (ed.top) step(-1); else s.scrollBy({ top: e.key === 'ArrowUp' ? -140 : -s.clientHeight * 0.85, behavior: 'smooth' }) }
    }
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('touchstart', ts, { passive: true })
    window.addEventListener('touchend', te, { passive: true })
    window.addEventListener('keydown', key)
    document.addEventListener('scroll', onScroll, true)
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('touchstart', ts)
      window.removeEventListener('touchend', te)
      window.removeEventListener('keydown', key)
      document.removeEventListener('scroll', onScroll, true)
    }
  }, [open, close])

  /* tells the hero engine to stop listening to wheel / keys / touch */
  useEffect(() => {
    document.body.classList.toggle('page-open', layers.length > 0)
    return () => document.body.classList.remove('page-open')
  }, [layers.length])

  return (
    <>
      {layers.map((L) => (
        <LayerView key={L.key} layer={L} onItem={onItem} go={go} onRevealed={revealed} onClosed={closed} />
      ))}
    </>
  )
}

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export type LbItem = { src: string; title: string; sub: string }

type Props = {
  items: LbItem[]
  index: number
  from?: DOMRect | null
  onIndex: (i: number) => void
  onClose: () => void
}

/* Full-screen viewer. Opens by flying out of the thumbnail (FLIP), arrows / swipe to move, click image to zoom. */
export default function Lightbox({ items, index, from, onIndex, onClose }: Props) {
  const imgRef = useRef<HTMLImageElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(false)
  const first = useRef(true)
  const item = items[index]

  useLayoutEffect(() => {
    const img = imgRef.current
    if (!img) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (first.current && from && !reduce) {
      first.current = false
      const run = () => {
        const to = img.getBoundingClientRect()
        if (!to.width) return
        const sx = from.width / to.width
        const sy = from.height / to.height
        img.animate(
          [
            { transformOrigin: '0 0', transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${sx},${sy})`, borderRadius: '10px' },
            { transformOrigin: '0 0', transform: 'none', borderRadius: '4px' },
          ],
          { duration: 650, easing: 'cubic-bezier(.2,.9,.2,1)' },
        )
      }
      if (img.complete) run()
      else img.addEventListener('load', run, { once: true })
    } else if (!reduce) {
      img.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' })
    }
    first.current = false
  }, [index]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setZoom(false)
    if (boxRef.current) boxRef.current.scrollTo(0, 0)
  }, [index])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      else if (e.key === 'ArrowRight' && index < items.length - 1) onIndex(index + 1)
      else if (e.key === 'ArrowLeft' && index > 0) onIndex(index - 1)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [index, items.length, onIndex, onClose])

  const tx = useRef(0)
  return (
    <div
      className="lb"
      role="dialog"
      aria-label={item.title}
      onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('lb-scroll')) onClose() }}
      onTouchStart={(e) => { tx.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (zoom) return
        const dx = e.changedTouches[0].clientX - tx.current
        if (Math.abs(dx) > 60) { if (dx < 0 && index < items.length - 1) onIndex(index + 1); else if (dx > 0 && index > 0) onIndex(index - 1) }
      }}
    >
      <div className="lb-top">
        <div className="lb-title">
          <b>{item.title}</b>
          <span>{item.sub}</span>
        </div>
        <div className="lb-count">{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</div>
        <button className="lb-x" onClick={onClose} aria-label="Close">✕</button>
      </div>

      <div className={'lb-scroll' + (zoom ? ' zoomed' : '')} ref={boxRef}>
        <img
          ref={imgRef}
          className={'lb-img' + (zoom ? ' zoom' : '')}
          src={item.src}
          alt={item.title}
          onClick={() => setZoom((z) => !z)}
          draggable={false}
        />
      </div>

      {index > 0 && <button className="lb-nav lb-prev" onClick={() => onIndex(index - 1)} aria-label="Previous">←</button>}
      {index < items.length - 1 && <button className="lb-nav lb-next" onClick={() => onIndex(index + 1)} aria-label="Next">→</button>}
      <div className="lb-hint">{zoom ? 'click to fit' : 'click to zoom'} · ← → to browse · esc to close</div>
    </div>
  )
}

import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'

const ctl =
  'font-mono text-[11px] uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white'

export default function Lightbox({ images, index, onClose, onNavigate }) {
  const open = index !== null && index >= 0

  const prev = useCallback(
    (e) => {
      e?.stopPropagation()
      onNavigate((index - 1 + images.length) % images.length)
    },
    [index, images.length, onNavigate],
  )
  const next = useCallback(
    (e) => {
      e?.stopPropagation()
      onNavigate((index + 1) % images.length)
    },
    [index, images.length, onNavigate],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, prev, next])

  if (!open) return null
  const current = images[index]

  return createPortal(
    <div
      onClick={(e) => {
        e.stopPropagation()
        onClose()
      }}
      className="fixed inset-0 z-[60] flex flex-col bg-[#0d0c0b]/95"
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <span className="font-mono text-[11px] tracking-[0.14em] text-white/50">
          {index + 1} / {images.length}
        </span>
        <button onClick={onClose} className={ctl}>
          Close <span aria-hidden>×</span>
        </button>
      </div>

      <figure onClick={(e) => e.stopPropagation()} className="flex min-h-0 flex-1 flex-col items-center justify-center px-4">
        <img src={current.src} alt={current.caption || ''} className="max-h-[78vh] w-auto object-contain" />
        {current.caption && <figcaption className="mt-4 text-center text-sm text-white/70">{current.caption}</figcaption>}
      </figure>

      {images.length > 1 && (
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <button onClick={prev} className={ctl}>
            <span aria-hidden>←</span> Previous
          </button>
          <button onClick={next} className={ctl}>
            Next <span aria-hidden>→</span>
          </button>
        </div>
      )}
    </div>,
    document.body,
  )
}

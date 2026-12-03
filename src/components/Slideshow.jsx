import { useEffect, useRef, useState } from 'react'
import { useFit } from './FitImage'

const HOLD = 5500 // ms each picture stays before the next fades in
const FADE = 1400 // ms crossfade
const FRAME = 3 / 2 // most event photos are 3:2, so they fill it

// One picture of the slideshow. Only a picture that fills the frame gets the
// slow zoom: zooming a fitted slide would push its edges back out of view.
function Slide({ slide, active, still }) {
  const [fit, onLoad] = useFit(FRAME)
  const zoom = active && !still && fit === 'cover'
  return (
    <img
      src={slide.src}
      alt={slide.caption || ''}
      loading="lazy"
      onLoad={onLoad}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: `${FADE}ms, ${HOLD + FADE * 2}ms`,
        transitionTimingFunction: 'ease-in-out, linear',
      }}
      className={`absolute inset-0 h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${
        active ? 'opacity-100' : 'opacity-0'
      } ${zoom ? 'scale-[1.03]' : 'scale-100'}`}
    />
  )
}

// Slow crossfade between pictures. Runs only while on screen, and stays still
// for visitors who ask for less motion.
export default function Slideshow({ slides, onOpen, label }) {
  const [i, setI] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)
  const still =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || still || slides.length < 2) return
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), HOLD)
    return () => clearTimeout(t)
  }, [i, visible, still, slides.length])

  return (
    <figure ref={ref}>
      <button
        onClick={onOpen}
        aria-label={`Open ${label}`}
        className="relative block aspect-[3/2] w-full overflow-hidden bg-ink/[0.05]"
      >
        {slides.map((s, n) => (
          <Slide key={s.src} slide={s} active={n === i} still={still} />
        ))}
      </button>

      <figcaption className="mt-3 flex items-center justify-between gap-4">
        <span className="min-h-[1.25rem] text-xs text-faint">{slides[i]?.caption}</span>
        {slides.length > 1 && (
          <span className="flex shrink-0 gap-1.5" role="tablist" aria-label="Pictures">
            {slides.map((s, n) => (
              <button
                key={s.src}
                role="tab"
                aria-selected={n === i}
                aria-label={`Picture ${n + 1}`}
                onClick={() => setI(n)}
                className="group py-2"
              >
                <span
                  className={`block h-px w-6 transition-colors duration-500 ${
                    n === i ? 'bg-ink' : 'bg-rule group-hover:bg-faint'
                  }`}
                />
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  )
}

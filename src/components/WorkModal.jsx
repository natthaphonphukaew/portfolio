import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from './Lightbox'
import FitImage from './FitImage'

// Case study sheet: cover, title, a meta ledger, the story, then pictures.
export default function WorkModal({ work, onClose }) {
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (!work) return
    setLightbox(null)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [work])

  useEffect(() => {
    if (!work) return
    const onKey = (e) => e.key === 'Escape' && lightbox === null && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [work, onClose, lightbox])

  const meta = work
    ? [
        ['Year', work.yearLabel],
        ['Type', work.type],
        ['Role', work.role],
        ['Team', work.team],
        ['Recognition', work.award],
      ].filter(([, v]) => v)
    : []

  const links = work
    ? [
        ...(work.docUrl ? [{ label: work.docLabel || 'View report', url: work.docUrl }] : []),
        ...(work.links || []),
      ]
    : []

  return createPortal(
    <AnimatePresence>
      {work && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-center bg-ink/40 sm:p-8"
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-4xl overflow-y-auto overscroll-contain bg-sheet"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-sheet/95 px-5 py-3 backdrop-blur-sm sm:px-10">
              <span className="label">{work.subtitle}</span>
              <button onClick={onClose} className="label transition-colors hover:text-ink">
                Close <span aria-hidden>×</span>
              </button>
            </div>

            <div className="px-5 pb-12 pt-8 sm:px-10 sm:pt-10">
              <h2 id="work-title" className="serif text-5xl leading-[1] sm:text-7xl">
                {work.title}
              </h2>

              <div className="mt-8 aspect-[16/9] w-full bg-ink/[0.05]">
                <FitImage key={work.cover} src={work.cover} frameRatio={16 / 9} />
              </div>

              <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
                <dl className="text-sm md:col-span-4">
                  {meta.map(([k, v]) => (
                    <div key={k} className="border-t border-rule py-2.5">
                      <dt className="label">{k}</dt>
                      <dd className={`mt-1 ${k === 'Recognition' ? 'text-accent' : ''}`}>{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="md:col-span-8">
                  <div className="space-y-5 text-[16px] leading-relaxed text-muted">
                    {work.description.map((p, i) => (
                      <p key={i} className={i === 0 ? 'text-ink' : undefined}>
                        {p}
                      </p>
                    ))}
                  </div>

                  {work.highlights?.length > 0 && (
                    <>
                      <h3 className="label mb-3 mt-10">Highlights</h3>
                      <ol className="text-[15px]">
                        {work.highlights.map((h, i) => (
                          <li key={i} className="grid grid-cols-[2rem_1fr] border-t border-rule py-2.5">
                            <span className="font-mono text-xs leading-6 text-faint">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}

                  <p className="mt-8 text-sm text-faint">{work.tags.join(' / ')}</p>

                  {links.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
                      {links.map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link">
                          {l.label} <span aria-hidden>↗</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {work.gallery?.length > 0 && (
                <div className="mt-14">
                  <h3 className="label mb-4 border-t border-rule pt-4">Gallery</h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {work.gallery.map((img, i) => (
                      <figure key={i}>
                        <button
                          onClick={() => setLightbox(i)}
                          className="group block aspect-[3/2] w-full overflow-hidden bg-ink/[0.05]"
                          aria-label={`Enlarge: ${img.caption || `image ${i + 1}`}`}
                        >
                          <FitImage
                            src={img.src}
                            alt={img.caption || ''}
                            frameRatio={3 / 2}
                            loading="lazy"
                            className="transition-opacity duration-300 group-hover:opacity-85"
                          />
                        </button>
                        {img.caption && (
                          <figcaption className="mt-2 text-xs leading-snug text-faint">{img.caption}</figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.article>

          <Lightbox
            images={work.gallery || []}
            index={lightbox}
            onClose={() => setLightbox(null)}
            onNavigate={setLightbox}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

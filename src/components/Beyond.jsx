import { useState } from 'react'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import Slideshow from './Slideshow'
import Lightbox from './Lightbox'
import WorkModal from './WorkModal'
import { service, recognition } from '../data/beyond'
import { works } from '../data/works'

const certificates = recognition.map((r) => ({ src: r.certificate, caption: `${r.title} — ${r.issuer}` }))

// One volunteering spread: the same slideshow + text rhythm as the featured work.
function ServiceItem({ item, flip, onOpen }) {
  const meta = [
    ['Role', item.role],
    ['When', item.when],
    ['Scale', item.scale],
  ]
  return (
    <Reveal as="article" className="grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:gap-8 sm:py-14">
      <div className={`md:col-span-7 ${flip ? 'md:order-2 md:col-start-6' : ''}`}>
        <Slideshow slides={item.slides} label={`${item.title} photos`} onOpen={onOpen} />
      </div>

      <div className={`flex flex-col md:col-span-5 ${flip ? 'md:order-1 md:col-start-1' : ''}`}>
        <p className="label">
          Volunteer <span className="mx-1.5">·</span> {item.when.slice(-4)}
        </p>
        <h4 className="serif mt-4 text-4xl leading-[1.1] sm:text-[2.75rem]">{item.title}</h4>
        <p className="mt-2 text-[15px] text-muted">{item.where}</p>

        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
          {item.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <dl className="mt-6 text-sm">
          {meta.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-rule py-2.5">
              <dt className="text-faint">{k}</dt>
              <dd className={k === 'Role' ? 'text-accent' : undefined}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  )
}

export default function Beyond() {
  // Which picture set the lightbox shows, and where in it.
  const [box, setBox] = useState({ images: [], index: null })
  const [work, setWork] = useState(null)

  const open = (images, index = 0) => setBox({ images, index })

  return (
    <section id="beyond" className="scroll-mt-16 py-16 sm:py-24">
      <div className="page">
        <SectionHead number="03" label="Beyond class" title="Teaching & recognition" />

        <Reveal as="h3" className="serif text-3xl sm:text-4xl">
          Volunteering
        </Reveal>
        <div className="mt-6">
          {service.map((s, i) => (
            <ServiceItem key={s.slug} item={s} flip={i % 2 === 1} onOpen={() => open(s.slides)} />
          ))}
        </div>

        <div className="mt-16 sm:mt-24">
          <Reveal className="mb-6">
            <h3 className="serif text-3xl sm:text-4xl">Recognition</h3>
            <p className="mt-2 max-w-lg text-[15px] text-muted">
              Scholarships and certificates — open any one to see the original.
            </p>
          </Reveal>

          <ul className="border-b border-rule">
            {recognition.map((r, i) => {
              const related = r.work && works.find((w) => w.slug === r.work)
              return (
                <Reveal
                  as="li"
                  key={r.title}
                  className="grid gap-x-8 gap-y-2 border-t border-rule py-5 md:grid-cols-12 md:items-baseline"
                >
                  <span className="font-mono text-xs text-faint md:col-span-1">{r.year}</span>
                  <div className="md:col-span-7">
                    <p className="serif text-2xl leading-tight">{r.title}</p>
                    <p className="mt-1 text-[15px] text-muted">
                      {r.issuer} <span className="mx-1.5 text-faint">·</span> {r.note}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] md:col-span-4 md:justify-end">
                    <button onClick={() => open(certificates, i)} className="link">
                      Certificate
                    </button>
                    {related && (
                      <button onClick={() => setWork(related)} className="link">
                        {related.title} <span aria-hidden>→</span>
                      </button>
                    )}
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>

      <Lightbox
        images={box.images}
        index={box.index}
        onClose={() => setBox((b) => ({ ...b, index: null }))}
        onNavigate={(index) => setBox((b) => ({ ...b, index }))}
      />
      <WorkModal work={work} onClose={() => setWork(null)} />
    </section>
  )
}

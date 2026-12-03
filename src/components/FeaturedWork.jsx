import Reveal from './Reveal'
import Slideshow from './Slideshow'

// A large, alternating slideshow + text spread for the projects that lead the page.
export default function FeaturedWork({ work, slides, number, flip, onOpen }) {
  const meta = [
    ['Role', work.role],
    ['Team', work.team],
    ['Recognition', work.award],
  ].filter(([, v]) => v)

  return (
    <Reveal as="article" className="grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:gap-8 sm:py-14">
      <div className={`md:col-span-7 ${flip ? 'md:order-2 md:col-start-6' : ''}`}>
        <Slideshow slides={slides} label={work.title} onOpen={() => onOpen(work)} />
      </div>

      <div className={`flex flex-col md:col-span-5 ${flip ? 'md:order-1 md:col-start-1' : ''}`}>
        <p className="label">
          {number} <span className="mx-1.5">·</span> {work.type} <span className="mx-1.5">·</span> {work.yearLabel}
        </p>
        <h3 className="serif mt-4 text-4xl leading-[1.1] sm:text-[2.75rem]">{work.title}</h3>
        <p className="mt-2 text-[15px] text-muted">{work.subtitle}</p>

        <p className="mt-6 line-clamp-4 text-[15px] leading-relaxed text-muted">{work.description[0]}</p>

        <dl className="mt-6 text-sm">
          {meta.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-rule py-2.5">
              <dt className="text-faint">{k}</dt>
              <dd className={k === 'Recognition' ? 'text-accent' : undefined}>{v}</dd>
            </div>
          ))}
        </dl>

        <button onClick={() => onOpen(work)} className="link mt-6 self-start text-[15px]">
          Read the case study <span aria-hidden>→</span>
        </button>
      </div>
    </Reveal>
  )
}

import { useMemo, useState } from 'react'
import { works, yearFilters } from '../data/works'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import FeaturedWork from './FeaturedWork'
import WorkRow from './WorkRow'
import WorkModal from './WorkModal'

// The competitions that open the section and the pictures each one cycles
// through — people first (the team, the stage, the award), then the work.
// File names are from that project's gallery in works.js. They are shown newest
// first, by their position in works.js (which is kept oldest → newest), so the
// order of this list does not matter.
const FEATURED = [
  { slug: 'nitmx-trust-provenance', slides: ['g7.jpg', 'cover.jpg', 'g4.jpg'] },
  { slug: 'hello-world-hippo', slides: ['g2.jpg', 'g4.jpg', 'g3.jpg', 'cover.png'] },
  { slug: 'cosaki', slides: ['g2.jpg', 'g3.jpg', 'g4.jpg', 'g5.jpg'] },
  { slug: 'axtra-mile', slides: ['cover.jpg', 'g1.jpg', 'g2.jpg'] },
  { slug: 'paw-guardian', slides: ['g5.jpg', 'cover.png', 'g3.jpg'] },
]

function resolveFeatured() {
  return FEATURED.map(({ slug, slides }) => {
    const at = works.findIndex((w) => w.slug === slug)
    if (at < 0) return null
    const work = works[at]
    const pics = slides
      .map((f) => work.gallery?.find((g) => g.src.endsWith(`/${f}`)))
      .filter(Boolean)
    return { at, work, slides: pics.length ? pics : [{ src: work.cover, caption: '' }] }
  })
    .filter(Boolean)
    .sort((a, b) => b.at - a.at)
}

export default function Works() {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)

  const featured = useMemo(resolveFeatured, [])

  // Newest first: works.js is kept in chronological order.
  const index = useMemo(() => {
    const list = filter === 'all' ? works : works.filter((w) => w.year === filter)
    return [...list].reverse()
  }, [filter])

  return (
    <section id="work" className="scroll-mt-16 py-16 sm:py-24">
      <div className="page">
        <SectionHead number="02" label="Portfolio" title="Selected work" />

        <div>
          {featured.map(({ work: w, slides }, i) => (
            <FeaturedWork
              key={w.slug}
              work={w}
              slides={slides}
              number={String(i + 1).padStart(2, '0')}
              flip={i % 2 === 1}
              onOpen={setActive}
            />
          ))}
        </div>

        {/* Full index */}
        <div className="mt-16 sm:mt-24">
          <Reveal className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="serif text-3xl sm:text-4xl">All work</h3>
              <p className="mt-2 max-w-lg text-[15px] text-muted">
                Hackathons, product builds and coursework across three years — open any row for the
                full story and gallery.
              </p>
            </div>

            <div role="tablist" aria-label="Filter by year" className="flex flex-wrap gap-x-5 gap-y-2">
              {yearFilters.map((f) => {
                const on = filter === f.key
                return (
                  <button
                    key={String(f.key)}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f.key)}
                    className={`border-b pb-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      on ? 'border-ink text-ink' : 'border-transparent text-faint hover:text-ink'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          </Reveal>

          <ul className="border-b border-rule">
            {index.map((w) => (
              <WorkRow key={w.slug} work={w} onOpen={setActive} />
            ))}
          </ul>
        </div>
      </div>

      <WorkModal work={active} onClose={() => setActive(null)} />
    </section>
  )
}

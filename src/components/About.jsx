import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { profile } from '../data/profile'

export default function About() {
  const { education } = profile
  const eduRows = [
    ['Degree', education.degree],
    ['Faculty', education.school],
    ['University', education.university],
    ['Standing', education.year],
    ['GPAX', education.gpax],
    ['Scholarship', education.scholarship],
  ]

  return (
    <section id="about" className="scroll-mt-16 py-16 sm:py-24">
      <div className="page">
        <SectionHead number="01" label="About" />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Bio */}
          <div className="md:col-span-7">
            {profile.about.map((p, i) => (
              <Reveal
                as="p"
                key={i}
                delay={i * 0.05}
                className={
                  i === 0
                    ? 'font-serif text-[1.4rem] leading-[1.5] sm:text-[1.6rem]'
                    : 'mt-6 text-[17px] leading-relaxed text-muted'
                }
              >
                {p}
              </Reveal>
            ))}

            <Reveal as="blockquote" className="mt-10 border-l-2 border-accent pl-5">
              <p className="label mb-2">In short</p>
              <p className="text-[17px] leading-relaxed">{profile.summary}</p>
            </Reveal>
          </div>

          {/* Education as a ledger */}
          <Reveal as="aside" className="md:col-span-4 md:col-start-9">
            <h3 className="label mb-3">Education</h3>
            <dl className="text-[15px]">
              {eduRows.map(([k, val]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-rule py-3">
                  <dt className="text-faint">{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Skills: group on the left, items as running text — no chips */}
        <div className="mt-20">
          <Reveal as="h3" className="serif mb-8 text-3xl sm:text-4xl">
            Skills &amp; toolkit
          </Reveal>
          <dl>
            {profile.skills.map((g) => (
              <Reveal
                key={g.group}
                className="grid gap-2 border-t border-rule py-5 md:grid-cols-12 md:gap-8"
              >
                <dt className="label pt-1 md:col-span-3">{g.group}</dt>
                <dd className="text-[15px] leading-relaxed md:col-span-9">
                  {g.items.map((s, i) => (
                    <span key={s}>
                      {s}
                      {i < g.items.length - 1 && <span className="mx-2 text-faint">/</span>}
                    </span>
                  ))}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { profile } from '../data/profile'

const rise = (delay) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const { education } = profile

  return (
    <section id="top" className="pb-16 pt-24 sm:pb-24 sm:pt-32">
      <div className="page grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <motion.p {...rise(0)} className="label">
            {profile.role}
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="serif mt-6 text-[3rem] leading-[1] sm:text-[4.75rem] lg:text-[5.5rem]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="serif mt-4 text-[1.75rem] italic leading-snug text-accent sm:text-[2.25rem]"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            {...rise(0.24)}
            className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.p {...rise(0.28)} className="mt-5 text-sm text-faint">
            {education.degree} · {education.university} · GPAX {education.gpax}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            <a href="#work" className="link">
              View selected work <span aria-hidden>↓</span>
            </a>
            <a href={profile.primaryContact.href} className="link">
              Get in touch <span aria-hidden>→</span>
            </a>
          </motion.div>
        </div>

        <motion.figure {...rise(0.2)} className="md:col-span-4 md:pt-10">
          <img
            src={profile.photo}
            alt={profile.name}
            loading="eager"
            className="aspect-[4/5] w-full max-w-[20rem] object-cover md:max-w-none"
          />
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-rule pt-3 text-sm">
            <span className="label">{profile.current.label}</span>
            <span className="text-right">{profile.current.value}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}

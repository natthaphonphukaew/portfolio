import Reveal from './Reveal'

// "01 — About" on a hairline rule, the way a magazine opens a section.
export default function SectionHead({ number, label, title }) {
  return (
    <Reveal className="mb-10 border-t border-rule pt-4 sm:mb-14">
      <p className="label">
        {number} <span className="mx-1.5">—</span> {label}
      </p>
      {title && <h2 className="serif mt-6 text-4xl leading-[1.05] sm:text-6xl">{title}</h2>}
    </Reveal>
  )
}

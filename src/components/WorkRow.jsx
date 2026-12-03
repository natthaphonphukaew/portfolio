// One line of the work index: year · title · role · recognition · arrow.
export default function WorkRow({ work, onOpen }) {
  return (
    <li className="border-t border-rule">
      <button
        onClick={() => onOpen(work)}
        className="group grid w-full grid-cols-[3.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 text-left md:grid-cols-12 md:gap-8"
      >
        <span className="font-mono text-xs text-faint md:col-span-1">{work.yearLabel}</span>

        <span className="md:col-span-5">
          <span className="serif block text-2xl leading-tight transition-colors group-hover:text-accent sm:text-[1.75rem]">
            {work.title}
          </span>
          <span className="mt-1 block text-sm text-muted">{work.subtitle}</span>
        </span>

        <span
          aria-hidden
          className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent md:order-last md:col-span-1 md:text-right"
        >
          →
        </span>

        <span className="col-span-2 col-start-2 text-sm text-muted md:col-span-3 md:col-start-auto">
          {work.role}
        </span>
        <span className="col-span-2 col-start-2 text-sm text-accent md:col-span-2 md:col-start-auto">
          {work.award}
        </span>
      </button>
    </li>
  )
}

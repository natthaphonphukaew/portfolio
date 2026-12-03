import SectionHead from './SectionHead'
import Reveal from './Reveal'
import { profile } from '../data/profile'

const labelFor = { email: 'Email', phone: 'Phone', linkedin: 'LinkedIn', instagram: 'Instagram', facebook: 'Facebook' }

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 pb-10 pt-16 sm:pt-24">
      <div className="page">
        <SectionHead number="04" label="Contact" />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <h2 className="serif text-5xl leading-[1] sm:text-7xl">
              Let’s build something <em className="text-accent">meaningful</em>.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
              Open to internships and opportunities in System Analysis, Business Analysis and product
              development. The fastest way to reach me is email.
            </p>
            <a
              href={profile.primaryContact.href}
              className="serif mt-8 inline-block break-all text-2xl underline decoration-accent decoration-1 underline-offset-[6px] transition-colors hover:text-accent sm:text-3xl"
            >
              {profile.primaryContact.label}
            </a>
          </Reveal>

          <Reveal as="dl" className="self-end text-[15px] md:col-span-4 md:col-start-9">
            {profile.contacts.map((c) => (
              <div key={c.type} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-rule py-3">
                <dt className="text-faint">{labelFor[c.type] || c.type}</dt>
                <dd>
                  <a
                    href={c.href}
                    target={c.type === 'email' || c.type === 'phone' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="link"
                  >
                    {c.label}
                  </a>
                </dd>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-3 border-t border-rule pt-5 text-sm text-faint sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top <span aria-hidden>↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

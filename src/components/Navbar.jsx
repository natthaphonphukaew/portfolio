import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { profile } from '../data/profile'

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#beyond', label: 'Activities' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ theme, toggle }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-paper/90 backdrop-blur-sm transition-[border-color] duration-300 ${
        scrolled ? 'border-b border-rule' : 'border-b border-transparent'
      }`}
    >
      <nav className="page flex h-14 items-center justify-between gap-4">
        <a href="#top" className="serif whitespace-nowrap text-xl leading-none sm:text-[22px]">
          {profile.name}
        </a>

        <div className="flex items-center gap-4 sm:gap-7">
          <ul className="flex items-center gap-4 text-sm sm:gap-7">
            {links.map((l) => (
              <li key={l.href} className={l.href === '#about' || l.href === '#beyond' ? 'hidden sm:block' : undefined}>
                <a href={l.href} className="text-muted transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle theme={theme} toggle={toggle} />
        </div>
      </nav>
    </header>
  )
}

// A plain word instead of a sun/moon icon: it says what the button does.
export default function ThemeToggle({ theme, toggle }) {
  const next = theme === 'dark' ? 'Light' : 'Dark'
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${next.toLowerCase()} mode`}
      className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-ink"
    >
      {next}
    </button>
  )
}

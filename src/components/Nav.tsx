import { useEffect } from 'react'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
]

// Highlights the link for the section in view: the last section whose top has passed the upper
// third of the viewport, or the last section once the page is scrolled to the bottom (so short
// final sections still get highlighted). aria-current mirrors the state for screen readers.
function useScrollSpy() {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.site-nav .sections a')]
    const targets = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    let frame = 0
    let currentIndex = -2

    const update = () => {
      frame = 0
      const line = innerHeight / 3
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      let index = -1
      if (atBottom) index = targets.length - 1
      else targets.forEach((t, i) => t.getBoundingClientRect().top <= line && (index = i))
      if (index === currentIndex) return
      currentIndex = index
      links.forEach((l, i) => {
        const on = i === index
        l.classList.toggle('target-current', on)
        if (on) l.setAttribute('aria-current', 'true')
        else l.removeAttribute('aria-current')
      })
      // Keep the active link visible in the horizontally scrolling mobile nav.
      const active = links[index]
      const list = active?.closest('ul')
      if (active && list && list.scrollWidth > list.clientWidth) {
        list.scrollTo({ left: active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' })
      }
    }
    const onScroll = () => (frame ||= requestAnimationFrame(update))

    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])
}

// Two-state toggle: follows the system by default; an override is stored only when it differs from the system.
function ThemeToggle() {
  const toggle = () => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')!
    const systemDark = matchMedia('(prefers-color-scheme: dark)').matches
    const renderedDark = meta.content === 'dark' || (meta.content === 'light dark' && systemDark)
    const target = renderedDark ? 'light' : 'dark'
    const matchesSystem = (target === 'dark') === systemDark
    try {
      if (matchesSystem) localStorage.removeItem('color-scheme')
      else localStorage.setItem('color-scheme', target)
    } catch {
      /* storage blocked: still apply for this visit */
    }
    meta.content = matchesSystem ? 'light dark' : target
  }

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== 'color-scheme') return
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')!.content = e.newValue ?? 'light dark'
    }
    addEventListener('storage', onStorage)
    return () => removeEventListener('storage', onStorage)
  }, [])

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <svg className="to-dark" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
        <path fill="currentColor" d="M21.64 13a1 1 0 0 0-1.05-.14 8.05 8.05 0 0 1-3.37.73A8.15 8.15 0 0 1 9.08 5.49a8.59 8.59 0 0 1 .25-2A1 1 0 0 0 8 2.36 10.14 10.14 0 1 0 22 14.05a1 1 0 0 0-.36-1.05Z" />
      </svg>
      <svg className="to-light" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
        <circle cx="12" cy="12" r="5" fill="currentColor" />
        <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
      <span className="visually-hidden to-dark">Switch to dark theme</span>
      <span className="visually-hidden to-light">Switch to light theme</span>
    </button>
  )
}

export default function Nav({ name }: { name: string }) {
  useScrollSpy()
  return (
    <nav className="site-nav" aria-label="Sections">
      <div className="inner">
        <a className="brand" href="#top">
          {name}
        </a>
        <ul className="sections">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.label}</a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  )
}

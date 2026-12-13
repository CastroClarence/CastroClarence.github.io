import { useEffect, useRef } from 'react'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
]

// Highlights the links (desktop list and mobile drawer) for the section in view: the last section whose top has passed the upper
// third of the viewport, or the last section once the page is scrolled to the bottom (so short
// final sections still get highlighted). aria-current mirrors the state for screen readers.
function useScrollSpy() {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.site-nav .sections a, .drawer .sections a')]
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
      const hash = index >= 0 ? `#${targets[index].id}` : ''
      links.forEach((l) => {
        const on = l.hash === hash
        l.classList.toggle('target-current', on)
        if (on) l.setAttribute('aria-current', 'true')
        else l.removeAttribute('aria-current')
      })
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

// Mobile navigation drawer: a modal <dialog> whose sheet is a scroll-snap stop, so it can be
// swiped closed natively; an IntersectionObserver closes the dialog once the sheet has left.
function MobileMenu() {
  const drawerRef = useRef<HTMLDialogElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLElement>(null)
  const openRef = useRef<HTMLButtonElement>(null)

  const closeDrawer = () => {
    const scroller = scrollerRef.current
    if (scroller) scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' })
  }

  const openDrawer = async () => {
    const drawer = drawerRef.current
    const scroller = scrollerRef.current
    if (!drawer || !scroller) return
    drawer.showModal()
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' })
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    }
    scroller.scrollTo({ left: 0, behavior: 'auto' })
  }

  useEffect(() => {
    const drawer = drawerRef.current!
    const scroller = scrollerRef.current!
    const sheet = sheetRef.current!
    const openBtn = openRef.current!

    const visibleThreshold = 1 / innerWidth
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)!
        if (!drawer.open) return
        if (entry.intersectionRatio < visibleThreshold) {
          drawer.close()
          openBtn.setAttribute('aria-expanded', 'false')
        }
        if (entry.intersectionRatio === 1) openBtn.setAttribute('aria-expanded', 'true')
      },
      { root: drawer, threshold: [visibleThreshold, 1] },
    )
    observer.observe(sheet)

    // Tap on the dimmed area (inside the dialog, outside the sheet) closes it.
    const onClick = (e: MouseEvent) => {
      if (!sheet.contains(e.target as Node)) closeDrawer()
    }
    const onCancel = (e: Event) => {
      if (!e.cancelable) return
      e.preventDefault()
      closeDrawer()
    }
    drawer.addEventListener('click', onClick)
    drawer.addEventListener('cancel', onCancel)

    // Backdrop fade fallback for browsers without scroll-driven animations.
    const onScroll = () => drawer.style.setProperty('--drawer-backdrop', String(1 - scroller.scrollLeft / sheet.offsetWidth))
    const fallback = !CSS.supports('animation-timeline: scroll()')
    if (fallback) scroller.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      drawer.removeEventListener('click', onClick)
      drawer.removeEventListener('cancel', onCancel)
      if (fallback) scroller.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <button
        ref={openRef}
        type="button"
        className="menu-button"
        aria-expanded="false"
        aria-controls="drawer"
        onClick={openDrawer}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
          <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span className="visually-hidden">Menu</span>
      </button>
      <dialog ref={drawerRef} className="drawer" id="drawer" aria-label="Site navigation">
        <div ref={scrollerRef} className="drawer-scroller">
          <nav ref={sheetRef} className="drawer-sheet" aria-label="Sections">
            <div className="drawer-head">
              <a className="brand" href="#top" onClick={closeDrawer}>
                Clarence Castro
              </a>
              <button type="button" className="drawer-close" aria-label="Close menu" autoFocus onClick={closeDrawer}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
                  <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <ul className="sections">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={closeDrawer}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  )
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
        <MobileMenu />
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

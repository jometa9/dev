import { useEffect, useState } from 'react'

// Sticky tabs that highlight the section currently on screen.
export default function SectionNav({ items }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) return setActive(items.at(-1).id)
      // Last section whose top has passed the line just under the nav.
      let current = items[0].id
      for (const { id } of items) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      setActive(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [items])

  return (
    <nav className="card section-nav" aria-label="Sections">
      {items.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className={`nav-tab${active === id ? ' active' : ''}`} aria-current={active === id ? 'true' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  )
}

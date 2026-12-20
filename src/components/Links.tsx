import type { LinkRef } from '../data/dashboardData'

export function Links({ links }: { links?: readonly LinkRef[] }) {
  if (!links?.length) return null
  return (
    <div className="links">
      {links.map((link) => (
        <a
          key={link.href}
          className="chip-link"
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.label}
        </a>
      ))}
    </div>
  )
}

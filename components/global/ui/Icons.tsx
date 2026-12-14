export function MenuMark({ open = false }: { open?: boolean }) {
  return (
    <svg className="menu-mark" aria-hidden="true" viewBox="0 0 30 24" fill="none">
      {open ? <path d="m6 5 15 14M6 19 21 5" /> : <path d="M2 7h16M2 12h25M2 17h17" />}
      <circle cx="24.5" cy="4.5" r="2.6" />
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <circle cx="8" cy="8" r="5.8" />
      <path d="m12.5 12.5 5 5" />
    </svg>
  )
}

export function UserIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <circle cx="10" cy="6.5" r="3.5" />
      <path d="M3.5 17.5c.8-3.4 3.2-5 6.5-5s5.7 1.6 6.5 5" />
    </svg>
  )
}

export function HeartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M10 16.8s-6.5-4.1-6.5-8.6A3.7 3.7 0 0 1 10 5.6a3.7 3.7 0 0 1 6.5 2.6c0 4.5-6.5 8.6-6.5 8.6Z" />
    </svg>
  )
}

export function ChevronDown() {
  return (
    <svg className="nav-caret" aria-hidden="true" viewBox="0 0 12 12" fill="none">
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

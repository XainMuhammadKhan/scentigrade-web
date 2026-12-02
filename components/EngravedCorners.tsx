export function EngravedCorners({ top = false }: { top?: boolean }) {
  return (
    <div className={top ? 'hero-engraving engraving-top' : 'hero-engraving'} aria-hidden="true">
      {['left', 'right'].map(side => (
        <svg key={side} className={'engraved-corner '+side} viewBox="0 0 156 64" fill="none">
          <path d="M2 2v31c0 15 12 27 27 27h125"/>
          <path d="M8 18v15c0 11.6 9.4 21 21 21h60"/>
          <path d="M2 31c0 13 8 23 22 24-3-12-10-21-22-24Z"/>
          <circle cx="96" cy="54" r="2"/>
        </svg>
      ))}
    </div>
  )
}

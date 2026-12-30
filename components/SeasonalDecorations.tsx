import { useEffect, useState, type CSSProperties } from 'react'

const flakes = Array.from({ length: 28 }, (_, index) => ({
  '--flake-left': `${(index * 37) % 100}%`,
  '--flake-delay': `${(index * 0.43) % 8}s`,
  '--flake-duration': `${7 + (index % 6)}s`,
  '--flake-size': `${6 + (index % 4) * 2}px`,
}))

export function isNewYearSeason(date = new Date()) {
  const month = date.getMonth()
  const day = date.getDate()
  return (month === 11 && day >= 24) || (month === 0 && day <= 14)
}

export function SeasonalSnow() {
  const [active, setActive] = useState(false)

  useEffect(() => setActive(isNewYearSeason()), [])

  if (!active) return null

  return <div className="seasonal-snow" aria-hidden="true">
    {flakes.map((flake, index) => <span key={index} style={flake as CSSProperties} />)}
  </div>
}

export function SeasonalHat() {
  const [active, setActive] = useState(false)

  useEffect(() => setActive(isNewYearSeason()), [])

  return active ? <span className="seasonal-hat" aria-hidden="true">🎅</span> : null
}

export function SeasonalFooterDecor() {
  const [active, setActive] = useState(false)

  useEffect(() => setActive(isNewYearSeason()), [])

  if (!active) return null

  return <div className="seasonal-footer-decor" aria-hidden="true">
    {/* Generated transparent artwork keeps the decoration crisp without emoji-style placeholders. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}<img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/christmas-footer-garland.png`} alt="" />
    <span className="seasonal-footer-snow">{flakes.slice(0, 12).map((flake, index) => <i key={index} style={flake as CSSProperties} />)}</span>
  </div>
}

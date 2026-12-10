// Optional: live countdown to the show (award-show sites like the Grammys lead with one).
// Usage — in the Hero component, under the date/venue block:
//   import Countdown from './Countdown'
//   ...
//   <Countdown />
// Styles are already in site-theme.css. Hides itself once the show starts.
import { useEffect, useState } from 'react'

const SHOW_START = new Date('2027-02-19T09:00:00+08:00')

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const ms = SHOW_START - now
  if (ms <= 0) return null

  const units = [
    ['Days', Math.floor(ms / 86400000)],
    ['Hours', Math.floor(ms / 3600000) % 24],
    ['Mins', Math.floor(ms / 60000) % 60],
    ['Secs', Math.floor(ms / 1000) % 60],
  ]

  return (
    <div className="countdown" role="timer" aria-label="Countdown to the show">
      {units.map(([label, value]) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-value">{String(value).padStart(2, '0')}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

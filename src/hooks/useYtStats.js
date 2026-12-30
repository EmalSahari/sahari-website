import { useEffect, useState } from 'react'
import { YT_FALLBACK, toStats } from '../data/youtube'

// One request per page load, shared by every component that asks.
let request = null

function loadStats() {
  if (!request) {
    request = fetch('/api/yt-stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data.subs !== 'number') return null
        return toStats(data)
      })
      .catch(() => null)
  }
  return request
}

/** Live YouTube totals, with the fallback figures until (or unless) they load. */
export default function useYtStats() {
  const [stats, setStats] = useState(YT_FALLBACK)

  useEffect(() => {
    let alive = true
    loadStats().then((live) => {
      if (alive && live) setStats(live)
    })
    return () => {
      alive = false
    }
  }, [])

  return stats
}

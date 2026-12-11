import { Shield, Landmark, Orbit, HeartPulse, Plane, Lightbulb } from 'lucide-react'

// Fallback numbers, shown until /api/yt-stats answers (and on local dev, where
// the function does not run). Keep them as true lower bounds: the live totals
// replace them as soon as they load.
export const YT_FALLBACK = {
  subs: '100K+',
  views: '20M+',
}

// Round down so the figure stays true until the next refresh: 100,880 -> "100K+".
export function formatCount(n) {
  if (n >= 1e6) return `${Math.floor(n / 1e6)}M+`
  if (n >= 1e3) return `${Math.floor(n / 1e3)}K+`
  return `${Math.floor(n / 10) * 10}+`
}

export const fillStats = (text, stats) =>
  text.replaceAll('{subs}', stats.subs).replaceAll('{views}', stats.views)

// What the channel covers, described by area only. Names, handles and links
// stay off the site on purpose. `key` maps to yt.topic.<key> in the translations.
export const TOPICS = [
  { key: 'defense', Icon: Shield },
  { key: 'government', Icon: Landmark },
  { key: 'space', Icon: Orbit },
  { key: 'health', Icon: HeartPulse },
  { key: 'transport', Icon: Plane },
  { key: 'everyday', Icon: Lightbulb },
]

// Brands that have run a sponsored integration in one of the videos, newest first.
export const PAST_SPONSORS = ['World of Warships', 'Supremacy: World War 3']

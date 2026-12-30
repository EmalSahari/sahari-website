import { Scale, Shapes } from 'lucide-react'

// Round down so the figure stays true until the next refresh: 100,880 -> "100K+".
export function formatCount(n) {
  if (n >= 1e6) return `${Math.floor(n / 1e6)}M+`
  if (n >= 1e3) return `${Math.floor(n / 1e3)}K+`
  return `${Math.floor(n / 10) * 10}+`
}

// True lower bounds. They show until /api/yt-stats answers (and on local dev,
// where the function does not run), and a live total below them is ignored: that
// only happens when the API could not read one of the channels.
const YT_FLOOR = { subs: 100_000, views: 20_000_000 }

export const toStats = ({ subs, views }) => ({
  subs: formatCount(Math.max(subs, YT_FLOOR.subs)),
  views: formatCount(Math.max(views, YT_FLOOR.views)),
})

export const YT_FALLBACK = toStats(YT_FLOOR)

export const fillStats = (text, stats) =>
  text.replaceAll('{subs}', stats.subs).replaceAll('{views}', stats.views)

// The channels that get new videos, described by area only. Names, handles and
// links stay off the site on purpose. `key` maps to yt.channel.<key>.* in the
// translations.
export const CHANNELS = [
  { key: 'systems', Icon: Scale },
  { key: 'origins', Icon: Shapes },
]

// Brands that have run a sponsored integration in one of the videos, newest first.
export const PAST_SPONSORS = ['World of Warships', 'Supremacy: World War 3']

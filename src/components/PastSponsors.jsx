import { useT } from '../i18n/LanguageContext'
import { PAST_SPONSORS } from '../data/youtube'

export default function PastSponsors({ className = '' }) {
  const t = useT()
  if (PAST_SPONSORS.length === 0) return null
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mr-2">{t('yt.sponsor.past')}</span>
      {PAST_SPONSORS.map((name) => (
        <span
          key={name}
          className="px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-zinc-200 text-[13px] font-medium"
        >
          {name}
        </span>
      ))}
    </div>
  )
}

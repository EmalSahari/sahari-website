import { useT } from '../i18n/LanguageContext'
import SpotlightCard from './SpotlightCard'

/** One channel, described by topic only. */
export default function NicheCard({ niche, index }) {
  const t = useT()
  const { key, Icon, accent } = niche
  const topics = t(`yt.niche.${key}.topics`).split('|')

  return (
    <SpotlightCard
      glowColor={accent.glowRgb}
      className="h-full rounded-2xl bg-gradient-to-b from-white/[0.035] to-white/[0.01] p-7"
    >
      {/* Thin line in the channel's colour along the top edge */}
      <div
        aria-hidden
        className="absolute inset-x-8 -top-7 h-px"
        style={{ background: `linear-gradient(90deg, transparent, rgba(${accent.glowRgb}, 0.7), transparent)` }}
      />
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between mb-8">
          <div className={`w-10 h-10 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center ${accent.text}`}>
            <Icon size={18} />
          </div>
          <span className="font-mono text-xs tabular-nums text-zinc-600">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="font-display text-xl font-semibold text-white tracking-tight leading-snug mb-2">
          {t(`yt.niche.${key}.title`)}
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-6">{t(`yt.niche.${key}.desc`)}</p>
        <div className="mt-auto border-t border-white/[0.06] pt-4">
          {/* One topic per line: every card gets the same footer height, so the dividers line up */}
          <ul className="space-y-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400">
            {topics.map((topic) => (
              <li key={topic} className="flex items-center gap-2">
                <span className={`h-1 w-1 rounded-full bg-current ${accent.text}`} />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SpotlightCard>
  )
}

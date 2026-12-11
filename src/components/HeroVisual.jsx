import { Bot, Check, Database, Mail, Workflow, Youtube } from 'lucide-react'
import { useT } from '../i18n/LanguageContext'

// A gently rising line for the channel card. It is decoration, not a real
// series, so it carries no axis or values; the real figures sit above it.
const LINE = 'M0 84 C 22 82, 38 72, 58 74 S 92 62, 112 64 S 146 52, 168 48 S 204 40, 224 31 S 262 22, 300 10'

const STEPS = [
  { key: 'email', Icon: Mail },
  { key: 'draft', Icon: Bot },
  { key: 'saved', Icon: Database },
]

/**
 * Hero illustration: two product-style cards that stand for the two halves
 * of Sahari, a channel overview with the live totals ("explained simply")
 * and a small automation that runs on its own ("built properly").
 */
export default function HeroVisual({ stats }) {
  const t = useT()

  return (
    <div aria-hidden="true" className="relative mx-auto h-[25rem] w-full max-w-[28rem] sm:h-[27rem] lg:max-w-none">
      <div className="pointer-events-none absolute inset-x-10 top-16 bottom-10 rounded-full bg-amber-500/10 blur-3xl" />

      {/* Channel overview */}
      <div className="panel absolute left-0 top-0 w-[88%] bg-zinc-950/80 p-5 shadow-2xl shadow-black/50 backdrop-blur">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
            <Youtube size={14} className="text-red-500" />
            {t('hero.visual.channel')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {t('hero.visual.live')}
          </span>
        </div>
        <div className="mt-5 flex gap-8">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">{stats.subs}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">{t('stats.subs')}</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">{stats.views}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">{t('stats.views')}</p>
          </div>
        </div>
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-5 h-24 w-full">
          <defs>
            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fbbf24" stopOpacity="0.28" />
              <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[25, 50, 75].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={`${LINE} L300 100 L0 100 Z`} fill="url(#hero-area)" className="hero-fade" />
          <path d={LINE} fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" pathLength="1" className="hero-draw" />
        </svg>
      </div>

      {/* An automation running on its own */}
      <div className="panel absolute bottom-0 right-0 w-[78%] bg-zinc-900/90 p-5 shadow-2xl shadow-black/60 backdrop-blur">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
            <Workflow size={14} className="text-sky-300" />
            {t('hero.visual.automation')}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
            {t('hero.visual.running')}
          </span>
        </div>
        <ol className="relative mt-4 space-y-3">
          {/* Connector with a dot travelling down it */}
          <span className="absolute left-[15px] top-4 bottom-4 w-px bg-white/10" />
          <span className="hero-travel absolute left-[13.5px] top-[13.5px] h-[5px] w-[5px] rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.9)]" />
          {STEPS.map(({ key, Icon }) => (
            <li key={key} className="relative flex items-center gap-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-950 text-zinc-300">
                <Icon size={15} />
              </span>
              <span className="flex-1 text-sm text-zinc-200">{t(`hero.visual.step.${key}`)}</span>
              <Check size={14} className="text-emerald-400" />
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

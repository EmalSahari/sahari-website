import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Handshake } from 'lucide-react'
import { useT } from '../i18n/LanguageContext'
import Seo from '../components/Seo'
import PastSponsors from '../components/PastSponsors'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { CHANNELS, fillStats } from '../data/youtube'
import useYtStats from '../hooks/useYtStats'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function YouTube() {
  const t = useT()

  const yt = useYtStats()
  const fill = (text) => fillStats(text, yt)

  const stats = [
    { value: yt.subs, label: t('stats.subs') },
    { value: yt.views, label: t('stats.views') },
  ]

  const offers = [t('yt.sponsor.offer.1'), t('yt.sponsor.offer.2'), t('yt.sponsor.offer.3')]

  return (
    <div className="pt-28 pb-20">
      <Seo title="YouTube" description={fill(t('yt.seo'))} />
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="mb-16 max-w-3xl">
          <p className="eyebrow mb-3">{t('yt.eyebrow')}</p>
          <h1 className="pb-1 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-semibold tracking-tighter leading-[1.02] text-gradient">
            {t('yt.heading')}
          </h1>
          <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-2xl">{fill(t('yt.subtitle'))}</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="grid grid-cols-2 max-w-2xl gap-x-6 gap-y-10 border-t border-white/10 pt-8 mb-24"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl md:text-6xl font-semibold text-white tracking-tight leading-none">{s.value}</p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* The channels, by topic area */}
        <section className="mb-24">
          <SectionHeading eyebrow={t('yt.channels.eyebrow')} title={t('yt.channels.heading')} />
          <div className="grid md:grid-cols-2 gap-5">
            {CHANNELS.map(({ key, Icon }, i) => (
              <Reveal key={key} i={i} className="h-full">
                <div className="panel h-full p-7">
                  <span className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-400">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-2">
                    {t(`yt.channel.${key}.title`)}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">{t(`yt.channel.${key}.desc`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Sponsorships */}
        <section id="sponsorships" className="scroll-mt-28">
          <Reveal>
            <div className="panel overflow-hidden px-8 py-14 md:px-14 md:py-16">
              <div className="grid md:grid-cols-12 gap-10">
                <div className="md:col-span-7">
                  <Handshake size={32} className="text-amber-400 mb-6" />
                  <h2 className="pb-1 font-display text-3xl md:text-[2.75rem] font-semibold tracking-tighter leading-[1.05] text-gradient">
                    {t('yt.sponsor.heading')}
                  </h2>
                  <p className="mt-5 text-zinc-400 text-lg leading-relaxed max-w-xl">
                    {fill(t('yt.sponsor.subtitle'))}
                  </p>
                  <PastSponsors className="mt-6" />
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Link
                      to="/contact?type=sponsorship"
                      className="group btn btn-primary"
                    >
                      {t('home.sponsor.cta')}
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <a
                      href="mailto:contact@sahari.io"
                      className="text-sm text-zinc-400 hover:text-white underline decoration-zinc-700 hover:decoration-white underline-offset-4 transition-colors"
                    >
                      contact@sahari.io
                    </a>
                  </div>
                </div>
                <ul className="md:col-span-5 space-y-4 md:pt-14">
                  {offers.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-zinc-300 leading-snug">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-amber-400/15 text-amber-400 flex items-center justify-center flex-shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  )
}

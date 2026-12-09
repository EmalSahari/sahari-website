import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Check, Globe, Handshake, LayoutDashboard, Workflow } from 'lucide-react'
import { useT } from '../i18n/LanguageContext'
import Seo from '../components/Seo'
import PastSponsors from '../components/PastSponsors'
import OrbitVisual from '../components/OrbitVisual'
import { fillStats } from '../data/youtube'
import useYtStats from '../hooks/useYtStats'
import useIsMobile from '../hooks/useIsMobile'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const STILL = {
  hidden: { opacity: 1 },
  show: { opacity: 1, transition: { duration: 0 } },
}

const makeHeroFadeUp = (isMobile) =>
  isMobile
    ? {
        hidden: { opacity: 0, y: 20 },
        show: (i = 0) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] },
        }),
      }
    : {
        hidden: { opacity: 0, y: 28 },
        show: (i = 0) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
        }),
      }

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

// What the business panel lists, as keys into business.build.<key>.title (the same items as the business page)
const BUSINESS_POINTS = [
  { key: 'automations', Icon: Workflow },
  { key: 'assistants', Icon: Bot },
  { key: 'tools', Icon: LayoutDashboard },
  { key: 'websites', Icon: Globe },
]

/** Two-column panel used for both offers on the home page. */
function OfferPanel({ eyebrow, title, subtitle, actions, aside, glow }) {
  return (
    <motion.div {...reveal} className="panel overflow-hidden px-7 py-10 md:px-12 md:py-14">
      <div aria-hidden className={`pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full blur-3xl ${glow}`} />
      <div className="relative grid md:grid-cols-12 gap-10 md:gap-12 items-center">
        <div className="md:col-span-7">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 pb-1 font-display text-3xl md:text-[2.75rem] font-semibold tracking-tighter leading-[1.05] text-gradient max-w-xl">
            {title}
          </h2>
          <p className="mt-5 text-zinc-400 text-lg leading-relaxed max-w-xl">{subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
        </div>
        <div className="md:col-span-5">{aside}</div>
      </div>
    </motion.div>
  )
}

export default function Home() {
  const t = useT()
  const isMobile = useIsMobile()
  const reduce = usePrefersReducedMotion()
  const heroFadeUp = reduce ? STILL : makeHeroFadeUp(isMobile)
  const yt = useYtStats()
  const fill = (text) => fillStats(text, yt)

  const stats = [
    { value: yt.subs, label: t('stats.subs') },
    { value: yt.views, label: t('stats.views') },
    { value: yt.channels, label: t('stats.channels') },
  ]
  const sponsorOffers = [t('yt.sponsor.offer.1'), t('yt.sponsor.offer.2'), t('yt.sponsor.offer.3')]

  return (
    <div className="pt-16">
      <Seo description={fill(t('home.seo'))} />

      {/* Hero: headline and stats on the left, orbit illustration on the right */}
      <section className="relative overflow-x-clip">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
              </span>
              {t('hero.badge')}
            </motion.div>

            <motion.h1
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="pb-2 font-display text-[clamp(2.6rem,6.4vw,5.25rem)] font-semibold tracking-tighter leading-[1.02]"
            >
              <span className="block text-gradient">{t('hero.title.top')}</span>
              <span className="text-accent whitespace-nowrap">{t('hero.title.bottom')}</span>
            </motion.h1>

            <motion.p
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 text-base md:text-lg text-zinc-400 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              {fill(t('hero.subtitle'))}
            </motion.p>

            <motion.div
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <Link to="/youtube" className="group btn btn-primary">
                {t('hero.cta.channels')}
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link to="/contact?type=sponsorship" className="btn btn-secondary">
                <Handshake size={16} className="text-amber-400" />
                {t('hero.cta.sponsor')}
              </Link>
            </motion.div>

            <motion.dl
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-12 mx-auto lg:mx-0 grid max-w-md grid-cols-3 divide-x divide-white/[0.08] rounded-xl border border-white/[0.08] bg-white/[0.02]"
            >
              {stats.map((s) => (
                <div key={s.label} className="px-4 py-4 sm:px-5 text-left">
                  <dd className="font-display text-2xl md:text-[1.75rem] font-semibold tracking-tight text-white tabular-nums leading-none">
                    {s.value}
                  </dd>
                  <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">{s.label}</dt>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div variants={heroFadeUp} initial="hidden" animate="show" custom={2} className="lg:col-span-5">
            <OrbitVisual />
          </motion.div>
        </div>

        {/* Brands that have sponsored a video */}
        <div className="border-y border-white/[0.06] bg-white/[0.01]">
          <div className="max-w-6xl mx-auto px-6 py-5 flex justify-center">
            <PastSponsors className="justify-center" />
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-24 space-y-8">
        {/* Sponsorships */}
        <OfferPanel
          eyebrow={t('workWithUs.brands.label')}
          title={t('home.sponsor.heading')}
          subtitle={fill(t('home.sponsor.subtitle'))}
          glow="bg-amber-500/10"
          actions={
            <>
              <Link to="/contact?type=sponsorship" className="group btn btn-primary">
                {t('home.sponsor.cta')}
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link to="/youtube" className="btn btn-secondary">
                {t('hero.cta.channels')}
              </Link>
            </>
          }
          aside={
            <ul className="space-y-3">
              {sponsorOffers.map((offer) => (
                <li
                  key={offer}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5 text-sm text-zinc-200 leading-snug"
                >
                  <Check size={16} className="mt-0.5 flex-shrink-0 text-amber-400" />
                  {offer}
                </li>
              ))}
            </ul>
          }
        />

        {/* Help for businesses */}
        <OfferPanel
          eyebrow={t('business.eyebrow')}
          title={t('home.business.heading')}
          subtitle={t('business.subtitle')}
          glow="bg-sky-500/10"
          actions={
            <>
              <Link to="/contact?type=business" className="group btn btn-primary">
                {t('business.cta')}
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link to="/business" className="btn btn-secondary">
                {t('home.business.more')}
              </Link>
            </>
          }
          aside={
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
              {BUSINESS_POINTS.map(({ key, Icon }) => (
                <li
                  key={key}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-zinc-200"
                >
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sky-300">
                    <Icon size={15} />
                  </span>
                  {t(`business.build.${key}.title`)}
                </li>
              ))}
            </ul>
          }
        />
      </div>
    </div>
  )
}

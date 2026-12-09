import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bot,
  Workflow,
  LayoutDashboard,
  Globe,
  PhoneCall,
  FlaskConical,
  Rocket,
  Cpu,
  ShieldCheck,
  Scale,
} from 'lucide-react'
import { useT } from '../i18n/LanguageContext'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import SpotlightCard from '../components/SpotlightCard'
import SectionHeading from '../components/SectionHeading'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

// `key` maps to business.build.<key>.*, business.step.<key>.* and business.why.<key>.* in the translations.
const BUILD = [
  { key: 'automations', Icon: Workflow },
  { key: 'assistants', Icon: Bot },
  { key: 'tools', Icon: LayoutDashboard },
  { key: 'websites', Icon: Globe },
]
const STEPS = [
  { key: 'call', Icon: PhoneCall },
  { key: 'pilot', Icon: FlaskConical },
  { key: 'rollout', Icon: Rocket },
]
const WHY = [
  { key: 'production', Icon: Cpu },
  { key: 'security', Icon: ShieldCheck },
  { key: 'honest', Icon: Scale },
]

export default function Business() {
  const t = useT()

  return (
    <div className="pt-28 pb-20">
      <Seo title={t('business.seo.title')} description={t('business.seo')} />
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="mb-24 max-w-3xl">
          <p className="eyebrow mb-3">{t('business.eyebrow')}</p>
          <h1 className="pb-1 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-semibold tracking-tighter leading-[1.02] text-gradient">
            {t('business.heading')}
          </h1>
          <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-2xl">{t('business.subtitle')}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/contact?type=business"
              className="group btn btn-primary"
            >
              {t('business.cta')}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/work"
              className="btn btn-secondary"
            >
              {t('business.cta.work')}
            </Link>
          </div>
        </motion.div>

        {/* What we build */}
        <section className="mb-24">
          <SectionHeading eyebrow={t('business.build.eyebrow')} title={t('business.build.heading')} />
          <div className="grid sm:grid-cols-2 gap-5">
            {BUILD.map(({ key, Icon }, i) => (
              <Reveal key={key} i={i} className="h-full">
                <SpotlightCard glowColor="251,191,36" className="h-full rounded-2xl border border-white/10 bg-[#0f0f0f] p-7">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-6">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-2">{t(`business.build.${key}.title`)}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{t(`business.build.${key}.desc`)}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mb-24">
          <SectionHeading eyebrow={t('business.steps.eyebrow')} title={t('business.steps.heading')} />
          <div className="grid md:grid-cols-3 gap-5">
            {STEPS.map(({ key, Icon }, i) => (
              <Reveal key={key} i={i} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-white/5 text-zinc-300 flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="font-display text-sm font-semibold tabular-nums text-zinc-600">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-2">{t(`business.step.${key}.title`)}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{t(`business.step.${key}.desc`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="mb-24">
          <SectionHeading eyebrow={t('business.why.eyebrow')} title={t('business.why.heading')} />
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10 border-t border-white/10 pt-10">
            {WHY.map(({ key, Icon }, i) => (
              <Reveal key={key} i={i}>
                <Icon size={22} className="text-amber-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">{t(`business.why.${key}.title`)}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{t(`business.why.${key}.desc`)}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <Reveal>
          <div className="panel overflow-hidden px-8 py-14 md:px-14 md:py-16">
            <h2 className="pb-1 font-display text-3xl md:text-[2.75rem] font-semibold tracking-tighter leading-[1.05] text-gradient max-w-2xl">
              {t('business.final.heading')}
            </h2>
            <p className="mt-5 text-zinc-400 text-lg leading-relaxed max-w-xl">{t('business.final.subtitle')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/contact?type=business"
                className="group btn btn-primary"
              >
                {t('business.cta')}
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
        </Reveal>
      </div>
    </div>
  )
}

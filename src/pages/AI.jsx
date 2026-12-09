import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bot,
  MessagesSquare,
  Plug,
  FileText,
  PhoneCall,
  FlaskConical,
  Rocket,
  Cpu,
  ShieldCheck,
  Target,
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

// `key` maps to ai.build.<key>.*, ai.step.<key>.* and ai.why.<key>.* in the translations.
const BUILD = [
  { key: 'agents', Icon: Bot },
  { key: 'assistant', Icon: MessagesSquare },
  { key: 'tools', Icon: Plug },
  { key: 'documents', Icon: FileText },
]
const STEPS = [
  { key: 'call', Icon: PhoneCall },
  { key: 'pilot', Icon: FlaskConical },
  { key: 'rollout', Icon: Rocket },
]
const WHY = [
  { key: 'production', Icon: Cpu },
  { key: 'security', Icon: ShieldCheck },
  { key: 'fit', Icon: Target },
]

export default function AI() {
  const t = useT()

  return (
    <div className="pt-28 pb-20">
      <Seo title={t('ai.seo.title')} description={t('ai.seo')} />
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="mb-24 max-w-3xl">
          <p className="eyebrow mb-3">{t('ai.eyebrow')}</p>
          <h1 className="pb-1 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-semibold tracking-tighter leading-[1.02] text-gradient">
            {t('ai.heading')}
          </h1>
          <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-2xl">{t('ai.subtitle')}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/contact?type=ai"
              className="group btn btn-primary"
            >
              {t('ai.cta')}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/work"
              className="btn btn-secondary"
            >
              {t('ai.cta.work')}
            </Link>
          </div>
        </motion.div>

        {/* What we build */}
        <section className="mb-24">
          <SectionHeading eyebrow={t('ai.build.eyebrow')} title={t('ai.build.heading')} />
          <div className="grid sm:grid-cols-2 gap-5">
            {BUILD.map(({ key, Icon }, i) => (
              <Reveal key={key} i={i} className="h-full">
                <SpotlightCard glowColor="251,191,36" className="h-full rounded-2xl border border-white/10 bg-[#0f0f0f] p-7">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-6">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-2">{t(`ai.build.${key}.title`)}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{t(`ai.build.${key}.desc`)}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mb-24">
          <SectionHeading eyebrow={t('ai.steps.eyebrow')} title={t('ai.steps.heading')} />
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
                  <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-2">{t(`ai.step.${key}.title`)}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{t(`ai.step.${key}.desc`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="mb-24">
          <SectionHeading eyebrow={t('ai.why.eyebrow')} title={t('ai.why.heading')} />
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10 border-t border-white/10 pt-10">
            {WHY.map(({ key, Icon }, i) => (
              <Reveal key={key} i={i}>
                <Icon size={22} className="text-amber-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">{t(`ai.why.${key}.title`)}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{t(`ai.why.${key}.desc`)}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <Reveal>
          <div className="panel overflow-hidden px-8 py-14 md:px-14 md:py-16">
            <h2 className="pb-1 font-display text-3xl md:text-[2.75rem] font-semibold tracking-tighter leading-[1.05] text-gradient max-w-2xl">
              {t('ai.final.heading')}
            </h2>
            <p className="mt-5 text-zinc-400 text-lg leading-relaxed max-w-xl">{t('ai.final.subtitle')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/contact?type=ai"
                className="group btn btn-primary"
              >
                {t('ai.cta')}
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

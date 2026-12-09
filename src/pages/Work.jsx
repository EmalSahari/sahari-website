import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Hammer, Sparkles } from 'lucide-react'
import { useT } from '../i18n/LanguageContext'
import Seo from '../components/Seo'
import SpotlightCard from '../components/SpotlightCard'
import Reveal from '../components/Reveal'

export default function Work() {
  const t = useT()

  const projects = [
    {
      icon: <Sparkles size={20} />,
      title: t('projects.virko.title'),
      desc: t('projects.virko.desc'),
      tag: t('projects.virko.tag'),
      href: 'https://www.virko.io/',
      image: '/virko.png',
      accent: 'text-green-400',
    },
    {
      icon: <Calendar size={20} />,
      title: t('projects.mokio.title'),
      desc: t('projects.mokio.desc'),
      tag: t('projects.mokio.tag'),
      href: 'https://www.mokio.io/',
      image: '/mokio.webp',
      accent: 'text-sky-400',
    },
    {
      icon: <Hammer size={20} />,
      title: t('projects.nexbyg.title'),
      desc: t('projects.nexbyg.desc'),
      tag: t('projects.nexbyg.tag'),
      href: 'https://www.nexbyg.dk/',
      image: '/nexbyg.webp',
      accent: 'text-orange-400',
    },
  ]

  const renderCard = (p, i) => (
    <Reveal key={`${p.href}-${i}`} i={i} className="h-full">
      <SpotlightCard className="group h-full overflow-hidden rounded-2xl bg-gradient-to-b from-white/[0.035] to-white/[0.01]">
        <a
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full flex flex-col"
        >
          <div className="relative aspect-[16/9] overflow-hidden bg-black/40 border-b border-white/[0.06]">
            <img
              src={p.image}
              alt={p.title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </div>
          <div className="p-6 flex flex-col flex-1">
            <div className={`w-9 h-9 rounded-lg border border-white/10 bg-white/[0.04] ${p.accent} flex items-center justify-center mb-4`}>
              {p.icon}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">{p.tag}</span>
            <h3 className="text-white font-semibold text-lg tracking-tight mt-2 mb-2">{p.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>
            <span className="inline-flex items-center gap-1.5 text-sm text-zinc-300 group-hover:text-white transition-colors">
              {t('projects.viewLive')}
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </a>
      </SpotlightCard>
    </Reveal>
  )

  return (
    <div className="pt-16">
      <Seo title="Projects" description="Portfolio of projects built by Sahari: client websites, SaaS products and web apps." />

      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <p className="eyebrow mb-3">
            {t('work.eyebrow')}
          </p>
          <h1 className="pb-1 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-semibold tracking-tighter leading-[1.02] text-gradient mb-5">
            {t('work.heading')}
          </h1>
          <p className="text-zinc-400 max-w-lg leading-relaxed">
            {t('work.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5 auto-rows-fr">
          {projects.map(renderCard)}
        </div>
      </section>
    </div>
  )
}

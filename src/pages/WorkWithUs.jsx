import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Box, Layers, Sparkles, ArrowRight, CheckCircle2, Mail, Handshake } from 'lucide-react'
import { useT } from '../i18n/LanguageContext'
import Seo from '../components/Seo'
import SpotlightCard from '../components/SpotlightCard'
import PastSponsors from '../components/PastSponsors'
import { fillStats } from '../data/youtube'
import useYtStats from '../hooks/useYtStats'

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
}

const EMAIL = 'contact@sahari.io'

// Roles, most wanted first: the first open one gets the "Now Hiring" badge.
// Set `open: true` to post a role again. While none is open, the page lists no
// roles and only invites people to send a portfolio, without promising a reply.
// `copy` is the translation prefix for the role's own title, intro and needs;
// tag, offer and how-to-apply are shared and live under workWithUs.role.*.
const ROLES = [
  { copy: 'workWithUs.role3d', Icon: Box, subject: '3D Animator Application', open: false },
  { copy: 'workWithUs.role', Icon: Layers, subject: 'Motion Graphics Editor Application', open: false },
]

function Section({ title, items, accent }) {
  return (
    <div>
      <h4 className={`font-mono text-[11px] uppercase tracking-[0.14em] mb-3 ${accent}`}>{title}</h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-zinc-400 text-sm leading-relaxed">
            <CheckCircle2 size={14} className={`mt-1 flex-shrink-0 ${accent}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function WorkWithUs() {
  const t = useT()
  const yt = useYtStats()
  const openMailto  = `mailto:${EMAIL}?subject=${encodeURIComponent('Open Application')}`
  const openRoles = ROLES.filter((role) => role.open)

  return (
    <div className="pt-28 pb-20">
      <Seo title="Work with us" description={t('workWithUs.seo')} />
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={0}
          className="mb-14 max-w-3xl"
        >
          <p className="eyebrow mb-3">{t('workWithUs.eyebrow')}</p>
          <h1 className="pb-1 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-semibold tracking-tighter leading-[1.02] text-gradient mb-5">
            {t('workWithUs.heading.start')} <span className="text-accent">{t('workWithUs.heading.highlight')}</span>
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">{t('workWithUs.subtitle')}</p>
        </motion.div>

        {/* ── For brands: sponsorships ──────────────────────────── */}
        <motion.h2
          variants={fadeUp} initial="hidden" animate="show" custom={1}
          className="eyebrow mb-5"
        >
          {t('workWithUs.brands.label')}
        </motion.h2>
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1} className="mb-16">
          <SpotlightCard
            glowColor="251,191,36"
            className="border border-amber-500/20 bg-gradient-to-br from-amber-950/30 via-[#0f0f0f] to-[#0f0f0f] p-8 md:p-10"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-6">
              <Handshake size={22} />
            </div>
            <h3 className="font-display text-white font-semibold text-3xl mb-3 tracking-tight">{t('workWithUs.brands.title')}</h3>
            <p className="text-zinc-400 leading-relaxed max-w-2xl">{fillStats(t('workWithUs.brands.about'), yt)}</p>
            <PastSponsors className="mt-6" />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/contact?type=sponsorship"
                className="group btn btn-primary btn-sm"
              >
                {t('home.sponsor.cta')}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/youtube"
                className="btn btn-secondary btn-sm"
              >
                {t('workWithUs.brands.audience')}
              </Link>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* ── Open roles ────────────────────────────────────────── */}
        <motion.h2
          variants={fadeUp} initial="hidden" animate="show" custom={2}
          className="eyebrow mb-5"
        >
          {t(openRoles.length > 0 ? 'workWithUs.roles.label' : 'workWithUs.team.label')}
        </motion.h2>

        {openRoles.length > 0 ? (
          <>
          {openRoles.map(({ copy, Icon, subject }, i) => (
            <motion.div key={copy} variants={fadeUp} initial="hidden" animate="show" custom={2 + i} className="mb-6">
              <SpotlightCard className="border border-white/10 bg-[#0f0f0f] p-8 md:p-10">
                {/* Header row */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-white/5 text-zinc-400 flex items-center justify-center flex-shrink-0">
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-[0.14em]">{t('workWithUs.role.tag')}</span>
                      {i === 0 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-amber-400/30 bg-amber-400/10 font-mono text-amber-300 text-[10px] uppercase tracking-[0.14em]">
                          {t('workWithUs.hiring')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <h2 className="font-display text-white font-semibold text-3xl mb-3 tracking-tight">{t(`${copy}.title`)}</h2>
                <p className="text-zinc-400 leading-relaxed mb-8 max-w-2xl">{t(`${copy}.about`)}</p>

                {/* Two-column details */}
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <Section
                    title={t('workWithUs.role.need.heading')}
                    accent="text-zinc-400"
                    items={[
                      t(`${copy}.need.1`),
                      t(`${copy}.need.2`),
                      t(`${copy}.need.3`),
                      t(`${copy}.need.4`),
                    ]}
                  />
                  <Section
                    title={t('workWithUs.role.offer.heading')}
                    accent="text-zinc-400"
                    items={[
                      t('workWithUs.role.offer.1'),
                      t('workWithUs.role.offer.2'),
                      t('workWithUs.role.offer.3'),
                    ]}
                  />
                </div>

                {/* Apply */}
                <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <p className="text-zinc-500 text-sm">{t('workWithUs.role.apply.body')}</p>
                  </div>
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`}
                    className="btn btn-primary flex-shrink-0"
                  >
                    <Mail size={14} />
                    {t('workWithUs.role.apply.cta')}
                    <ArrowRight size={14} />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}

          {/* ── Secondary: Open application ───────────────────────── */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}>
            <SpotlightCard className="bg-white/[0.015] p-6" glowColor="134,239,172">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/[0.12] text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <Sparkles size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-[0.14em]">{t('workWithUs.open.tag')}</span>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-1">{t('workWithUs.open.title')}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{t('workWithUs.open.about')}</p>
                </div>
                <a
                  href={openMailto}
                  className="btn btn-secondary btn-sm"
                >
                  <Mail size={14} />
                  {t('workWithUs.open.apply.cta')}
                  <ArrowRight size={14} />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
          </>
        ) : (
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2} className="panel p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-lg tracking-tight">{t('workWithUs.closed.title')}</h3>
                <p className="mt-1 text-zinc-400 text-sm leading-relaxed max-w-xl">{t('workWithUs.closed.body')}</p>
              </div>
              <a href={openMailto} className="btn btn-secondary btn-sm">
                <Mail size={14} />
                {t('workWithUs.closed.cta')}
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  )
}

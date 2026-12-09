import { motion } from 'framer-motion'

/** Top of every inner page: mono label, large gradient title, optional intro and actions. */
export default function PageHeader({ eyebrow, title, subtitle, children, className = '' }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${className}`}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 pb-1 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-semibold tracking-tighter leading-[1.02] text-gradient">
        {title}
      </h1>
      {subtitle && <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-2xl">{subtitle}</p>}
      {children}
    </motion.header>
  )
}

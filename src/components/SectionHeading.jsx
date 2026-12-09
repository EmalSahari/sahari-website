/** Label and heading that open a section inside a page. */
export default function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <div className={`mb-10 max-w-2xl ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 pb-1 font-display text-3xl md:text-[2.75rem] font-semibold tracking-tighter leading-[1.05] text-gradient">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-zinc-400 leading-relaxed">{subtitle}</p>}
    </div>
  )
}

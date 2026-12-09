import { Link } from 'react-router-dom'
import { useT } from '../i18n/LanguageContext'

export default function Footer() {
  const t = useT()
  const columns = [
    {
      title: t('footer.explore'),
      links: [
        { to: '/', label: t('nav.home') },
        { to: '/youtube', label: t('nav.youtube') },
        { to: '/business', label: t('nav.business') },
        { to: '/work', label: t('nav.work') },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { to: '/work-with-us', label: t('nav.workWithUs') },
        { to: '/contact', label: t('nav.contact') },
        { to: '/blog', label: t('nav.blog') },
      ],
    },
  ]

  return (
    <footer className="relative mt-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center text-black font-semibold text-sm">
              S
            </div>
            <span className="text-white font-semibold tracking-tight text-[17px]">Sahari</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">{t('footer.tagline')}</p>
          <a
            href="mailto:contact@sahari.io"
            className="mt-6 inline-block text-sm text-zinc-300 hover:text-white underline decoration-zinc-700 hover:decoration-white underline-offset-4 transition-colors"
          >
            contact@sahari.io
          </a>
        </div>

        <div className="md:col-span-6 grid grid-cols-2 gap-8">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-zinc-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-600">
          <span>© {new Date().getFullYear()} Sahari. {t('footer.copyright')}</span>
          <span>CVR 45468054</span>
        </div>
      </div>
    </footer>
  )
}

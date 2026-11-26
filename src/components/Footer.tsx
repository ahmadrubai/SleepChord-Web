import { GitFork } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const year = CURRENT_YEAR

  return (
    <footer className="relative border-t border-white/6 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#F5F5F5] text-[#101012] flex items-center justify-center shadow-sm">
              <svg width="17" height="17" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect x="6.5" y="13" width="2.4" height="6" rx="1.2" fill="currentColor" />
                <rect x="10.65" y="10" width="2.4" height="12" rx="1.2" fill="currentColor" />
                <rect x="14.8" y="6.5" width="2.4" height="19" rx="1.2" fill="currentColor" />
                <rect x="18.95" y="10" width="2.4" height="12" rx="1.2" fill="currentColor" />
                <rect x="23.1" y="13" width="2.4" height="6" rx="1.2" fill="currentColor" />
              </svg>
            </div>
            <span className="text-[14px] font-semibold text-[#F5F5F5]">SleepChord</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Features', href: '#features' },
              { label: 'Showcase', href: '#showcase' },
              { label: 'Download', href: '#download' },
              { label: 'Changelog', href: '#changelog' },
              { label: 'FAQ', href: '#faq' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] text-[#5A5A65] hover:text-[#9B9BA4] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/ahmadrubai/SleepChord"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[13px] text-[#5A5A65] hover:text-[#9B9BA4] transition-colors"
          >
            <GitFork size={16} />
            GitHub
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#3A3A45]">
            © {year} SleepChord. Free and open source under the MIT License.
          </p>
          <p className="text-[12px] text-[#3A3A45]">
            Built with React, TypeScript, Vite, Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}

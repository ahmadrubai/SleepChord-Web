import { AnimatePresence, motion } from 'motion/react'
import { Download, GitFork, Menu, Moon, Sun, X, type LucideProps } from 'lucide-react'
import { useEffect, useState, type FC } from 'react'

interface NavProps {
  darkMode: boolean
  onToggleDark: () => void
  downloadUrl?: string
}

interface NavItem {
  label: string
  href: string
  icon?: FC<LucideProps>
  external?: boolean
}

const navLinks: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Showcase', href: '#showcase' },
]

const navRight: NavItem[] = [
  { label: 'Changelog', href: '#changelog' },
  { label: 'GitHub', href: 'https://github.com/ahmadrubai/SleepChord', icon: GitFork, external: true },
]

export default function Navbar({
  darkMode,
  onToggleDark,
  downloadUrl = 'https://github.com/ahmadrubai/SleepChord/releases/latest',
}: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav py-3' : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between lg:grid lg:grid-cols-3">
          {/* Left Links (Desktop >= lg) */}
          <div className="hidden lg:flex items-center gap-7 justify-self-start">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[14px] font-medium text-[#9B9BA4] hover:text-[#F5F5F5] transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Center Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 lg:justify-self-center shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#F5F5F5] text-[#101012] flex items-center justify-center shadow-sm">
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect x="6.5" y="13" width="2.4" height="6" rx="1.2" fill="currentColor" />
                <rect x="10.65" y="10" width="2.4" height="12" rx="1.2" fill="currentColor" />
                <rect x="14.8" y="6.5" width="2.4" height="19" rx="1.2" fill="currentColor" />
                <rect x="18.95" y="10" width="2.4" height="12" rx="1.2" fill="currentColor" />
                <rect x="23.1" y="13" width="2.4" height="6" rx="1.2" fill="currentColor" />
              </svg>
            </div>
            <span className="text-[16px] font-semibold tracking-tight text-[#F5F5F5]">
              SleepChord
            </span>
          </a>

          {/* Right Links (Desktop >= lg) */}
          <div className="hidden lg:flex items-center gap-5 justify-self-end">
            {navRight.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-1.5 text-[14px] font-medium text-[#9B9BA4] hover:text-[#F5F5F5] transition-colors duration-200 whitespace-nowrap"
                >
                  {Icon && <Icon size={15} />}
                  {link.label}
                </a>
              )
            })}

            <button
              onClick={onToggleDark}
              aria-label="Toggle theme"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[#9B9BA4] hover:text-[#F5F5F5] hover:border-white/25 transition-all duration-200 shrink-0"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#C084FC]/90 hover:bg-[#C084FC] text-[#101012] font-semibold text-[13px] py-2 px-4 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <Download size={14} />
              Download
            </a>
          </div>

          {/* Mobile / Tablet menu button (< lg) */}
          <button
            className="lg:hidden text-[#9B9BA4] hover:text-[#F5F5F5] transition-colors p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile / Tablet Menu (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[64px] inset-x-0 z-40 glass-nav border-t border-white/5 p-6 flex flex-col gap-5 lg:hidden"
          >
            {[...navLinks, ...navRight].map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="text-[15px] font-medium text-[#9B9BA4] hover:text-[#F5F5F5] transition-colors flex items-center gap-2"
                >
                  {Icon && <Icon size={16} />}
                  {link.label}
                </a>
              )
            })}
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <button
                onClick={() => {
                  onToggleDark()
                  setMobileOpen(false)
                }}
                className="flex items-center gap-2 text-[14px] text-[#9B9BA4] hover:text-[#F5F5F5]"
              >
                {darkMode ? <Sun size={15} /> : <Moon size={15} />}
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-[13px] py-2 px-4 ml-auto"
              >
                <Download size={14} />
                Download
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

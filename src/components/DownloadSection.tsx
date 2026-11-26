import { motion } from 'motion/react'
import { GitFork, Shield, Cpu, HardDrive } from 'lucide-react'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

const requirements = [
  { icon: Cpu, label: 'OS', value: 'Windows 10 / 11 (64-bit)' },
  { icon: HardDrive, label: 'Storage', value: '150 MB free space' },
  { icon: Shield, label: 'Network', value: 'Required for streaming' },
]

interface DownloadSectionProps {
  release: ReleaseInfo
}

export default function DownloadSection({ release }: DownloadSectionProps) {
  return (
    <section id="download" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139, 92, 246,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="section-label mb-4"
        >
          Ready to listen
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-[48px] md:text-[68px] font-black tracking-tight text-[#F5F5F5] leading-tight mb-6"
          style={{ letterSpacing: '-0.03em' }}
        >
          Download
          <br />
          <span className="accent-text">SleepChord.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="text-[16px] text-[#8E8E98] max-w-md mx-auto mb-10"
        >
          Free and open source. No subscription, no tracking, no ads. Just music.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-[16px] py-3.5 px-8"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.8" />
            </svg>
            Download for Windows
          </a>
          <a
            href="https://github.com/ahmadrubai/SleepChord"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-[15px] py-3.5 px-6"
          >
            <GitFork size={18} />
            View Source
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-2 text-[#8E8E98] text-[13px] mb-14"
        >
          <a
            href={release.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            {release.version}
          </a>
          <span className="w-1 h-1 rounded-full bg-[#5A5A65]" />
          <span>Windows x64</span>
          {release.fileSize && (
            <>
              <span className="w-1 h-1 rounded-full bg-[#5A5A65]" />
              <span>{release.fileSize}</span>
            </>
          )}
          {release.publishedAt && (
            <>
              <span className="w-1 h-1 rounded-full bg-[#5A5A65]" />
              <span>{release.publishedAt}</span>
            </>
          )}
          <span className="w-1 h-1 rounded-full bg-[#5A5A65]" />
          <span>Free & Open Source</span>
        </motion.div>

        {/* System requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="border border-white/8 rounded-2xl p-8"
          style={{ background: '#19191C' }}
        >
          <div className="text-[12px] font-semibold text-[#9B9BA4] mb-6 uppercase tracking-widest">
            System Requirements
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {requirements.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Icon size={18} className="text-[#A78BFA]" />
                </div>
                <div className="text-[11px] text-[#8E8E98] uppercase tracking-wider">{label}</div>
                <div className="text-[14px] text-[#F5F5F5] font-medium">{value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

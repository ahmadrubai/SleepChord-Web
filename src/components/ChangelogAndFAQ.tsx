import { motion } from 'motion/react'
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const changelog = [
  {
    version: 'v2.0.3',
    date: 'Dec 2026',
    badge: 'Latest',
    items: [
      'Authentication and stability hotfix',
      'Improved Google sign-in flow and regional redirect handling',
      'Improved session persistence and authentication error recovery',
      'Verified regression test suite: 239 passed, 0 failed, 26 ignored',
    ],
  },
  {
    version: 'v2.0.2',
    date: 'Nov 2026',
    badge: null,
    items: [
      'Improved CPU, RAM, and GPU resource management',
      'Reduced unnecessary background rendering',
      'Optimized Live Lyrics processing for lower system impact',
      'New collapsible Lyrics Source menu',
      'Removed the unavailable Made for You section',
      'Improved artwork caching and network request handling',
    ],
  },
  {
    version: 'v2.0.1',
    date: 'Nov 2026',
    badge: null,
    items: [
      'Fixed lyrics sync offset on slow connections',
      'Improved sleep timer accuracy',
      'Performance improvements for library with 10k+ tracks',
    ],
  },
]

const faqItems = [
  {
    q: 'Is SleepChord free?',
    a: 'Yes. SleepChord is completely free and open source under the MIT license. No subscriptions, no paywalls, no ads.',
  },
  {
    q: 'What music sources does SleepChord support?',
    a: 'SleepChord supports multiple streaming providers. Connect your preferred music service and enjoy everything in one unified interface.',
  },
  {
    q: 'Does it work offline?',
    a: 'SleepChord requires a network connection for streaming. Locally saved files and cached tracks can be played offline.',
  },
  {
    q: 'Is my data private?',
    a: 'SleepChord does not collect or sell your personal data. Your listening history stays on your device.',
  },
  {
    q: 'Can I contribute to SleepChord?',
    a: 'Absolutely! Check the GitHub repository for contribution guidelines, open issues, and the project roadmap.',
  },
]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="border-b border-white/8"
    >
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[15px] font-medium text-[#F5F5F5]">{q}</span>
        <span className="shrink-0 text-[#5A5A65]">
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="pb-5 text-[14px] text-[#5A5A65] leading-relaxed"
        >
          {a}
        </motion.div>
      )}
    </motion.div>
  )
}

export default function ChangelogAndFAQ() {
  return (
    <>
      {/* Changelog */}
      <section id="changelog" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">What's new</p>
            <h2
              className="text-[42px] md:text-[56px] font-black tracking-tight text-[#F5F5F5]"
              style={{ letterSpacing: '-0.03em' }}
            >
              Changelog
            </h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            {changelog.map((release, i) => (
              <motion.div
                key={release.version}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bento-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[16px] font-bold text-[#F5F5F5]">{release.version}</span>
                  {release.badge && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#A78BFA]/15 text-[#A78BFA]">
                      {release.badge}
                    </span>
                  )}
                  <span className="text-[12px] text-[#5A5A65] ml-auto">{release.date}</span>
                </div>
                <ul className="space-y-2">
                  {release.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-[#9B9BA4]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-32 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Got questions?</p>
            <h2
              className="text-[42px] md:text-[56px] font-black tracking-tight text-[#F5F5F5]"
              style={{ letterSpacing: '-0.03em' }}
            >
              FAQ
            </h2>
          </div>

          <div>
            {faqItems.map((item, i) => (
              <FAQItem key={item.q} {...item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

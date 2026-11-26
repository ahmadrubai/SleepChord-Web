import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Mic2 } from 'lucide-react'

export default function LiveLyrics() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const lines = [
    { text: 'The stars align at midnight', active: false },
    { text: "When you're close, everything feels right", active: false },
    { text: 'Lost in the echo of your voice', active: true },
    { text: 'There was never any other choice', active: false },
    { text: 'We drift between the light and shade', active: false },
  ]

  return (
    <section className="relative py-32 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(139, 92, 246,0.03), transparent)' }}
        aria-hidden="true"
      />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Lyrics mockup */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="window-chrome p-8 relative overflow-hidden"
              style={{ minHeight: '320px' }}
            >
              {/* Blurred bg gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139, 92, 246,0.06), transparent)' }}
              />
              {/* Album art mini */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-900 to-blue-900 shrink-0" />
                <div>
                  <div className="text-[13px] font-semibold text-[#F5F5F5]">Echo Of Your Voice</div>
                  <div className="text-[11px] text-[#5A5A65]">Neon Drift</div>
                </div>
                <div className="ml-auto text-[11px] text-[#5A5A65]">02:38 / 04:12</div>
              </div>

              {/* Lyrics */}
              <div className="flex flex-col gap-4 relative z-10">
                {lines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className={`text-center transition-all duration-500 ${
                      line.active
                        ? 'text-[20px] font-bold text-[#A78BFA]'
                        : 'text-[15px] text-[#3A3A45]'
                    }`}
                  >
                    {line.text}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#A78BFA]/10 border border-[#A78BFA]/20 mb-6">
              <Mic2 size={14} className="text-[#A78BFA]" />
              <span className="text-[12px] font-medium text-[#A78BFA]">Live Lyrics</span>
            </div>

            <h2
              className="text-[40px] md:text-[52px] font-black tracking-tight text-[#F5F5F5] leading-tight mb-6"
              style={{ letterSpacing: '-0.03em' }}
            >
              Lyrics that live
              <br />
              <span className="accent-text">with the music.</span>
            </h2>

            <p className="text-[16px] text-[#5A5A65] leading-relaxed mb-8">
              Perfectly synchronized lyrics scroll and highlight in real time — word by word,
              line by line. Feel every lyric as the artist intended.
            </p>

            <ul className="space-y-3">
              {[
                'Real-time word-by-word sync',
                'Multi-language support',
                'Full-screen immersive mode',
                'Auto-scroll with manual override',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[14px] text-[#9B9BA4]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

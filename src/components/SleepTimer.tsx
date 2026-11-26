import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Moon, Clock, BellOff } from 'lucide-react'

export default function SleepTimer() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-32 px-6">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F472B6]/10 border border-[#F472B6]/20 mb-6">
              <Moon size={14} className="text-[#F472B6]" />
              <span className="text-[12px] font-medium text-[#F472B6]">Sleep Timer</span>
            </div>

            <h2
              className="text-[40px] md:text-[52px] font-black tracking-tight text-[#F5F5F5] leading-tight mb-6"
              style={{ letterSpacing: '-0.03em' }}
            >
              Drift off
              <br />
              <span style={{ background: 'linear-gradient(135deg, #F472B6, #A78BFA)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                peacefully.
              </span>
            </h2>

            <p className="text-[16px] text-[#5A5A65] leading-relaxed mb-8">
              Set a sleep timer and let SleepChord gradually fade your music to silence.
              Wake up refreshed, not to a drained battery.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Clock, label: '15 min', accent: '#F472B6' },
                { icon: Clock, label: '30 min', accent: '#A78BFA' },
                { icon: BellOff, label: 'End of track', accent: '#60A5FA' },
              ].map(({ icon: Icon, label, accent }) => (
                <div
                  key={label}
                  className="p-3 rounded-xl border border-white/8 text-center cursor-pointer hover:border-white/20 transition-colors"
                  style={{ background: '#19191C' }}
                >
                  <Icon size={18} className="mx-auto mb-2" style={{ color: accent }} />
                  <div className="text-[11px] text-[#9B9BA4] font-medium">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Timer UI */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="window-chrome p-8 relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 40%, rgba(244,114,182,0.06), transparent)' }}
              />

              <div className="relative z-10 text-center">
                <Moon size={40} className="mx-auto mb-6" style={{ color: '#F472B6', opacity: 0.8 }} />

                <div
                  className="text-[72px] font-black tabular-nums mb-2"
                  style={{
                    letterSpacing: '-0.04em',
                    background: 'linear-gradient(135deg, #F472B6, #A78BFA)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  28:34
                </div>
                <div className="text-[13px] text-[#5A5A65] mb-8">remaining until sleep</div>

                <div className="flex justify-center gap-3">
                  <button className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 text-[13px] text-[#9B9BA4] hover:border-white/20 transition-colors">
                    Cancel
                  </button>
                  <button
                    className="px-5 py-2 rounded-lg text-[13px] font-medium text-white"
                    style={{ background: 'linear-gradient(135deg, #F472B6, #A78BFA)' }}
                  >
                    Extend +15m
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

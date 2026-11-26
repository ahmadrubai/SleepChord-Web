import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { ListMusic, Shuffle, Zap } from 'lucide-react'

const queueItems = [
  { title: 'Midnight Room', artist: 'Aero Sky', duration: '3:48', active: true, color: '#4B2D7A' },
  { title: 'Forest Rain', artist: 'Nature Sounds', duration: '5:12', active: false, color: '#1E4D3A' },
  { title: 'Deep Focus', artist: 'LoFi Studio', duration: '4:25', active: false, color: '#1A4A6E' },
  { title: 'City Lights', artist: 'Urban Mood', duration: '3:55', active: false, color: '#5C2A1A' },
  { title: 'Starfield', artist: 'Cosmic Drift', duration: '4:48', active: false, color: '#2D3561' },
]

export default function SmartQueue() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-32 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 40% 40% at 70% 50%, rgba(129,140,248,0.04), transparent)' }}
        aria-hidden="true"
      />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Queue UI mockup */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="window-chrome overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] opacity-80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E] opacity-80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840] opacity-80" />
                </div>
                <div className="flex-1 text-center text-[11px] text-[#8E8E98]">Queue</div>
                <div className="flex items-center gap-2">
                  <Shuffle size={12} className="text-[#8E8E98]" />
                </div>
              </div>

              <div className="p-4">
                <div className="text-[11px] text-[#8E8E98] mb-3 font-medium">UP NEXT — 5 TRACKS</div>
                <div className="space-y-1.5">
                  {queueItems.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -12 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.08 + 0.3 }}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                        item.active
                          ? 'bg-[#8B5CF6]/15 border border-[#8B5CF6]/75'
                          : 'border border-transparent hover:bg-white/5'
                      }`}
                    >
                      <div
                        className="w-8 h-8 rounded-md shrink-0"
                        style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}88)` }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className={`text-[11px] font-medium truncate ${item.active ? 'text-[#C4B5FD]' : 'text-[#F5F5F5]'}`}>
                          {item.title}
                        </div>
                        <div className="text-[9px] text-[#8E8E98] truncate">{item.artist}</div>
                      </div>
                      {item.active && (
                        <div className="flex items-end gap-0.5 h-4 shrink-0">
                          {[3, 5, 4, 3, 5].map((h, j) => (
                            <div
                              key={j}
                              className="w-0.5 bg-[#8B5CF6] rounded-full animate-pulse"
                              style={{ height: `${h * 2}px`, animationDelay: `${j * 0.1}s` }}
                            />
                          ))}
                        </div>
                      )}
                      <div className="text-[9px] text-[#8E8E98] shrink-0">{item.duration}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#818CF8]/10 border border-[#818CF8]/20 mb-6">
              <ListMusic size={14} className="text-[#818CF8]" />
              <span className="text-[12px] font-medium text-[#818CF8]">Smart Queue</span>
            </div>

            <h2
              className="text-[40px] md:text-[52px] font-black tracking-tight text-[#F5F5F5] leading-tight mb-6"
              style={{ letterSpacing: '-0.03em' }}
            >
              Your queue,
              <br />
              <span style={{ background: 'linear-gradient(135deg, #818CF8, #C084FC)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                intelligently ordered.
              </span>
            </h2>

            <p className="text-[16px] text-[#5A5A65] leading-relaxed mb-8">
              SleepChord's smart queue learns from what you skip, what you replay,
              and when you listen — always serving the right track at the right moment.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Shuffle, label: 'Smart Shuffle', desc: 'Mood-aware randomization', color: '#818CF8' },
                { icon: Zap, label: 'Instant Add', desc: 'Add to queue with one click', color: '#C084FC' },
              ].map(({ icon: Icon, label, desc, color }) => (
                <div key={label} className="p-4 rounded-xl border border-white/8 bento-card">
                  <Icon size={18} className="mb-2" style={{ color }} />
                  <div className="text-[13px] font-semibold text-[#F5F5F5] mb-1">{label}</div>
                  <div className="text-[11px] text-[#5A5A65]">{desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

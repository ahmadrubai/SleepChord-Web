import { motion } from 'motion/react'
import {
  Music2,
  Mic2,
  Library,
  Clock,
  Cpu,
  Activity,
  Layers,
  ChevronDown,
  Database,
  Zap,
  Volume2,
  ListMusic,
  Moon,
} from 'lucide-react'

const features = [
  {
    icon: Mic2,
    title: 'Live Lyrics',
    description: 'Real-time synchronized lyrics that follow along as you listen. Never lose the words again.',
    span: 'md:col-span-2',
    accent: '#A78BFA',
  },
  {
    icon: ListMusic,
    title: 'Smart Queue',
    description: 'Intelligent queue management that learns from your listening habits.',
    span: 'col-span-1',
    accent: '#818CF8',
  },
  {
    icon: Moon,
    title: 'Sleep Timer',
    description: 'Drift off to music. Automatically stops playback after your chosen duration.',
    span: 'col-span-1',
    accent: '#F472B6',
  },
  {
    icon: Cpu,
    title: 'Automatic Resource Optimization',
    description: 'CPU, RAM, and GPU usage is managed automatically for smooth, efficient playback.',
    span: 'md:col-span-2',
    accent: '#34D399',
  },
  {
    icon: Activity,
    title: 'Efficient Background Playback',
    description: 'Minimal resource consumption when SleepChord runs in the background.',
    span: 'col-span-1',
    accent: '#FBBF24',
  },
  {
    icon: Layers,
    title: 'Adaptive Rendering',
    description: 'Rendering scales to your hardware automatically, reducing unnecessary GPU load.',
    span: 'col-span-1',
    accent: '#60A5FA',
  },
  {
    icon: ChevronDown,
    title: 'Collapsible Lyrics Source',
    description: 'Toggle the Lyrics Source panel inline — cleaner interface, same power.',
    span: 'md:col-span-2',
    accent: '#A78BFA',
  },
  {
    icon: Library,
    title: 'Full Library',
    description: 'Browse your complete music collection with fast search and smart playlists.',
    span: 'col-span-1',
    accent: '#34D399',
  },
  {
    icon: Zap,
    title: 'Zero Lag Playback',
    description: 'Instant play, zero buffering. Pure desktop performance.',
    span: 'col-span-1',
    accent: '#FBBF24',
  },
  {
    icon: Volume2,
    title: 'Audio Controls',
    description: 'Equalizer, crossfade, and gapless playback for audiophile-level control on Windows.',
    span: 'md:col-span-2',
    accent: '#60A5FA',
  },
  {
    icon: Database,
    title: 'Improved Memory & Network',
    description: 'Smarter artwork caching and streamlined network request handling.',
    span: 'col-span-1',
    accent: '#F472B6',
  },
  {
    icon: Music2,
    title: 'Multi-Source',
    description: 'Stream from multiple providers in one unified interface.',
    span: 'col-span-1',
    accent: '#A78BFA',
  },
  {
    icon: Clock,
    title: 'History',
    description: 'Complete playback history with smart recents and listening stats.',
    span: 'md:col-span-2',
    accent: '#FB923C',
  },
]

function FeatureCard({
  icon: Icon,
  title,
  description,
  span,
  accent,
  index,
}: (typeof features)[0] & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className={`bento-card p-6 ${span} group cursor-default`}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
        style={{ background: `${accent}18` }}
      >
        <Icon size={18} style={{ color: accent }} />
      </div>
      <h3 className="text-[15px] font-semibold text-[#F5F5F5] mb-2">{title}</h3>
      <p className="text-[13.5px] text-[#8E8E98] leading-relaxed">{description}</p>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section id="features" className="relative py-28 px-6">
      {/* Section header */}
      <div className="max-w-7xl mx-auto mb-14 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="section-label mb-4"
        >
          Built different
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-[40px] md:text-[56px] font-black tracking-tight leading-tight text-[#F5F5F5]"
          style={{ letterSpacing: '-0.03em' }}
        >
          Every feature,
          <br />
          <span className="accent-text">intentionally designed.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="text-[16px] text-[#8E8E98] mt-4 max-w-xl mx-auto"
        >
          Not just another music player. SleepChord is built from the ground up for the desktop experience.
        </motion.p>
      </div>

      {/* Bento grid (balanced 12 cells across md:2-col and lg:4-col) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 auto-rows-auto">
        {features.map((feature, i) => (
          <FeatureCard key={feature.title} {...feature} index={i} />
        ))}
      </div>
    </section>
  )
}

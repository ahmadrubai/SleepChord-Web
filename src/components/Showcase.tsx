import { motion } from 'motion/react'
import {
  HomeWindow,
  LyricsWindow,
  ExploreWindow,
  NowPlayingWindow,
  LibraryWindow,
  SettingsWindow,
} from './AppWindows'

const screens = [
  { label: 'Home', component: HomeWindow, description: 'Your personalized hub with smart recommendations.' },
  { label: 'Explore', component: ExploreWindow, description: 'Discover music by genre, mood, and trend.' },
  { label: 'Now Playing', component: NowPlayingWindow, description: 'Immersive playback with album art and controls.' },
  { label: 'Live Lyrics', component: LyricsWindow, description: 'Synchronized lyrics that follow the music.' },
  { label: 'Library', component: LibraryWindow, description: 'Organize playlists, liked tracks, and collections.' },
  { label: 'Settings', component: SettingsWindow, description: 'Personalize every detail of your experience.' },
]

export default function Showcase() {
  return (
    <section id="showcase" className="relative py-28 px-6 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 50% 50%, rgba(139, 92, 246,0.04) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="section-label mb-4"
          >
            Application Showcase
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-[40px] md:text-[56px] font-black tracking-tight text-[#F5F5F5]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Crafted for the
            <br />
            <span className="accent-text">desktop.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="text-[15px] text-[#8E8E98] mt-4 max-w-xl mx-auto"
          >
            Six focused desktop views built for distraction-free listening on Windows.
          </motion.p>
        </div>

        {/* Balanced 6-window grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {screens.map(({ label, component: Comp, description }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.07, 0.3), ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div
                className="overflow-hidden rounded-xl border border-white/8 mb-3.5 transition-all duration-300 group-hover:border-[#A78BFA]/25"
                style={{ height: '255px' }}
              >
                <Comp />
              </div>
              <div className="px-1 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[14px] font-semibold text-[#F5F5F5] mb-0.5">{label}</div>
                  <div className="text-[13px] text-[#8E8E98]">{description}</div>
                </div>
                <span className="shrink-0 mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-[10px] text-[#8E8E98]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" />
                  Mockup
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { GitFork } from 'lucide-react'
import { useRef, type MouseEvent } from 'react'
import SoundWaveBackground from './SoundWaveBackground'
import {
  HomeWindow,
  LyricsWindow,
  ExploreWindow,
  NowPlayingWindow,
  SettingsWindow,
} from './AppWindows'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface HeroProps {
  release: ReleaseInfo
}

export default function Hero({ release }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.75], ['0%', '6%'])

  // Subtle mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 })

  const leftParallaxX = useTransform(smoothX, [-1, 1], [-10, 10])
  const leftParallaxY = useTransform(smoothY, [-1, 1], [-8, 8])
  const rightParallaxX = useTransform(smoothX, [-1, 1], [10, -10])
  const rightParallaxY = useTransform(smoothY, [-1, 1], [8, -8])
  const centerParallaxY = useTransform(smoothY, [-1, 1], [-5, 5])

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.25 },
    },
  }

  const textVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#101012' }}
    >
      {/* Animated sound-wave rings */}
      <SoundWaveBackground />

      {/* Radial gradient center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(139, 92, 246,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative z-10 flex flex-col items-center justify-center flex-1 pt-24 pb-8 px-4"
      >
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="section-label mb-5"
        >
          A new way to listen
        </motion.p>

        {/* Hero headline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-5"
        >
          <motion.h1
            variants={textVariants}
            className="font-black uppercase tracking-tight leading-[0.9] text-[#F5F5F5] select-none"
            style={{
              fontSize: 'clamp(48px, 8.5vw, 118px)',
              letterSpacing: '-0.03em',
              textShadow: '0 0 80px rgba(139, 92, 246,0.08)',
            }}
          >
            YOUR MUSIC.
            <br />
            YOUR RHYTHM.
          </motion.h1>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[#A1A1AA] text-center mb-7 max-w-md"
          style={{ fontSize: 'clamp(15px, 2vw, 18px)' }}
        >
          Music without distractions. Made for your desktop.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-4"
        >
          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.8" />
            </svg>
            Download for Windows
          </a>
          <a
            href="https://github.com/ahmadrubai/SleepChord"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GitFork size={16} />
            View on GitHub
          </a>
        </motion.div>

        {/* Version badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex items-center gap-2 text-[#8E8E98] text-[13px]"
        >
          <span>{release.version}</span>
          <span className="w-1 h-1 rounded-full bg-[#5A5A65]" />
          <span>Windows x64</span>
          {release.verified && (
            <>
              <span className="w-1 h-1 rounded-full bg-[#5A5A65]" />
              <span className="text-[#A78BFA]">Verified Release</span>
            </>
          )}
        </motion.div>

        {/* Floating Desktop Windows Layer */}
        <div className="relative w-full max-w-6xl mt-8 hidden lg:block" style={{ height: '470px' }}>
          {/* Left top - Live Lyrics */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: '0%',
              top: '0px',
              width: '255px',
              height: '215px',
              zIndex: 10,
              x: prefersReducedMotion ? 0 : leftParallaxX,
              y: prefersReducedMotion ? 0 : leftParallaxY,
            }}
            className="absolute"
          >
            <div className="float-1 w-full h-full">
              <LyricsWindow />
            </div>
          </motion.div>

          {/* Left bottom - Explore */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: '2%',
              bottom: '8px',
              width: '260px',
              height: '225px',
              zIndex: 12,
              x: prefersReducedMotion ? 0 : leftParallaxX,
              y: prefersReducedMotion ? 0 : rightParallaxY,
            }}
            className="absolute"
          >
            <div className="float-3 w-full h-full">
              <ExploreWindow />
            </div>
          </motion.div>

          {/* Center-bottom - Main Home Window (centered wrapper so float animation doesn't override translateX) */}
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-0"
            style={{ width: '440px', height: '280px', zIndex: 20 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: prefersReducedMotion ? 0 : centerParallaxY }}
              className="w-full h-full"
            >
              <div className="float-5 w-full h-full">
                <HomeWindow />
              </div>
            </motion.div>
          </div>

          {/* Right top - Now Playing */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
              right: '0%',
              top: '0px',
              width: '250px',
              height: '215px',
              zIndex: 10,
              x: prefersReducedMotion ? 0 : rightParallaxX,
              y: prefersReducedMotion ? 0 : leftParallaxY,
            }}
            className="absolute"
          >
            <div className="float-2 w-full h-full">
              <NowPlayingWindow />
            </div>
          </motion.div>

          {/* Right bottom - Settings */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            style={{
              right: '2%',
              bottom: '8px',
              width: '260px',
              height: '225px',
              zIndex: 12,
              x: prefersReducedMotion ? 0 : rightParallaxX,
              y: prefersReducedMotion ? 0 : rightParallaxY,
            }}
            className="absolute"
          >
            <div className="float-4 w-full h-full">
              <SettingsWindow />
            </div>
          </motion.div>
        </div>

        {/* Mobile / Tablet preview (< lg) */}
        <div className="lg:hidden mt-8 w-full max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            style={{ height: '250px' }}
          >
            <HomeWindow />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-28 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #101012)' }}
        aria-hidden="true"
      />
    </section>
  )
}

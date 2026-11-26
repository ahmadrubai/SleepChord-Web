import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Showcase from './components/Showcase'
import LiveLyrics from './components/LiveLyrics'
import SmartQueue from './components/SmartQueue'
import SleepTimer from './components/SleepTimer'
import DownloadSection from './components/DownloadSection'
import ChangelogAndFAQ from './components/ChangelogAndFAQ'
import Footer from './components/Footer'
import { useLatestRelease } from './hooks/useLatestRelease'

export default function App() {
  const [darkMode, setDarkMode] = useState(true)
  const release = useLatestRelease()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        background: darkMode ? '#101012' : '#18181D',
        color: '#F5F5F5',
      }}
    >
      <Navbar
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(!darkMode)}
        downloadUrl={release.downloadUrl}
      />
      <main>
        <Hero release={release} />
        <Features />
        <Showcase />
        <LiveLyrics />
        <SmartQueue />
        <SleepTimer />
        <DownloadSection release={release} />
        <ChangelogAndFAQ />
      </main>
      <Footer />
    </div>
  )
}

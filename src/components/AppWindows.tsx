import { WindowTitleBar, WindowSidebar } from './WindowChrome'

// Home window - large central hero window
export function HomeWindow() {
  const mixes = [
    { name: 'Daily Mix', gradient: 'linear-gradient(135deg, #4B2D7A 0%, #9333EA 100%)' },
    { name: 'Chill Vibes', gradient: 'linear-gradient(135deg, #134E4A 0%, #A78BFA 100%)' },
    { name: 'Focus', gradient: 'linear-gradient(135deg, #1E3A8A 0%, #6366F1 100%)' },
    { name: 'Late Night', gradient: 'linear-gradient(135deg, #312E81 0%, #0F172A 100%)' },
  ]

  return (
    <div className="window-chrome overflow-hidden flex flex-col h-full">
      <WindowTitleBar title="SleepChord" />
      {/* Top search bar */}
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-white/6 shrink-0">
        <div className="flex-1 bg-white/5 border border-white/6 rounded-md px-2.5 py-1 text-[9px] text-[#8E8E98]">
          Search for songs, artists, albums...
        </div>
        <div className="w-5 h-5 rounded-full bg-white/8 flex items-center justify-center shrink-0">
          <div className="w-2 h-2 rounded-full bg-[#A78BFA]" />
        </div>
      </div>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <WindowSidebar items={['Home', 'Explore', 'Library', 'History']} activeItem="Home" />
        {/* Content */}
        <div className="flex-1 p-3 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-semibold text-[#F5F5F5] mb-2">Made for You</div>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {mixes.map((mix) => (
                <div key={mix.name} className="min-w-0">
                  <div
                    className="aspect-[4/3] rounded-md mb-1 border border-white/10"
                    style={{ background: mix.gradient }}
                  />
                  <div className="text-[8px] font-medium text-[#D4D4D8] truncate">{mix.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-semibold text-[#F5F5F5] mb-1.5">Recently Played</div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              {[
                { track: 'Midnight Room', artist: 'Aero Sky', color: '#4B2D7A' },
                { track: 'Forest Rain', artist: 'Nature Sounds', color: '#1E4D3A' },
              ].map((item) => (
                <div key={item.track} className="flex items-center gap-2 py-0.5 min-w-0">
                  <div
                    className="w-6 h-6 rounded shrink-0 border border-white/10"
                    style={{ background: `linear-gradient(135deg, ${item.color}, #101012)` }}
                  />
                  <div className="min-w-0">
                    <div className="text-[8px] font-medium text-[#F5F5F5] truncate">{item.track}</div>
                    <div className="text-[7px] text-[#8E8E98] truncate">{item.artist}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Player bar */}
      <div className="border-t border-white/8 px-3 py-2 flex items-center gap-2.5 shrink-0 bg-black/25">
        <div className="w-7 h-7 rounded bg-gradient-to-br from-purple-700 to-teal-600 shrink-0 border border-white/10" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-[8px]">
            <span className="text-[#F5F5F5] font-medium truncate">Midnight Room — Aero Sky</span>
            <span className="text-[#8E8E98] tabular-nums ml-2 shrink-0">01:26 / 03:48</span>
          </div>
          <div className="mt-1.5 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-[42%] bg-[#A78BFA] rounded-full" />
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#D4D4D8] text-[9px] shrink-0">
          <span>⏮</span>
          <span className="w-5 h-5 rounded-full bg-[#F5F5F5] text-[#101012] flex items-center justify-center text-[8px] font-bold">
            ⏸
          </span>
          <span>⏭</span>
        </div>
      </div>
    </div>
  )
}

// Live Lyrics window
export function LyricsWindow() {
  return (
    <div className="window-chrome overflow-hidden flex flex-col h-full">
      <WindowTitleBar title="SleepChord — Lyrics" />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <WindowSidebar items={['Home', 'Explore', 'Lyrics', 'Library']} activeItem="Lyrics" />
        <div className="flex-1 p-3 flex flex-col justify-center gap-1.5 overflow-hidden">
          <div className="text-[8px] text-[#8E8E98] text-center mb-0.5 tabular-nums">02:14 / 03:52</div>
          {[
            { text: 'Staring at the ceiling', active: false },
            { text: 'In the silence of the night', active: false },
            { text: 'Thoughts keep running', active: true },
            { text: 'But the music feels right', active: false },
          ].map((line, i) => (
            <div
              key={i}
              className={`text-center px-2 py-0.5 rounded transition-all duration-300 ${
                line.active
                  ? 'text-[10.5px] font-semibold text-[#A78BFA] bg-[#A78BFA]/12'
                  : 'text-[9px] text-[#71717A]'
              }`}
            >
              {line.text}
            </div>
          ))}
        </div>
      </div>
      {/* Mini player */}
      <div className="border-t border-white/8 px-3 py-1.5 flex items-center gap-2 shrink-0 bg-black/25">
        <div className="text-[8px] text-[#D4D4D8] font-medium truncate">Midnight Room</div>
        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-[58%] bg-[#A78BFA] rounded-full" />
        </div>
        <div className="flex items-center gap-1.5 text-[#D4D4D8] text-[8px] shrink-0">
          <span>⏮</span>
          <span>⏸</span>
          <span>⏭</span>
        </div>
      </div>
    </div>
  )
}

// Explore window
export function ExploreWindow() {
  const topSongs = [
    { title: 'Neon Drift', artist: 'Kairo', gradient: 'linear-gradient(135deg, #4B2D7A, #7C3AED)' },
    { title: 'Afterglow', artist: 'Mina', gradient: 'linear-gradient(135deg, #1A4A6E, #0EA5E9)' },
    { title: 'Velvet Sky', artist: 'Solis', gradient: 'linear-gradient(135deg, #1E4D3A, #10B981)' },
  ]

  return (
    <div className="window-chrome overflow-hidden flex flex-col h-full">
      <WindowTitleBar title="SleepChord — Explore" />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <WindowSidebar items={['Home', 'Explore', 'Library']} activeItem="Explore" />
        <div className="flex-1 p-2.5 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <div className="text-[10.5px] font-semibold text-[#F5F5F5]">Explore</div>
              <div className="flex gap-1">
                {['Music', 'Podcasts'].map((tab, i) => (
                  <span
                    key={tab}
                    className={`text-[7.5px] px-1.5 py-0.5 rounded-full ${
                      i === 0 ? 'bg-[#A78BFA]/20 text-[#A78BFA] font-medium' : 'text-[#8E8E98]'
                    }`}
                  >
                    {tab}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-[8.5px] font-medium text-[#A1A1AA] mb-1">Top Songs</div>
            <div className="grid grid-cols-3 gap-1.5">
              {topSongs.map((song) => (
                <div key={song.title} className="min-w-0">
                  <div
                    className="aspect-[4/3] rounded-md mb-1 border border-white/10"
                    style={{ background: song.gradient }}
                  />
                  <div className="text-[7.5px] font-medium text-[#F5F5F5] truncate">{song.title}</div>
                  <div className="text-[6.5px] text-[#8E8E98] truncate">{song.artist}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[8.5px] font-medium text-[#A1A1AA] mb-1">Browse by Genre & Mood</div>
            <div className="flex flex-wrap gap-1">
              {['Pop', 'Electronic', 'Lo-Fi', 'Chill'].map((g) => (
                <span
                  key={g}
                  className="text-[7px] px-1.5 py-0.5 rounded bg-white/8 text-[#D4D4D8] border border-white/6"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Now Playing window
export function NowPlayingWindow() {
  return (
    <div className="window-chrome overflow-hidden flex flex-col h-full">
      <WindowTitleBar title="SleepChord — Now Playing" />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <WindowSidebar items={['Home', 'Explore', 'Library']} activeItem="Home" />
        <div className="flex-1 p-3 flex flex-col items-center justify-center gap-2">
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-700 via-indigo-700 to-teal-500 flex items-center justify-center border border-white/15 shadow-lg">
            <div className="w-5 h-5 rounded-full bg-black/60 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#A78BFA]" />
            </div>
          </div>
          <div className="text-center">
            <div className="text-[10px] font-semibold text-[#F5F5F5]">Midnight Room</div>
            <div className="text-[8px] text-[#8E8E98]">Aero Sky</div>
          </div>
          <div className="w-full max-w-[140px]">
            <div className="h-1 bg-white/10 rounded-full overflow-hidden mb-1">
              <div className="h-full w-[38%] bg-[#A78BFA] rounded-full" />
            </div>
            <div className="flex justify-between text-[7px] text-[#8E8E98] tabular-nums">
              <span>01:26</span>
              <span>03:48</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[#D4D4D8] text-[10px]">
            <span>⏮</span>
            <span className="w-5 h-5 rounded-full bg-[#F5F5F5] text-[#101012] flex items-center justify-center text-[8px] font-bold">
              ⏸
            </span>
            <span>⏭</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Library window
export function LibraryWindow() {
  const playlists = [
    { name: 'Liked Songs', count: '148 tracks', color: '#A78BFA' },
    { name: 'Night Drive', count: '34 tracks', color: '#818CF8' },
    { name: 'Deep Work', count: '52 tracks', color: '#F472B6' },
    { name: 'Ambient Rain', count: '19 tracks', color: '#34D399' },
  ]

  return (
    <div className="window-chrome overflow-hidden flex flex-col h-full">
      <WindowTitleBar title="SleepChord — Library" />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <WindowSidebar items={['Home', 'Explore', 'Library', 'History']} activeItem="Library" />
        <div className="flex-1 p-3 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-semibold text-[#F5F5F5] mb-2">Your Library</div>
            <div className="space-y-1.5">
              {playlists.map((pl) => (
                <div
                  key={pl.name}
                  className="flex items-center gap-2.5 px-2 py-1.5 rounded-md bg-white/4 border border-white/5"
                >
                  <div
                    className="w-5 h-5 rounded shrink-0"
                    style={{ background: `${pl.color}33`, border: `1px solid ${pl.color}55` }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[8.5px] font-medium text-[#F5F5F5] truncate">{pl.name}</div>
                    <div className="text-[7px] text-[#8E8E98]">{pl.count}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Settings window
export function SettingsWindow() {
  return (
    <div className="window-chrome overflow-hidden flex flex-col h-full">
      <WindowTitleBar title="SleepChord — Settings" />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div className="w-[74px] border-r border-white/6 p-2 shrink-0 flex flex-col gap-0.5 bg-black/15">
          {['Account', 'Playback', 'Audio', 'Appearance', 'Advanced'].map((item, i) => (
            <div
              key={item}
              className={`text-[8px] font-medium px-1.5 py-1.5 rounded-md truncate ${
                i === 3 ? 'text-[#A78BFA] bg-[#A78BFA]/12' : 'text-[#8E8E98]'
              }`}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="flex-1 p-3 overflow-hidden">
          <div className="text-[10.5px] font-semibold text-[#F5F5F5] mb-2.5">Appearance</div>
          <div className="mb-3">
            <div className="text-[8.5px] text-[#A1A1AA] mb-1.5 font-medium">Color Mode</div>
            <div className="flex items-center gap-1.5">
              {['Dark', 'Light', 'System'].map((mode) => (
                <div
                  key={mode}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md text-[8px] border ${
                    mode === 'Dark'
                      ? 'border-[#A78BFA] text-[#A78BFA] bg-[#A78BFA]/12'
                      : 'border-white/10 text-[#8E8E98]'
                  }`}
                >
                  {mode === 'Dark' && <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />}
                  {mode}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[8.5px] text-[#A1A1AA] mb-1.5 font-medium">Accent Color</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { name: 'Soft Violet', color: '#8B5CF6', active: true },
                { name: 'Electric Blue', color: '#3B82F6', active: false },
                { name: 'Dream Lavender', color: '#C084FC', active: false },
                { name: 'Acoustic Emerald', color: '#10B981', active: false },
              ].map((item) => (
                <div
                  key={item.name}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded-md border text-[7px] ${
                    item.active
                      ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#F5F5F5] font-medium'
                      : 'border-white/10 bg-white/3 text-[#9B9BA4]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

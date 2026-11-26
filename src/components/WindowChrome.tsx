interface WindowTitleBarProps {
  title?: string
  color?: string
}

export function WindowTitleBar({ title = 'SleepChord', color }: WindowTitleBarProps) {
  return (
    <div
      className="flex items-center justify-between px-3 py-2 border-b border-white/8 shrink-0"
      style={{ background: color || 'rgba(255,255,255,0.02)' }}
    >
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] text-[#8E8E98] font-medium flex items-center gap-1.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="4" y="9" width="2.5" height="6" rx="1.2" fill="currentColor" />
            <rect x="9" y="5" width="2.5" height="14" rx="1.2" fill="currentColor" />
            <rect x="14" y="7" width="2.5" height="10" rx="1.2" fill="currentColor" />
            <rect x="19" y="10" width="2.5" height="4" rx="1.2" fill="currentColor" />
          </svg>
          {title}
        </span>
      </div>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <div className="w-2 h-2 rounded-full bg-[#FF5F57]/80" />
        <div className="w-2 h-2 rounded-full bg-[#FEBC2E]/80" />
        <div className="w-2 h-2 rounded-full bg-[#28C840]/80" />
      </div>
    </div>
  )
}

export function WindowSidebar({
  items,
  activeItem,
}: {
  items: string[]
  activeItem?: string
}) {
  const active = activeItem ?? items[0]
  return (
    <div className="w-[78px] border-r border-white/6 p-2 shrink-0 flex flex-col gap-0.5 bg-black/15">
      {items.map((item) => {
        const isActive = item === active
        return (
          <div
            key={item}
            className={`text-[9px] font-medium px-2 py-1.5 rounded-md transition-colors truncate ${
              isActive
                ? 'text-[#A78BFA] bg-[#A78BFA]/12'
                : 'text-[#8E8E98]'
            }`}
          >
            {item}
          </div>
        )
      })}
    </div>
  )
}

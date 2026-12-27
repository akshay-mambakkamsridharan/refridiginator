import { motion } from 'framer-motion'

type Tab = 'fridge' | 'shopping' | 'history'

interface Props {
  active: Tab
  onChange: (tab: Tab) => void
  children: React.ReactNode
  userName?: string
  onSignOut: () => void
}

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'fridge', label: 'Fridge', icon: '🧊' },
  { id: 'shopping', label: 'Shopping', icon: '🛒' },
  { id: 'history', label: 'History', icon: '📋' },
]

export function Layout({ active, onChange, children, userName, onSignOut }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e0f5ec] to-[#fef9f3] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">🧊</span>
          <h1 className="text-lg font-black text-gray-800 tracking-tight">FridgeTrack</h1>
        </div>
        <div className="flex items-center gap-2">
          {userName && (
            <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full pl-1 pr-3 py-1">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#6dd5b0] to-[#5bc4a0] flex items-center justify-center text-white text-[10px] font-bold">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs text-gray-500 font-medium hidden sm:inline">{userName.split(' ')[0]}</span>
            </div>
          )}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onSignOut}
            className="text-xs text-gray-400 hover:text-gray-600 px-2 py-1 rounded-lg transition-colors"
          >
            Sign out
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>

      {/* Floating bottom nav pill */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 safe-area-pb">
        <div className="flex gap-1 bg-white/80 backdrop-blur-xl rounded-[22px] p-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.1),0_1px_4px_rgba(0,0,0,0.06)]">
          {TABS.map(tab => {
            const isActive = active === tab.id
            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => onChange(tab.id)}
                className={`relative flex items-center gap-1.5 px-5 py-2.5 rounded-[16px] transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-gradient-to-r from-[#6dd5b0] to-[#5bc4a0] rounded-[16px] shadow-md shadow-[#6dd5b0]/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 text-lg">{tab.icon}</span>
                <span className={`relative z-10 text-xs font-bold ${isActive ? '' : 'hidden sm:inline'}`}>{tab.label}</span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

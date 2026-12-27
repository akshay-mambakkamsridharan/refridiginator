import { motion } from 'framer-motion'
import type { HistoryItem, CatalogItem } from '../types'
import { getCatalogItem } from '../catalog'

interface Props {
  items: HistoryItem[]
  onBuyAgain: (item: CatalogItem) => void
}

const REASON_LABELS = {
  used_up: { label: 'Used up', color: 'text-emerald-600', bg: 'bg-emerald-50/80', icon: '✓' },
  expired: { label: 'Expired', color: 'text-red-500', bg: 'bg-red-50/80', icon: '⏰' },
  removed: { label: 'Removed', color: 'text-gray-400', bg: 'bg-gray-50/80', icon: '—' },
}

export function HistoryView({ items, onBuyAgain }: Props) {
  const grouped = groupByDate(items)

  return (
    <div className="flex-1 pb-24 px-4 pt-4 overflow-y-auto">
      <h1 className="text-2xl font-black text-gray-800 mb-5">History</h1>

      {items.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-gray-400 text-lg font-medium">No history yet</p>
          <p className="text-gray-300 text-sm mt-1">Items you use up or remove will appear here</p>
        </div>
      )}

      {grouped.map(([date, dayItems]) => (
        <div key={date} className="mb-6">
          <h3 className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2.5 flex items-center gap-2">
            <div className="h-px w-3 bg-gray-200" />
            {date}
          </h3>
          <div className="space-y-2">
            {dayItems.map((item, i) => {
              const reason = REASON_LABELS[item.reason]
              const catalogItem = getCatalogItem(item.catalogId)
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`flex items-center gap-3 ${reason.bg} rounded-2xl p-3.5`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-white/80 flex items-center justify-center text-xl shadow-sm">
                    {item.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 truncate text-[15px]">{item.name}</div>
                    <div className={`text-[11px] font-semibold ${reason.color} flex items-center gap-1`}>
                      <span>{reason.icon}</span>
                      {reason.label}
                    </div>
                  </div>
                  {catalogItem && (
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => onBuyAgain(catalogItem)}
                      className="px-3.5 py-2 bg-white rounded-xl text-sm font-semibold text-[#34a97e] shadow-sm shadow-gray-100 hover:shadow-md transition-shadow"
                    >
                      Buy again
                    </motion.button>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

function groupByDate(items: HistoryItem[]): [string, HistoryItem[]][] {
  const groups = new Map<string, HistoryItem[]>()
  const now = new Date()
  const today = now.toDateString()
  const yesterday = new Date(now.getTime() - 86400000).toDateString()

  for (const item of items) {
    const d = new Date(item.removedAt).toDateString()
    const label = d === today ? 'Today' : d === yesterday ? 'Yesterday' : new Date(item.removedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    const list = groups.get(label) ?? []
    list.push(item)
    groups.set(label, list)
  }

  return Array.from(groups.entries())
}

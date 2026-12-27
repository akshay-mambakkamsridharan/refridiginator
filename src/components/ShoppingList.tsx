import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ShoppingItem, CatalogItem } from '../types'
import { searchCatalog } from '../catalog'
import { BottomSheet } from './BottomSheet'

interface Props {
  items: ShoppingItem[]
  onToggle: (id: string, checked: boolean) => void
  onRemove: (id: string) => void
  onAdd: (item: CatalogItem) => void
  onCheckoutItem: (item: ShoppingItem) => void
}

export function ShoppingList({ items, onToggle, onRemove, onAdd, onCheckoutItem }: Props) {
  const [addOpen, setAddOpen] = useState(false)
  const [query, setQuery] = useState('')

  const unchecked = items.filter(i => !i.checked)
  const checked = items.filter(i => i.checked)

  return (
    <div className="flex-1 pb-24 px-4 pt-4 overflow-y-auto">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-black text-gray-800">Shopping List</h1>
          {unchecked.length > 0 && (
            <p className="text-sm text-gray-400 mt-0.5">{unchecked.length} item{unchecked.length > 1 ? 's' : ''} to buy</p>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setAddOpen(true)}
          className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#6dd5b0] to-[#5bc4a0] text-white text-2xl flex items-center justify-center shadow-lg shadow-[#6dd5b0]/25"
        >
          +
        </motion.button>
      </div>

      {items.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-400 text-lg font-medium">Your shopping list is empty</p>
          <p className="text-gray-300 text-sm mt-1">Items will appear here when you're running low</p>
        </div>
      )}

      {/* Unchecked items */}
      <div className="space-y-2.5 mb-6">
        <AnimatePresence>
          {unchecked.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ delay: i * 0.02 }}
              className={`flex items-center gap-3 bg-white rounded-2xl p-3.5 shadow-sm shadow-gray-100 ${
                item.autoAdded ? 'border-l-[3px] border-orange-300' : ''
              }`}
            >
              <motion.button
                whileTap={{ scale: 0.7 }}
                onClick={() => {
                  onToggle(item.id, true)
                  onCheckoutItem(item)
                }}
                className="w-7 h-7 rounded-full border-2 border-gray-200 flex items-center justify-center shrink-0 hover:border-[#6dd5b0] transition-colors"
              />
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-xl">
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-800 truncate text-[15px]">{item.name}</div>
                {item.autoAdded && (
                  <div className="text-[11px] text-orange-400 font-medium flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-orange-300" />
                    Auto-suggested
                  </div>
                )}
              </div>
              <motion.button
                whileTap={{ scale: 0.8 }}
                onClick={() => onRemove(item.id)}
                className="text-gray-200 hover:text-gray-400 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Checked items */}
      {checked.length > 0 && (
        <div>
          <h3 className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2 flex items-center gap-2">
            <div className="h-px flex-1 bg-gray-100" />
            Bought ({checked.length})
            <div className="h-px flex-1 bg-gray-100" />
          </h3>
          <div className="space-y-2">
            {checked.map(item => (
              <motion.div
                key={item.id}
                layout
                className="flex items-center gap-3 bg-gray-50/60 rounded-2xl p-3.5 opacity-50"
              >
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => onToggle(item.id, false)}
                  className="w-7 h-7 rounded-full bg-[#6dd5b0] flex items-center justify-center shrink-0"
                >
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.button>
                <div className="w-10 h-10 rounded-xl bg-gray-100/50 flex items-center justify-center text-xl">
                  {item.emoji}
                </div>
                <span className="font-medium text-gray-400 line-through flex-1 truncate">{item.name}</span>
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => onRemove(item.id)}
                  className="text-gray-200 p-1"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Add item sheet */}
      <BottomSheet open={addOpen} onClose={() => { setAddOpen(false); setQuery('') }} title="Add to Shopping List">
        <div className="relative mb-4">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search items..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-2xl text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#6dd5b0]/40 border border-gray-100 transition-shadow"
          />
        </div>
        <div className="space-y-1 max-h-60 overflow-y-auto">
          {searchCatalog(query).map(item => (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.97 }}
              onClick={() => { onAdd(item); setAddOpen(false); setQuery('') }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center text-xl">
                {item.emoji}
              </div>
              <span className="font-medium text-gray-700">{item.name}</span>
            </motion.button>
          ))}
        </div>
      </BottomSheet>
    </div>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BottomSheet } from './BottomSheet'
import { searchCatalog, CATALOG } from '../catalog'
import type { CatalogItem, FridgeZone } from '../types'

interface Props {
  open: boolean
  zone: FridgeZone
  onClose: () => void
  onAdd: (item: CatalogItem, data: {
    count?: number
    percentage?: number
    purchaseDate: string
    expiryDate: string
  }) => void
}

type Step = 'search' | 'details' | 'custom'

export function AddItemSheet({ open, zone, onClose, onAdd }: Props) {
  const [step, setStep] = useState<Step>('search')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<CatalogItem | null>(null)
  const [count, setCount] = useState(1)
  const [percentage, setPercentage] = useState(100)
  const [purchaseDate, setPurchaseDate] = useState(new Date().toISOString().split('T')[0])
  const [expiryDate, setExpiryDate] = useState('')

  // Custom item fields
  const [customName, setCustomName] = useState('')
  const [customMeasure, setCustomMeasure] = useState<'count' | 'volume'>('count')

  const reset = () => {
    setStep('search')
    setQuery('')
    setSelected(null)
    setCount(1)
    setPercentage(100)
    setPurchaseDate(new Date().toISOString().split('T')[0])
    setExpiryDate('')
    setCustomName('')
    setCustomMeasure('count')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const results = searchCatalog(query)

  const handleSelect = (item: CatalogItem) => {
    setSelected(item)
    if (item.measureType === 'count') setCount(1)
    else setPercentage(100)
    setStep('details')
  }

  const handleSubmit = () => {
    if (!selected) return
    onAdd(selected, {
      count: selected.measureType === 'count' ? count : undefined,
      percentage: selected.measureType === 'volume' ? percentage : undefined,
      purchaseDate,
      expiryDate,
    })
    reset()
  }

  const handleCustomSubmit = () => {
    if (!customName.trim()) return
    const customItem: CatalogItem = {
      id: `custom_${Date.now()}`,
      name: customName.trim(),
      emoji: '📦',
      category: 'other',
      defaultZone: zone,
      measureType: customMeasure,
    }
    setSelected(customItem)
    if (customMeasure === 'count') setCount(1)
    else setPercentage(100)
    setStep('details')
  }

  return (
    <BottomSheet open={open} onClose={handleClose} title={
      step === 'search' ? 'Add Item' :
      step === 'custom' ? 'New Item' :
      selected?.name ?? 'Details'
    }>
      {step === 'search' && (
        <div>
          <input
            type="text"
            placeholder="Search items..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            className="w-full px-4 py-3 bg-gray-100 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6dd5b0] mb-4"
          />
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {results.map(item => (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelect(item)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
              >
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <div className="font-medium text-gray-800">{item.name}</div>
                  <div className="text-xs text-gray-400 capitalize">{item.category}</div>
                </div>
              </motion.button>
            ))}
            {results.length === 0 && query && (
              <div className="text-center py-6">
                <p className="text-gray-400 mb-3">No items found</p>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setCustomName(query); setStep('custom') }}
                  className="px-6 py-2 bg-[#6dd5b0] text-white font-medium rounded-xl"
                >
                  + Create "{query}"
                </motion.button>
              </div>
            )}
          </div>
        </div>
      )}

      {step === 'custom' && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Item name"
            value={customName}
            onChange={e => setCustomName(e.target.value)}
            autoFocus
            className="w-full px-4 py-3 bg-gray-100 rounded-2xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#6dd5b0]"
          />
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">How is it measured?</label>
            <div className="flex gap-2">
              <button
                onClick={() => setCustomMeasure('count')}
                className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
                  customMeasure === 'count' ? 'bg-[#6dd5b0] text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                Count (1, 2, 3...)
              </button>
              <button
                onClick={() => setCustomMeasure('volume')}
                className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
                  customMeasure === 'volume' ? 'bg-[#6dd5b0] text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                Volume (%)
              </button>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCustomSubmit}
            disabled={!customName.trim()}
            className="w-full py-3 bg-[#6dd5b0] text-white font-bold rounded-2xl disabled:opacity-50"
          >
            Next
          </motion.button>
        </div>
      )}

      {step === 'details' && selected && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{selected.emoji}</span>
            <span className="text-xl font-bold text-gray-800">{selected.name}</span>
          </div>

          {selected.measureType === 'count' ? (
            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">How many?</label>
              <div className="flex items-center justify-center gap-4">
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setCount(Math.max(1, count - 1))}
                  className="w-12 h-12 rounded-full bg-gray-100 text-gray-600 text-2xl font-bold flex items-center justify-center"
                >
                  −
                </motion.button>
                <span className="text-3xl font-black text-gray-800 w-12 text-center">{count}</span>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setCount(count + 1)}
                  className="w-12 h-12 rounded-full bg-gray-100 text-gray-600 text-2xl font-bold flex items-center justify-center"
                >
                  +
                </motion.button>
              </div>
            </div>
          ) : (
            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">How full? {percentage}%</label>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={percentage}
                onChange={e => setPercentage(parseInt(e.target.value))}
                className="w-full accent-[#6dd5b0] h-3 rounded-full appearance-none bg-gray-200"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Purchased</label>
              <input
                type="date"
                value={purchaseDate}
                onChange={e => setPurchaseDate(e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#6dd5b0]"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Expires</label>
              <input
                type="date"
                value={expiryDate}
                onChange={e => setExpiryDate(e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#6dd5b0]"
              />
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            disabled={!expiryDate}
            className="w-full py-3 bg-[#6dd5b0] text-white font-bold rounded-2xl shadow-md disabled:opacity-50"
          >
            Add to Fridge
          </motion.button>
        </div>
      )}
    </BottomSheet>
  )
}

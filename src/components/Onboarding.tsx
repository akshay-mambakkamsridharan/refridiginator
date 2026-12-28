import { useState } from 'react'
import { motion } from 'framer-motion'
import { CATALOG, QUICK_START_IDS } from '../catalog'
import type { CatalogItem } from '../types'

interface Props {
  onComplete: (selectedItems: CatalogItem[]) => void
}

export function Onboarding({ onComplete }: Props) {
  const quickItems = CATALOG.filter(c => QUICK_START_IDS.includes(c.id))
  const [selected, setSelected] = useState<Set<string>>(new Set(QUICK_START_IDS))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleStock = async () => {
    console.log('[FridgeTrack] Stock button clicked, selected:', selected.size)
    if (loading || selected.size === 0) return
    setError(null)
    setLoading(true)
    try {
      const items = CATALOG.filter(c => selected.has(c.id))
      console.log('[FridgeTrack] Calling onComplete with', items.length, 'items')
      const result = onComplete(items)
      console.log('[FridgeTrack] onComplete returned:', typeof result, result)
      if (result && typeof (result as any).then === 'function') {
        await result
      }
      console.log('[FridgeTrack] onComplete finished successfully')
    } catch (e: any) {
      const msg = e?.message || e?.code || String(e)
      console.error('[FridgeTrack] Onboarding error:', msg, e)
      setError(msg)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e0f5ec] via-[#d4f0e4] to-[#fef9f3] p-6">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-lg mx-auto"
      >
        <div className="text-center mb-6">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-5xl mb-3"
          >
            🧊
          </motion.div>
          <h1 className="text-3xl font-black text-gray-800 mb-1 tracking-tight">What's in your fridge?</h1>
          <p className="text-gray-400 font-medium">Tap items you have. You can add more later.</p>
        </div>

        <div className="grid grid-cols-4 gap-2.5 mb-8">
          {quickItems.map((item, i) => {
            const isSelected = selected.has(item.id)
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03, type: 'spring', stiffness: 300, damping: 20 }}
                whileHover={{ scale: 1.08, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
                whileTap={{ scale: 0.88 }}
                onClick={() => toggle(item.id)}
                title={`${item.name} — ${item.measureType === 'count' ? '6 units' : '100%'}`}
                disabled={loading}
                className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-[background-color,box-shadow,ring-color] duration-200 ${
                  isSelected
                    ? 'bg-[#34a97e] text-white shadow-lg shadow-[#34a97e]/25 ring-2 ring-[#6dd5b0]/50'
                    : 'bg-white/80 text-gray-600 shadow-sm hover:shadow-lg hover:bg-white'
                } ${loading ? 'opacity-60 pointer-events-none' : ''}`}
              >
                <motion.span
                  className="text-[28px]"
                  animate={isSelected ? { rotateZ: [0, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {item.emoji}
                </motion.span>
                <span className="text-[11px] font-semibold truncate w-full text-center leading-tight">{item.name}</span>
              </motion.button>
            )
          })}
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm font-medium">
            {error}
          </div>
        )}

        <motion.button
          whileHover={loading ? {} : { scale: 1.01, y: -1 }}
          whileTap={loading ? {} : { scale: 0.98 }}
          onClick={handleStock}
          className={`w-full bg-gradient-to-r from-[#6dd5b0] to-[#5bc4a0] text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-[#6dd5b0]/30 transition-all ${
            loading ? 'opacity-70' : 'hover:shadow-xl'
          } ${selected.size === 0 ? 'opacity-40' : ''}`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="inline-block"
              >
                🧊
              </motion.span>
              Stocking your fridge...
            </span>
          ) : (
            `Stock my fridge (${selected.size} items)`
          )}
        </motion.button>
      </motion.div>
    </div>
  )
}

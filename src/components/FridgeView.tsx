import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { FridgeItem, FridgeZone, CatalogItem } from '../types'
import { ZONE_LABELS } from '../types'
import { BottomSheet } from './BottomSheet'
import { AddItemSheet } from './AddItemSheet'

interface Props {
  items: FridgeItem[]
  expiredIds: Set<string>
  soonIds: Set<string>
  lowStockItems: FridgeItem[]
  onAdjustCount: (item: FridgeItem, delta: number) => void
  onAdjustPercentage: (item: FridgeItem, pct: number) => void
  onRemoveItem: (item: FridgeItem, reason: 'used_up' | 'expired' | 'removed') => void
  onAddItem: (catalogItem: CatalogItem, data: { count?: number; percentage?: number; purchaseDate: string; expiryDate: string; zone?: FridgeZone }) => void
  onAddToShoppingList: (catalogItem: CatalogItem) => void
}

export function FridgeView({
  items, expiredIds, soonIds, lowStockItems,
  onAdjustCount, onAdjustPercentage, onRemoveItem, onAddItem, onAddToShoppingList,
}: Props) {
  const [doorOpen, setDoorOpen] = useState(false)
  const [selectedZone, setSelectedZone] = useState<FridgeZone | null>(null)
  const [addingToZone, setAddingToZone] = useState<FridgeZone | null>(null)
  const [editingItem, setEditingItem] = useState<FridgeItem | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setDoorOpen(true), 400)
    return () => clearTimeout(timer)
  }, [])

  const zoneItems = (zone: FridgeZone) => items.filter(i => i.zone === zone)

  return (
    <div className="flex-1 flex flex-col items-center pt-4 pb-24 px-4 overflow-y-auto">
      {/* Low stock alert */}
      {lowStockItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/60 rounded-2xl p-3 mb-4 flex items-center gap-3 shadow-sm"
        >
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
            <span className="text-sm">⚠️</span>
          </div>
          <div>
            <span className="text-sm text-amber-900 font-semibold">
              {lowStockItems.length} item{lowStockItems.length > 1 ? 's' : ''} running low
            </span>
            <p className="text-xs text-amber-700/70">Tap to add to shopping list</p>
          </div>
        </motion.div>
      )}

      {/* Fridge container */}
      <div className="relative w-full max-w-sm" style={{ perspective: '1200px' }}>
        {/* Fridge outer body — metallic frame */}
        <div className="relative rounded-[28px] bg-gradient-to-b from-[#d1d9e0] to-[#b8c4cf] p-[6px] shadow-[0_8px_32px_rgba(0,0,0,0.18),0_2px_8px_rgba(0,0,0,0.1)]">
          {/* Handle */}
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-[10px] h-24 rounded-full bg-gradient-to-r from-[#a0adb8] to-[#c5cfd8] shadow-[2px_2px_8px_rgba(0,0,0,0.15),-1px_0_2px_rgba(255,255,255,0.3)]" />

          {/* Inner fridge */}
          <div className="relative rounded-[22px] overflow-hidden bg-gradient-to-b from-[#f8fafc] to-[#eef2f6]">
            {/* Inner light glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(255,255,255,0.8)_0%,transparent_60%)] pointer-events-none z-10" />

            {/* Door animation overlay */}
            <AnimatePresence>
              {!doorOpen && (
                <motion.div
                  className="absolute inset-0 z-30 rounded-[22px] flex items-center justify-center cursor-pointer overflow-hidden"
                  initial={{ rotateY: 0 }}
                  exit={{ rotateY: -100 }}
                  transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
                  onClick={() => setDoorOpen(true)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#dfe6ed] via-[#cdd6df] to-[#b8c5d1]" />
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
                  <div className="relative text-7xl drop-shadow-lg">🧊</div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Zones */}
            <div className="flex flex-col relative">
              {/* Freezer */}
              <ZoneSlot
                zone="freezer"
                items={zoneItems('freezer')}
                expiredIds={expiredIds}
                soonIds={soonIds}
                onClick={() => setSelectedZone('freezer')}
                icon="❄️"
                bg="bg-gradient-to-b from-[#dbeafe] via-[#c7d9f5] to-[#bfdbfe]"
                height="min-h-[100px]"
              />
              <Shelf />

              {/* Top shelf */}
              <ZoneSlot
                zone="top_shelf"
                items={zoneItems('top_shelf')}
                expiredIds={expiredIds}
                soonIds={soonIds}
                onClick={() => setSelectedZone('top_shelf')}
                bg="bg-gradient-to-b from-white/90 to-white/70"
                height="min-h-[120px]"
              />
              <Shelf />

              {/* Bottom shelf */}
              <ZoneSlot
                zone="bottom_shelf"
                items={zoneItems('bottom_shelf')}
                expiredIds={expiredIds}
                soonIds={soonIds}
                onClick={() => setSelectedZone('bottom_shelf')}
                bg="bg-gradient-to-b from-white/70 to-[#f1f5f9]/80"
                height="min-h-[120px]"
              />
              <Shelf />

              {/* Door shelves */}
              <ZoneSlot
                zone="door"
                items={zoneItems('door')}
                expiredIds={expiredIds}
                soonIds={soonIds}
                onClick={() => setSelectedZone('door')}
                icon="🚪"
                bg="bg-gradient-to-b from-[#f1f5f9]/80 to-[#e8ecf1]"
                height="min-h-[100px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Zone bottom sheet */}
      <BottomSheet
        open={selectedZone !== null}
        onClose={() => { setSelectedZone(null); setEditingItem(null) }}
        title={selectedZone ? ZONE_LABELS[selectedZone] : ''}
      >
        {selectedZone && (
          <div>
            <div className="space-y-2.5 mb-4">
              {zoneItems(selectedZone).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <ItemRow
                    item={item}
                    isExpired={expiredIds.has(item.id)}
                    isExpiringSoon={soonIds.has(item.id)}
                    isEditing={editingItem?.id === item.id}
                    onEdit={() => setEditingItem(editingItem?.id === item.id ? null : item)}
                    onAdjustCount={(delta) => onAdjustCount(item, delta)}
                    onAdjustPercentage={(pct) => onAdjustPercentage(item, pct)}
                    onRemove={() => onRemoveItem(item, 'removed')}
                    onAddToShoppingList={onAddToShoppingList}
                  />
                </motion.div>
              ))}
              {zoneItems(selectedZone).length === 0 && (
                <div className="text-center py-10">
                  <div className="text-4xl mb-2">📭</div>
                  <p className="text-gray-400">Nothing here yet</p>
                </div>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setAddingToZone(selectedZone)}
              className="w-full py-3.5 bg-gradient-to-r from-[#6dd5b0] to-[#5bc4a0] text-white font-bold rounded-2xl shadow-md shadow-[#6dd5b0]/25 active:shadow-sm transition-shadow"
            >
              + Add Item
            </motion.button>
          </div>
        )}
      </BottomSheet>

      <AddItemSheet
        open={addingToZone !== null}
        zone={addingToZone ?? 'top_shelf'}
        onClose={() => setAddingToZone(null)}
        onAdd={(catalogItem, data) => {
          onAddItem(catalogItem, { ...data, zone: addingToZone ?? undefined })
          setAddingToZone(null)
        }}
      />
    </div>
  )
}

function Shelf() {
  return (
    <div className="relative h-[6px] z-10">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-b from-[#c8d3de] to-[#dce3ea]" />
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-b from-[#e8ecf1] to-transparent" />
      <div className="absolute inset-x-2 top-[1px] h-[1px] bg-white/40" />
    </div>
  )
}

function ZoneSlot({
  zone, items, expiredIds, soonIds, onClick, bg, height, icon,
}: {
  zone: FridgeZone
  items: FridgeItem[]
  expiredIds: Set<string>
  soonIds: Set<string>
  onClick: () => void
  bg: string
  height: string
  icon?: string
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.985 }}
      className={`${bg} ${height} p-3 cursor-pointer transition-all hover:brightness-[0.97] w-full text-left relative group`}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] font-bold text-gray-400/80 uppercase tracking-[0.1em] flex items-center gap-1">
          {icon && <span className="text-xs">{icon}</span>}
          {ZONE_LABELS[zone]}
        </span>
        {items.length > 0 && (
          <span className="text-[10px] text-gray-400/60 bg-white/40 px-1.5 py-0.5 rounded-full font-medium">
            {items.length}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.slice(0, 10).map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.02, type: 'spring', stiffness: 400, damping: 20 }}
            title={`${item.name} — ${item.measureType === 'count' ? `${item.count ?? 0} left` : `${item.percentage ?? 0}%`}`}
            className={`w-11 h-11 rounded-[14px] flex items-center justify-center text-[22px] relative
              shadow-[0_2px_8px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)]
              transition-transform group-hover:scale-105
              ${expiredIds.has(item.id)
                ? 'bg-red-50 ring-2 ring-red-400 shadow-red-200/40'
                : soonIds.has(item.id)
                ? 'bg-amber-50 ring-2 ring-amber-300 shadow-amber-200/40'
                : 'bg-white/90'
              }`}
          >
            <span className="relative z-10">{item.emoji}</span>
            {item.measureType === 'volume' && item.percentage !== undefined && item.percentage < 100 && (
              <div className="absolute inset-0 rounded-[14px] overflow-hidden">
                <div
                  className="absolute bottom-0 left-0 right-0 bg-[#6dd5b0]/20"
                  style={{ height: `${item.percentage}%` }}
                />
                <div
                  className="absolute left-0 right-0 h-[1px] bg-[#6dd5b0]/40"
                  style={{ bottom: `${item.percentage}%` }}
                />
              </div>
            )}
            {expiredIds.has(item.id) && (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white shadow-sm"
              />
            )}
          </motion.div>
        ))}
        {items.length > 10 && (
          <div className="w-11 h-11 rounded-[14px] bg-white/50 flex items-center justify-center text-xs text-gray-400 font-bold shadow-sm">
            +{items.length - 10}
          </div>
        )}
        {items.length === 0 && (
          <span className="text-xs text-gray-300 italic py-2">Empty — tap to add</span>
        )}
      </div>
    </motion.button>
  )
}

function ItemRow({
  item, isExpired, isExpiringSoon, isEditing,
  onEdit, onAdjustCount, onAdjustPercentage, onRemove, onAddToShoppingList,
}: {
  item: FridgeItem
  isExpired: boolean
  isExpiringSoon: boolean
  isEditing: boolean
  onEdit: () => void
  onAdjustCount: (delta: number) => void
  onAdjustPercentage: (pct: number) => void
  onRemove: () => void
  onAddToShoppingList: (catalogItem: CatalogItem) => void
}) {
  const isLow = item.measureType === 'count'
    ? (item.count ?? 0) <= 2
    : (item.percentage ?? 0) <= 30

  return (
    <div
      className={`rounded-2xl overflow-hidden transition-all ${
        isExpired ? 'bg-red-50/80 ring-1 ring-red-200' :
        isExpiringSoon ? 'bg-amber-50/80 ring-1 ring-amber-200' :
        'bg-gray-50/80'
      }`}
    >
      <div className="flex items-center gap-3 p-3 cursor-pointer active:bg-black/[0.02]" onClick={onEdit}>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
          isExpired ? 'bg-red-100' : isExpiringSoon ? 'bg-amber-100' : 'bg-white'
        }`}>
          {item.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-gray-800 truncate text-[15px]">{item.name}</div>
          <div className="text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
            {item.measureType === 'count' ? (
              <span className="bg-gray-100 px-1.5 py-0.5 rounded-md font-medium text-gray-600">
                {item.count ?? 0} left
              </span>
            ) : (
              <span className="bg-gray-100 px-1.5 py-0.5 rounded-md font-medium text-gray-600">
                {item.percentage ?? 0}%
              </span>
            )}
            {isExpired && <span className="text-red-500 font-bold text-[11px]">Expired</span>}
            {isExpiringSoon && !isExpired && <span className="text-amber-600 font-semibold text-[11px]">Expiring soon</span>}
            {isLow && !isExpired && !isExpiringSoon && <span className="text-orange-500 text-[11px] font-semibold">Low</span>}
          </div>
        </div>
        <motion.div animate={{ rotate: isEditing ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>

      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 space-y-3">
              <div className="h-px bg-gray-200/60" />
              {item.measureType === 'count' ? (
                <div className="flex items-center justify-center gap-5 py-1">
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => onAdjustCount(-1)}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-b from-red-50 to-red-100 text-red-500 text-2xl font-bold flex items-center justify-center shadow-sm active:shadow-none transition-shadow"
                  >
                    −
                  </motion.button>
                  <div className="w-16 text-center">
                    <motion.span
                      key={item.count}
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="text-4xl font-black text-gray-800 block"
                    >
                      {item.count ?? 0}
                    </motion.span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => onAdjustCount(1)}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-b from-green-50 to-green-100 text-green-500 text-2xl font-bold flex items-center justify-center shadow-sm active:shadow-none transition-shadow"
                  >
                    +
                  </motion.button>
                </div>
              ) : (
                <div className="space-y-2 py-1">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm text-gray-500">Remaining</span>
                    <span className="text-2xl font-black text-gray-800">{item.percentage ?? 0}%</span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 h-3 rounded-full bg-gray-100 top-1/2 -translate-y-1/2 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#6dd5b0] to-[#5bc4a0] rounded-full"
                        initial={false}
                        animate={{ width: `${item.percentage ?? 0}%` }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={item.percentage ?? 0}
                      onChange={e => onAdjustPercentage(parseInt(e.target.value))}
                      className="w-full relative z-10 opacity-0 h-6 cursor-pointer"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-300 font-medium uppercase tracking-wider">
                    <span>Empty</span>
                    <span>Full</span>
                  </div>
                </div>
              )}

              <div className="flex gap-3 text-[11px] text-gray-400">
                <span>📅 Bought {new Date(item.purchaseDate).toLocaleDateString()}</span>
                <span>⏰ Expires {new Date(item.expiryDate).toLocaleDateString()}</span>
              </div>

              <div className="flex gap-2">
                {isLow && (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onAddToShoppingList({
                      id: item.catalogId, name: item.name, emoji: item.emoji,
                      category: item.category, defaultZone: item.zone,
                      measureType: item.measureType, defaultUnit: item.unit,
                    })}
                    className="flex-1 py-2.5 bg-blue-50 text-blue-600 font-semibold rounded-xl text-sm active:bg-blue-100 transition-colors"
                  >
                    🛒 Add to list
                  </motion.button>
                )}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={onRemove}
                  className="flex-1 py-2.5 bg-red-50 text-red-400 font-semibold rounded-xl text-sm active:bg-red-100 transition-colors"
                >
                  🗑️ Remove
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

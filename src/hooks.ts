import { useState, useEffect, createContext, useContext } from 'react'
import type { User } from 'firebase/auth'
import {
  onAuth,
  subscribeFridgeItems,
  subscribeShoppingItems,
  subscribeHistory,
  addFridgeItem,
  updateFridgeItem,
  deleteFridgeItem,
  addShoppingItem,
  updateShoppingItem,
  deleteShoppingItem,
  addHistoryItem,
} from './firebase'
import type { FridgeItem, ShoppingItem, HistoryItem, CatalogItem, FridgeZone } from './types'
import { getCatalogItem } from './catalog'

// Auth context
interface AuthCtx {
  user: User | null
  loading: boolean
}

export const AuthContext = createContext<AuthCtx>({ user: null, loading: true })

export function useAuth() {
  return useContext(AuthContext)
}

export function useAuthState() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    return onAuth(u => {
      setUser(u)
      setLoading(false)
    })
  }, [])

  return { user, loading }
}

// Fridge items
export function useFridgeItems() {
  const { user } = useAuth()
  const [items, setItems] = useState<FridgeItem[]>([])

  useEffect(() => {
    if (!user) return
    return subscribeFridgeItems(user.uid, setItems)
  }, [user?.uid])

  const addItem = async (catalogItem: CatalogItem, data: {
    count?: number
    percentage?: number
    purchaseDate: string
    expiryDate: string
    zone?: FridgeZone
  }) => {
    if (!user) return
    await addFridgeItem({
      catalogId: catalogItem.id,
      name: catalogItem.name,
      emoji: catalogItem.emoji,
      category: catalogItem.category,
      zone: data.zone ?? catalogItem.defaultZone,
      measureType: catalogItem.measureType,
      ...(data.count !== undefined ? { count: data.count } : {}),
      ...(data.percentage !== undefined ? { percentage: data.percentage } : {}),
      unit: catalogItem.defaultUnit,
      purchaseDate: data.purchaseDate,
      expiryDate: data.expiryDate,
      userId: user.uid,
      createdAt: Date.now(),
    })
  }

  const updateItem = async (id: string, data: Partial<FridgeItem>) => {
    await updateFridgeItem(id, data)
  }

  const removeItem = async (item: FridgeItem, reason: 'used_up' | 'expired' | 'removed') => {
    if (!user) return
    await addHistoryItem({
      catalogId: item.catalogId,
      name: item.name,
      emoji: item.emoji,
      category: item.category,
      reason,
      removedAt: Date.now(),
      userId: user.uid,
    })
    await deleteFridgeItem(item.id)
  }

  const adjustCount = async (item: FridgeItem, delta: number) => {
    const newCount = Math.max(0, (item.count ?? 0) + delta)
    if (newCount === 0) {
      await removeItem(item, 'used_up')
      await checkAutoSuggest(item)
    } else {
      await updateItem(item.id, { count: newCount })
      if (newCount <= 2) await checkAutoSuggest(item)
    }
  }

  const adjustPercentage = async (item: FridgeItem, pct: number) => {
    if (pct <= 0) {
      await removeItem(item, 'used_up')
      await checkAutoSuggest(item)
    } else {
      await updateItem(item.id, { percentage: pct })
      if (pct <= 30) await checkAutoSuggest(item)
    }
  }

  const checkAutoSuggest = async (item: FridgeItem) => {
    if (!user) return
    // Auto-suggest is handled in the component layer via notifications
  }

  return { items, addItem, updateItem, removeItem, adjustCount, adjustPercentage }
}

// Shopping list
export function useShoppingList() {
  const { user } = useAuth()
  const [items, setItems] = useState<ShoppingItem[]>([])

  useEffect(() => {
    if (!user) return
    return subscribeShoppingItems(user.uid, setItems)
  }, [user?.uid])

  const addItem = async (catalogItem: CatalogItem, autoAdded = false) => {
    if (!user) return
    const exists = items.some(i => i.catalogId === catalogItem.id && !i.checked)
    if (exists) return
    await addShoppingItem({
      catalogId: catalogItem.id,
      name: catalogItem.name,
      emoji: catalogItem.emoji,
      category: catalogItem.category,
      zone: catalogItem.defaultZone,
      measureType: catalogItem.measureType,
      checked: false,
      userId: user.uid,
      createdAt: Date.now(),
      autoAdded,
    })
  }

  const toggleChecked = async (id: string, checked: boolean) => {
    await updateShoppingItem(id, { checked })
  }

  const removeItem = async (id: string) => {
    await deleteShoppingItem(id)
  }

  return { items, addItem, toggleChecked, removeItem }
}

// History
export function useHistoryItems() {
  const { user } = useAuth()
  const [items, setItems] = useState<HistoryItem[]>([])

  useEffect(() => {
    if (!user) return
    return subscribeHistory(user.uid, setItems)
  }, [user?.uid])

  return { items }
}

// Expiry check
export function useExpiryCheck(fridgeItems: FridgeItem[]) {
  const [expiredIds, setExpiredIds] = useState<Set<string>>(new Set())
  const [soonIds, setSoonIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    const now = new Date()
    const expired = new Set<string>()
    const soon = new Set<string>()

    for (const item of fridgeItems) {
      if (!item.expiryDate) continue
      const exp = new Date(item.expiryDate)
      if (exp <= now) {
        expired.add(item.id)
      } else {
        const diff = exp.getTime() - now.getTime()
        const days = diff / (1000 * 60 * 60 * 24)
        if (days <= 3) soon.add(item.id)
      }
    }

    setExpiredIds(expired)
    setSoonIds(soon)

    if (expired.size > 0 && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('FridgeTrack', {
        body: `${expired.size} item${expired.size > 1 ? 's have' : ' has'} expired!`,
        icon: '/fridge-icon.svg',
      })
    }
  }, [fridgeItems])

  return { expiredIds, soonIds }
}

// Low stock check
export function useLowStockCheck(fridgeItems: FridgeItem[]) {
  const [lowStockItems, setLowStockItems] = useState<FridgeItem[]>([])

  useEffect(() => {
    const low = fridgeItems.filter(item => {
      if (item.measureType === 'count') return (item.count ?? 0) <= 2
      if (item.measureType === 'volume') return (item.percentage ?? 0) <= 30
      return false
    })
    setLowStockItems(low)
  }, [fridgeItems])

  return { lowStockItems }
}

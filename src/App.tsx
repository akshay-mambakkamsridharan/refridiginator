import { useState, useEffect, useCallback } from 'react'
import {
  AuthContext,
  useAuthState,
  useFridgeItems,
  useShoppingList,
  useHistoryItems,
  useExpiryCheck,
  useLowStockCheck,
} from './hooks'
import { signOut, addFridgeItem } from './firebase'
import { LoginScreen } from './components/LoginScreen'
import { Onboarding } from './components/Onboarding'
import { Layout } from './components/Layout'
import { FridgeView } from './components/FridgeView'
import { ShoppingList } from './components/ShoppingList'
import { HistoryView } from './components/HistoryView'
import { AddItemSheet } from './components/AddItemSheet'
import type { CatalogItem, ShoppingItem } from './types'

type Tab = 'fridge' | 'shopping' | 'history'

export default function App() {
  const authState = useAuthState()

  if (authState.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#e0f5ec] to-[#fef9f3] flex items-center justify-center">
        <div className="text-6xl animate-bounce">🧊</div>
      </div>
    )
  }

  if (!authState.user) {
    return <LoginScreen />
  }

  return (
    <AuthContext.Provider value={{ user: authState.user, loading: false }}>
      <AuthenticatedApp userId={authState.user.uid} userName={authState.user.displayName ?? undefined} />
    </AuthContext.Provider>
  )
}

function AuthenticatedApp({ userId, userName }: { userId: string; userName?: string }) {
  const [tab, setTab] = useState<Tab>('fridge')
  const [onboarded, setOnboarded] = useState(() => {
    return localStorage.getItem('fridgetrack_onboarded') === 'true'
  })
  const [checkoutItem, setCheckoutItem] = useState<ShoppingItem | null>(null)

  const fridge = useFridgeItems()
  const shopping = useShoppingList()
  const history = useHistoryItems()
  const { expiredIds, soonIds } = useExpiryCheck(fridge.items)
  const { lowStockItems } = useLowStockCheck(fridge.items)

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  // Auto-suggest low stock items to shopping list
  useEffect(() => {
    for (const item of lowStockItems) {
      const catalogItem: CatalogItem = {
        id: item.catalogId,
        name: item.name,
        emoji: item.emoji,
        category: item.category,
        defaultZone: item.zone,
        measureType: item.measureType,
        defaultUnit: item.unit,
      }
      shopping.addItem(catalogItem, true)
    }
  }, [lowStockItems.map(i => i.id).join(',')])

  const handleOnboardingComplete = async (selectedItems: CatalogItem[]) => {
    console.log('[FridgeTrack] handleOnboardingComplete called, userId:', userId, 'items:', selectedItems.length)
    const today = new Date().toISOString().split('T')[0]
    const weekLater = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]

    for (const item of selectedItems) {
      console.log('[FridgeTrack] Adding item:', item.name)
      await addFridgeItem({
        catalogId: item.id,
        name: item.name,
        emoji: item.emoji,
        category: item.category,
        zone: item.defaultZone,
        measureType: item.measureType,
        ...(item.measureType === 'count' ? { count: 6 } : { percentage: 100 }),
        unit: item.defaultUnit,
        purchaseDate: today,
        expiryDate: weekLater,
        userId: userId,
        createdAt: Date.now(),
      })
    }
    console.log('[FridgeTrack] All items added, setting onboarded flag')
    localStorage.setItem('fridgetrack_onboarded', 'true')
    setOnboarded(true)
  }

  const handleCheckoutItem = useCallback((item: ShoppingItem) => {
    setCheckoutItem(item)
    setTab('fridge')
  }, [])

  if (!onboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <Layout
      active={tab}
      onChange={setTab}
      userName={userName}
      onSignOut={signOut}
    >
      {tab === 'fridge' && (
        <FridgeView
          items={fridge.items}
          expiredIds={expiredIds}
          soonIds={soonIds}
          lowStockItems={lowStockItems}
          onAdjustCount={fridge.adjustCount}
          onAdjustPercentage={fridge.adjustPercentage}
          onRemoveItem={fridge.removeItem}
          onAddItem={fridge.addItem}
          onAddToShoppingList={(item) => shopping.addItem(item)}
        />
      )}
      {tab === 'shopping' && (
        <ShoppingList
          items={shopping.items}
          onToggle={shopping.toggleChecked}
          onRemove={shopping.removeItem}
          onAdd={(item) => shopping.addItem(item)}
          onCheckoutItem={handleCheckoutItem}
        />
      )}
      {tab === 'history' && (
        <HistoryView
          items={history.items}
          onBuyAgain={(item) => { shopping.addItem(item); setTab('shopping') }}
        />
      )}

      {/* Checkout flow: when checking off a shopping item, prompt to add to fridge */}
      <AddItemSheet
        open={checkoutItem !== null}
        zone={checkoutItem?.zone ?? 'top_shelf'}
        onClose={() => setCheckoutItem(null)}
        onAdd={(catalogItem, data) => {
          fridge.addItem(catalogItem, { ...data, zone: checkoutItem?.zone })
          if (checkoutItem) shopping.removeItem(checkoutItem.id)
          setCheckoutItem(null)
        }}
      />
    </Layout>
  )
}

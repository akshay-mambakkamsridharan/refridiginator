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
import { signOut } from './firebase'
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
    <AuthContext value={{ user: authState.user, loading: false }}>
      <AuthenticatedApp userName={authState.user.displayName ?? undefined} />
    </AuthContext>
  )
}

function AuthenticatedApp({ userName }: { userName?: string }) {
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

  const handleOnboardingComplete = useCallback(async (selectedItems: CatalogItem[]) => {
    const today = new Date().toISOString().split('T')[0]
    const weekLater = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]

    await Promise.all(selectedItems.map(item =>
      fridge.addItem(item, {
        count: item.measureType === 'count' ? 6 : undefined,
        percentage: item.measureType === 'volume' ? 100 : undefined,
        purchaseDate: today,
        expiryDate: weekLater,
      })
    ))
    localStorage.setItem('fridgetrack_onboarded', 'true')
    setOnboarded(true)
  }, [fridge.addItem])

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

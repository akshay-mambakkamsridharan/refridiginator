export type MeasureType = 'count' | 'volume'
export type FridgeZone = 'freezer' | 'top_shelf' | 'bottom_shelf' | 'door'
export type ItemCategory =
  | 'dairy'
  | 'vegetables'
  | 'fruits'
  | 'meat'
  | 'beverages'
  | 'condiments'
  | 'grains'
  | 'frozen'
  | 'snacks'
  | 'other'

export interface CatalogItem {
  id: string
  name: string
  emoji: string
  category: ItemCategory
  defaultZone: FridgeZone
  measureType: MeasureType
  defaultUnit?: string
}

export interface FridgeItem {
  id: string
  catalogId: string
  name: string
  emoji: string
  category: ItemCategory
  zone: FridgeZone
  measureType: MeasureType
  count?: number
  percentage?: number
  unit?: string
  purchaseDate: string
  expiryDate: string
  userId: string
  createdAt: number
}

export interface ShoppingItem {
  id: string
  catalogId: string
  name: string
  emoji: string
  category: ItemCategory
  zone: FridgeZone
  measureType: MeasureType
  checked: boolean
  userId: string
  createdAt: number
  autoAdded?: boolean
}

export interface HistoryItem {
  id: string
  catalogId: string
  name: string
  emoji: string
  category: ItemCategory
  reason: 'used_up' | 'expired' | 'removed'
  removedAt: number
  userId: string
}

export const ZONE_LABELS: Record<FridgeZone, string> = {
  freezer: 'Freezer',
  top_shelf: 'Top Shelf',
  bottom_shelf: 'Bottom Shelf',
  door: 'Door',
}

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  dairy: 'Dairy',
  vegetables: 'Vegetables',
  fruits: 'Fruits',
  meat: 'Meat & Seafood',
  beverages: 'Beverages',
  condiments: 'Condiments',
  grains: 'Grains & Bread',
  frozen: 'Frozen',
  snacks: 'Snacks',
  other: 'Other',
}

export const CATEGORY_COLORS: Record<ItemCategory, string> = {
  dairy: '#a1c4fd',
  vegetables: '#c3f0ca',
  fruits: '#ffecd2',
  meat: '#ff9a9e',
  beverages: '#a1c4fd',
  condiments: '#fbc2eb',
  grains: '#ffecd2',
  frozen: '#c2e9fb',
  snacks: '#fbc2eb',
  other: '#d5d5d5',
}

import type { CatalogItem } from './types'

export const CATALOG: CatalogItem[] = [
  // Dairy
  { id: 'milk', name: 'Milk', emoji: '🥛', category: 'dairy', defaultZone: 'door', measureType: 'volume', defaultUnit: 'L' },
  { id: 'butter', name: 'Butter', emoji: '🧈', category: 'dairy', defaultZone: 'door', measureType: 'volume', defaultUnit: 'g' },
  { id: 'cheese', name: 'Cheese', emoji: '🧀', category: 'dairy', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'yogurt', name: 'Yogurt', emoji: '🫙', category: 'dairy', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'cream', name: 'Cream', emoji: '🍶', category: 'dairy', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'eggs', name: 'Eggs', emoji: '🥚', category: 'dairy', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'cream_cheese', name: 'Cream Cheese', emoji: '🧀', category: 'dairy', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'sour_cream', name: 'Sour Cream', emoji: '🫙', category: 'dairy', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'ml' },

  // Vegetables
  { id: 'onion', name: 'Onion', emoji: '🧅', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'tomato', name: 'Tomato', emoji: '🍅', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'carrot', name: 'Carrot', emoji: '🥕', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'potato', name: 'Potato', emoji: '🥔', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'cucumber', name: 'Cucumber', emoji: '🥒', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'bell_pepper', name: 'Bell Pepper', emoji: '🫑', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'broccoli', name: 'Broccoli', emoji: '🥦', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'lettuce', name: 'Lettuce', emoji: '🥬', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'spinach', name: 'Spinach', emoji: '🥬', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'garlic', name: 'Garlic', emoji: '🧄', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'mushroom', name: 'Mushrooms', emoji: '🍄', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'corn', name: 'Corn', emoji: '🌽', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'ginger', name: 'Ginger', emoji: '🫚', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'celery', name: 'Celery', emoji: '🥬', category: 'vegetables', defaultZone: 'bottom_shelf', measureType: 'count' },

  // Fruits
  { id: 'apple', name: 'Apple', emoji: '🍎', category: 'fruits', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'banana', name: 'Banana', emoji: '🍌', category: 'fruits', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'orange', name: 'Orange', emoji: '🍊', category: 'fruits', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'lemon', name: 'Lemon', emoji: '🍋', category: 'fruits', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'grapes', name: 'Grapes', emoji: '🍇', category: 'fruits', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'strawberry', name: 'Strawberries', emoji: '🍓', category: 'fruits', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'blueberry', name: 'Blueberries', emoji: '🫐', category: 'fruits', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'watermelon', name: 'Watermelon', emoji: '🍉', category: 'fruits', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'avocado', name: 'Avocado', emoji: '🥑', category: 'fruits', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'peach', name: 'Peach', emoji: '🍑', category: 'fruits', defaultZone: 'top_shelf', measureType: 'count' },

  // Meat & Seafood
  { id: 'chicken', name: 'Chicken', emoji: '🍗', category: 'meat', defaultZone: 'bottom_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'beef', name: 'Beef', emoji: '🥩', category: 'meat', defaultZone: 'bottom_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'fish', name: 'Fish', emoji: '🐟', category: 'meat', defaultZone: 'bottom_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'shrimp', name: 'Shrimp', emoji: '🦐', category: 'meat', defaultZone: 'freezer', measureType: 'volume', defaultUnit: 'g' },
  { id: 'bacon', name: 'Bacon', emoji: '🥓', category: 'meat', defaultZone: 'bottom_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'sausage', name: 'Sausage', emoji: '🌭', category: 'meat', defaultZone: 'bottom_shelf', measureType: 'count' },
  { id: 'ham', name: 'Ham', emoji: '🍖', category: 'meat', defaultZone: 'bottom_shelf', measureType: 'volume', defaultUnit: 'g' },

  // Beverages
  { id: 'juice', name: 'Juice', emoji: '🧃', category: 'beverages', defaultZone: 'door', measureType: 'volume', defaultUnit: 'L' },
  { id: 'water', name: 'Water Bottle', emoji: '💧', category: 'beverages', defaultZone: 'door', measureType: 'count' },
  { id: 'soda', name: 'Soda', emoji: '🥤', category: 'beverages', defaultZone: 'door', measureType: 'count' },
  { id: 'beer', name: 'Beer', emoji: '🍺', category: 'beverages', defaultZone: 'door', measureType: 'count' },
  { id: 'wine', name: 'Wine', emoji: '🍷', category: 'beverages', defaultZone: 'door', measureType: 'count' },
  { id: 'coffee_creamer', name: 'Coffee Creamer', emoji: '☕', category: 'beverages', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },

  // Condiments & Sauces
  { id: 'ketchup', name: 'Ketchup', emoji: '🍅', category: 'condiments', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'mustard', name: 'Mustard', emoji: '🟡', category: 'condiments', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'mayo', name: 'Mayonnaise', emoji: '🫙', category: 'condiments', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'hot_sauce', name: 'Hot Sauce', emoji: '🌶️', category: 'condiments', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'soy_sauce', name: 'Soy Sauce', emoji: '🫘', category: 'condiments', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'salad_dressing', name: 'Salad Dressing', emoji: '🥗', category: 'condiments', defaultZone: 'door', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'jam', name: 'Jam', emoji: '🍓', category: 'condiments', defaultZone: 'door', measureType: 'volume', defaultUnit: 'g' },

  // Grains & Bread
  { id: 'bread', name: 'Bread', emoji: '🍞', category: 'grains', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'tortilla', name: 'Tortillas', emoji: '🫓', category: 'grains', defaultZone: 'top_shelf', measureType: 'count' },
  { id: 'bagel', name: 'Bagels', emoji: '🥯', category: 'grains', defaultZone: 'top_shelf', measureType: 'count' },

  // Frozen
  { id: 'ice_cream', name: 'Ice Cream', emoji: '🍦', category: 'frozen', defaultZone: 'freezer', measureType: 'volume', defaultUnit: 'ml' },
  { id: 'frozen_pizza', name: 'Frozen Pizza', emoji: '🍕', category: 'frozen', defaultZone: 'freezer', measureType: 'count' },
  { id: 'frozen_veggies', name: 'Frozen Vegetables', emoji: '🥦', category: 'frozen', defaultZone: 'freezer', measureType: 'volume', defaultUnit: 'g' },
  { id: 'frozen_fruit', name: 'Frozen Fruit', emoji: '🍓', category: 'frozen', defaultZone: 'freezer', measureType: 'volume', defaultUnit: 'g' },
  { id: 'frozen_chicken', name: 'Frozen Chicken', emoji: '🍗', category: 'frozen', defaultZone: 'freezer', measureType: 'volume', defaultUnit: 'g' },

  // Snacks
  { id: 'hummus', name: 'Hummus', emoji: '🫘', category: 'snacks', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'dip', name: 'Dip', emoji: '🫙', category: 'snacks', defaultZone: 'top_shelf', measureType: 'volume', defaultUnit: 'g' },
  { id: 'chocolate', name: 'Chocolate', emoji: '🍫', category: 'snacks', defaultZone: 'top_shelf', measureType: 'count' },
]

export const QUICK_START_IDS = [
  'milk', 'eggs', 'butter', 'cheese', 'bread',
  'chicken', 'onion', 'tomato', 'carrot', 'lettuce',
  'apple', 'banana', 'juice', 'yogurt', 'ketchup',
  'mayo', 'garlic', 'bell_pepper', 'lemon',
]

export function getCatalogItem(id: string): CatalogItem | undefined {
  return CATALOG.find(item => item.id === id)
}

export function searchCatalog(query: string): CatalogItem[] {
  const q = query.toLowerCase().trim()
  if (!q) return CATALOG
  return CATALOG.filter(item =>
    item.name.toLowerCase().includes(q) ||
    item.category.includes(q)
  )
}

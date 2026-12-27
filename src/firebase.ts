import type { FridgeItem, ShoppingItem, HistoryItem } from './types'

const hasFirebaseConfig = !!(
  import.meta.env.VITE_FIREBASE_API_KEY &&
  import.meta.env.VITE_FIREBASE_API_KEY !== 'your-api-key'
)

export const DEMO_MODE = !hasFirebaseConfig

// ---- Firebase (when configured) ----
let auth: any = null
let db: any = null

if (hasFirebaseConfig) {
  import('firebase/app').then(async ({ initializeApp }) => {
    const fbAuth = await import('firebase/auth')
    const fbStore = await import('firebase/firestore')

    const app = initializeApp({
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    })
    auth = fbAuth.getAuth(app)
    db = fbStore.getFirestore(app)
    fbStore.enableIndexedDbPersistence(db).catch(() => {})
  })
}

// ---- Local storage helpers (demo mode) ----
function localGet<T>(key: string): T[] {
  try { return JSON.parse(localStorage.getItem(key) || '[]') }
  catch { return [] }
}

function localSet<T>(key: string, items: T[]) {
  localStorage.setItem(key, JSON.stringify(items))
}

type Unsub = () => void
const listeners = new Map<string, Set<() => void>>()

function localNotify(key: string) {
  listeners.get(key)?.forEach(fn => fn())
}

function localSubscribe<T>(key: string, cb: (items: T[]) => void): Unsub {
  cb(localGet(key))
  const fn = () => cb(localGet(key))
  if (!listeners.has(key)) listeners.set(key, new Set())
  listeners.get(key)!.add(fn)
  return () => { listeners.get(key)?.delete(fn) }
}

function localAdd<T extends { id?: string }>(key: string, item: T): string {
  const id = `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  const items = localGet<T>(key)
  items.unshift({ ...item, id })
  localSet(key, items)
  localNotify(key)
  return id
}

function localUpdate<T extends { id?: string }>(key: string, id: string, data: Partial<T>) {
  const items = localGet<T>(key)
  const idx = items.findIndex((i: any) => i.id === id)
  if (idx >= 0) {
    items[idx] = { ...items[idx], ...data }
    localSet(key, items)
    localNotify(key)
  }
}

function localDelete<T extends { id?: string }>(key: string, id: string) {
  const items = localGet<T>(key).filter((i: any) => i.id !== id)
  localSet(key, items)
  localNotify(key)
}

// ---- Public API (auto-selects demo vs Firebase) ----

export function signInWithGoogle() {
  if (DEMO_MODE) return Promise.resolve()
  return import('firebase/auth').then(({ GoogleAuthProvider, signInWithPopup }) =>
    signInWithPopup(auth, new GoogleAuthProvider())
  )
}

export function signOut() {
  if (DEMO_MODE) return Promise.resolve()
  return import('firebase/auth').then(({ signOut: s }) => s(auth))
}

export function onAuth(cb: (user: any) => void): Unsub {
  if (DEMO_MODE) {
    cb({ uid: 'demo', displayName: 'Demo User' })
    return () => {}
  }
  const check = () => {
    if (auth) {
      import('firebase/auth').then(({ onAuthStateChanged }) => {
        onAuthStateChanged(auth, cb)
      })
    } else {
      setTimeout(check, 100)
    }
  }
  check()
  return () => {}
}

// Fridge items
export function subscribeFridgeItems(userId: string, cb: (items: FridgeItem[]) => void): Unsub {
  if (DEMO_MODE) return localSubscribe('ft_fridge', cb)
  const fbStore = import('firebase/firestore')
  let unsub: Unsub = () => {}
  fbStore.then(({ collection, query, where, orderBy, onSnapshot }) => {
    const q = query(collection(db, 'fridgeItems'), where('userId', '==', userId), orderBy('createdAt', 'desc'))
    unsub = onSnapshot(q, snap => cb(snap.docs.map((d: any) => ({ id: d.id, ...d.data() }))))
  })
  return () => unsub()
}

export async function addFridgeItem(item: Omit<FridgeItem, 'id'>) {
  if (DEMO_MODE) return localAdd('ft_fridge', { ...item, createdAt: Date.now() })
  const { collection, addDoc } = await import('firebase/firestore')
  return addDoc(collection(db, 'fridgeItems'), { ...item, createdAt: Date.now() })
}

export async function updateFridgeItem(id: string, data: Partial<FridgeItem>) {
  if (DEMO_MODE) return localUpdate('ft_fridge', id, data)
  const { doc, updateDoc } = await import('firebase/firestore')
  return updateDoc(doc(db, 'fridgeItems', id), data)
}

export async function deleteFridgeItem(id: string) {
  if (DEMO_MODE) return localDelete('ft_fridge', id)
  const { doc, deleteDoc } = await import('firebase/firestore')
  return deleteDoc(doc(db, 'fridgeItems', id))
}

// Shopping list
export function subscribeShoppingItems(userId: string, cb: (items: ShoppingItem[]) => void): Unsub {
  if (DEMO_MODE) return localSubscribe('ft_shopping', cb)
  let unsub: Unsub = () => {}
  import('firebase/firestore').then(({ collection, query, where, orderBy, onSnapshot }) => {
    const q = query(collection(db, 'shoppingItems'), where('userId', '==', userId), orderBy('createdAt', 'desc'))
    unsub = onSnapshot(q, snap => cb(snap.docs.map((d: any) => ({ id: d.id, ...d.data() }))))
  })
  return () => unsub()
}

export async function addShoppingItem(item: Omit<ShoppingItem, 'id'>) {
  if (DEMO_MODE) return localAdd('ft_shopping', { ...item, createdAt: Date.now() })
  const { collection, addDoc } = await import('firebase/firestore')
  return addDoc(collection(db, 'shoppingItems'), { ...item, createdAt: Date.now() })
}

export async function updateShoppingItem(id: string, data: Partial<ShoppingItem>) {
  if (DEMO_MODE) return localUpdate('ft_shopping', id, data)
  const { doc, updateDoc } = await import('firebase/firestore')
  return updateDoc(doc(db, 'shoppingItems', id), data)
}

export async function deleteShoppingItem(id: string) {
  if (DEMO_MODE) return localDelete('ft_shopping', id)
  const { doc, deleteDoc } = await import('firebase/firestore')
  return deleteDoc(doc(db, 'shoppingItems', id))
}

// History
export function subscribeHistory(userId: string, cb: (items: HistoryItem[]) => void): Unsub {
  if (DEMO_MODE) return localSubscribe('ft_history', cb)
  let unsub: Unsub = () => {}
  import('firebase/firestore').then(({ collection, query, where, orderBy, onSnapshot }) => {
    const q = query(collection(db, 'historyItems'), where('userId', '==', userId), orderBy('removedAt', 'desc'))
    unsub = onSnapshot(q, snap => cb(snap.docs.map((d: any) => ({ id: d.id, ...d.data() }))))
  })
  return () => unsub()
}

export async function addHistoryItem(item: Omit<HistoryItem, 'id'>) {
  if (DEMO_MODE) return localAdd('ft_history', { ...item, removedAt: Date.now() })
  const { collection, addDoc } = await import('firebase/firestore')
  return addDoc(collection(db, 'historyItems'), { ...item, removedAt: Date.now() })
}

export async function deleteHistoryItem(id: string) {
  if (DEMO_MODE) return localDelete('ft_history', id)
  const { doc, deleteDoc } = await import('firebase/firestore')
  return deleteDoc(doc(db, 'historyItems', id))
}

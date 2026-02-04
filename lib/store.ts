import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
    id: string
    title: string
    price: number
    thumbnailUrl?: string | null
    type: 'COURSE' | 'APP'
}

interface CartState {
    items: CartItem[]
    addItem: (item: CartItem) => void
    removeItem: (id: string) => void
    clearCart: () => void
    total: () => number
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => {
                const items = get().items
                if (items.find((i) => i.id === item.id)) return
                set({ items: [...items, item] })
            },
            removeItem: (id) => {
                set({ items: get().items.filter((i) => i.id !== id) })
            },
            clearCart: () => set({ items: [] }),
            total: () => get().items.reduce((sum, item) => sum + Number(item.price), 0),
        }),
        {
            name: 'ingenia-cart',
        }
    )
)

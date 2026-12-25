import { defineStore } from 'pinia'
import type { CartItem } from '../types'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
  getters: {
    totalQuantity: (s) => s.items.reduce((acc, i) => acc + i.quantity, 0),
    subtotal: (s) => s.items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0)
  },
  actions: {
    addItem(item: CartItem) {
      const existing = this.items.find((i) => i.productId === item.productId && i.variantId === item.variantId)
      if (existing) existing.quantity += item.quantity
      else this.items.push(item)
    }
  }
})
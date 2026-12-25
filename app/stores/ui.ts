import { defineStore } from 'pinia'
import type { ToastMessage } from '../types'

export const useUiStore = defineStore('ui', {
  state: () => ({
    cartDrawerOpen: false,
    mobileMenuOpen: false,
    filterDrawerOpen: false,
    authModalOpen: false,
    quickViewSlug: '' as string,
    toasts: [] as ToastMessage[]
  }),
  actions: {
    openCartDrawer() { this.cartDrawerOpen = true },
    closeCartDrawer() { this.cartDrawerOpen = false },
    pushToast(type: ToastMessage['type'], message: string) {
      this.toasts.push({ id: `${Date.now()}-${Math.random()}`, type, message })
    }
  }
})
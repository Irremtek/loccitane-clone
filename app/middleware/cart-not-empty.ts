import { defineNuxtRouteMiddleware, navigateTo } from 'nuxt/app'
import { useCartStore } from '../stores/cart'

export default defineNuxtRouteMiddleware(() => {
  const cart = useCartStore()
  if (cart.items.length === 0) {
    return navigateTo('/cart')
  }
})
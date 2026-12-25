import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'
import type { Product } from '../types'

export const useCart = () => {
  const cart = useCartStore()
  const ui = useUiStore()

  const addProduct = (product: Product, quantity = 1) => {
    const variant = product.variants[0]
    cart.addItem({
      productId: product.id,
      variantId: variant?.id || product.id,
      slug: product.slug,
      name: product.name,
      variantLabel: variant?.volume || 'Standart',
      image: product.images[0] || '',
      unitPrice: variant?.price ?? product.price,
      quantity
    })
    ui.pushToast('success', `${product.name} sepete eklendi.`)
  }

  return { cart, addProduct }
}
import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { Product } from '../types'

const STORAGE_KEY = 'loccitane_favorites_v1'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<Product[]>([])

  if (import.meta.client) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) items.value = JSON.parse(raw)
    } catch {
      items.value = []
    }

    watch(
      items,
      (val) => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
        } catch {
          // storage kotası vb. sessizce geç
        }
      },
      { deep: true }
    )
  }

  const count = computed(() => items.value.length)
  const isFavorite = (id: string) => items.value.some((p) => p.id === id)

  const toggle = (product: Product) => {
    const idx = items.value.findIndex((p) => p.id === product.id)
    if (idx >= 0) {
      items.value.splice(idx, 1)
    } else {
      items.value.unshift(product)
    }
  }

  return { items, count, isFavorite, toggle }
})
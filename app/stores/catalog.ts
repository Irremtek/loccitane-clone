import { defineStore } from 'pinia'
import type { Category, Product } from '../types'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    categories: [] as Category[],
    featuredProducts: [] as Product[],
    loading: false
  }),
  actions: {
    setCategories(list: Category[]) {
      this.categories = list
    },
    setFeaturedProducts(list: Product[]) {
      this.featuredProducts = list
    }
  }
})
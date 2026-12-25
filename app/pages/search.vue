<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { Product } from '../types'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import ProductCard from '../components/molecules/ProductCard.vue'
import { useFavoritesStore } from '../stores/favorites'


const route = useRoute()
const { fetchProducts } = useProducts()
const { addProduct } = useCart()
const favorites = useFavoritesStore()

const q = ref(String(route.query.q || ''))
const items = ref<Product[]>([])

const search = async () => {
  const res = await fetchProducts({ q: q.value, sort: String(route.query.sort || 'featured'), limit: 24 })
  items.value = res.data
}

watch(() => [route.query.q, route.query.sort], () => {
  q.value = String(route.query.q || '')
  search()
}, { immediate: true })
</script>

<template>
  <section class="loc-container py-12">
    <h1 class="font-serif text-3xl">Arama Sonuçları</h1>
    <div class="mt-4 flex max-w-lg gap-2">
      <input v-model="q" type="search" placeholder="Ürün ara..." class="flex-1 border border-[#E5E0D8] px-4 py-2.5 text-sm" @keyup.enter="search" />
      <button type="button" class="bg-[#1C1C1C] px-6 text-xs uppercase tracking-widest text-white" @click="search">Ara</button>
    </div>
    <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard v-for="p in items" :key="p.id" :product="p" @add-to-cart="addProduct($event)" 
      :is-favorite="favorites.isFavorite(p.id)"
        @toggle-favorite="favorites.toggle($event)"/>
    </div>
  </section>
</template>
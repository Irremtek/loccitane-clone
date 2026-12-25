<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Product } from '../../types'
import { useProducts } from '../../composables/useProducts'
import { useCart } from '../../composables/useCart'
import ProductCard from '../../components/molecules/ProductCard.vue'
import { useFavoritesStore } from '../../stores/favorites'


const route = useRoute()
const router = useRouter()
const { fetchProducts } = useProducts()
const { addProduct } = useCart()
const favorites = useFavoritesStore()

const products = ref<Product[]>([])
const sort = ref('featured')

const load = async () => {
  const slug = String(route.params.slug || '')
  const res = await fetchProducts({ category: slug, sort: sort.value, limit: 24 })
  products.value = res.data
}

watch([() => route.params.slug, sort], load, { immediate: true })
</script>

<template>
  <section class="loc-container py-12">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D8] pb-5">
      <h1 class="font-serif text-3xl capitalize">{{ String(route.params.slug).replaceAll('-', ' ') }}</h1>
      <select v-model="sort" class="border border-[#E5E0D8] bg-white px-4 py-2 text-xs">
        <option value="featured">Öne Çıkanlar</option>
        <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
        <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
        <option value="rating">En Yüksek Puan</option>
      </select>
    </div>

    <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        @add-to-cart="addProduct($event)"
        :is-favorite="favorites.isFavorite(p.id)"
        @toggle-favorite="favorites.toggle($event)"
        @quick-view="router.push(`/product/${$event.slug}`)"
      />
    </div>
  </section>
</template>
  
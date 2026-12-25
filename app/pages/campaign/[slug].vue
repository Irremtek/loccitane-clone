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
const loading = ref(true)

const load = async () => {
  loading.value = true
  try {
    const res = await fetchProducts({ limit: 16, sort: 'rating' })
    products.value = res.data
  } finally {
    loading.value = false
  }
}

watch(() => route.params.slug, load, { immediate: true })
</script>

<template>
  <section class="loc-container py-12">
    <div class="border-b border-[#E5E0D8] pb-5">
      <p class="text-[11px] uppercase tracking-[0.2em] text-[#D4A017]">Özel Seçki</p>
      <h1 class="mt-1 font-serif text-3xl capitalize">
        {{ String(route.params.slug || 'kampanyalar').replaceAll('-', ' ') }}
      </h1>
    </div>

    <div v-if="loading" class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="n in 4" :key="n" class="h-80 animate-pulse bg-[#FAF8F5]" />
    </div>

    <div v-else class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        @add-to-cart="addProduct($event)"
        @quick-view="router.push(`/product/${$event.slug}`)"
        :is-favorite="favorites.isFavorite(p.id)"
        @toggle-favorite="favorites.toggle($event)"
      />
    </div>
  </section>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
import { ref, onMounted } from 'vue'
import type { Category, HeroBanner, Product } from '../types'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { useFavoritesStore } from '../stores/favorites'
import BaseImage from '../components/atoms/BaseImage.vue'
import BaseButton from '../components/atoms/BaseButton.vue'
import ProductCard from '../components/molecules/ProductCard.vue'

const { fetchProducts, fetchCategories, fetchBanners } = useProducts()
const { addProduct } = useCart()
const favorites = useFavoritesStore()

const banners = ref<HeroBanner[]>([])
const categories = ref<Category[]>([])
const bestSellers = ref<Product[]>([])
const loading = ref(true)
const errorMsg = ref('')

const activeBanner = ref(0)

onMounted(async () => {
  try {
    const [bRes, cRes, pRes] = await Promise.all([
      fetchBanners(),
      fetchCategories(),
      fetchProducts({ limit: 8, sort: 'rating' })
    ])
    banners.value = bRes.data
    categories.value = cRes.data.slice(0, 8)
    bestSellers.value = pRes.data
  } catch {
    errorMsg.value = 'Katalog verisi yüklenirken bir sorun oluştu. Express API (port 3001) çalışıyor mu kontrol edin.'
  } finally {
    loading.value = false
  }
})

const currentHero = () => banners.value[activeBanner.value]
</script>

<template>
  <div>
    <!-- Hero Bölümü -->
    <section v-if="currentHero()" class="relative overflow-hidden bg-[#1C1C1C] text-white">
      <BaseImage :src="currentHero()!.image" :alt="currentHero()!.title" aspect="hero" class="opacity-65" />
      <div class="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/85 via-[#1C1C1C]/45 to-transparent" />
      <div class="loc-container absolute inset-0 flex flex-col justify-center">
        <p class="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4A017]">
          {{ currentHero()!.eyebrow }}
        </p>
        <h1 class="mt-3 max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
          {{ currentHero()!.title }}
        </h1>
        <p class="mt-4 max-w-xl text-sm text-[#FAF8F5]/90">
          {{ currentHero()!.subtitle }}
        </p>
        <div class="mt-7 flex flex-wrap items-center gap-4">
          <NuxtLink :to="currentHero()!.ctaHref">
            <BaseButton variant="gold">{{ currentHero()!.ctaText }}</BaseButton>
          </NuxtLink>
          <div class="flex gap-2">
            <button
              v-for="(b, idx) in banners"
              :key="b.id"
              type="button"
              class="h-2.5 w-2.5 rounded-full transition"
              :class="idx === activeBanner ? 'bg-[#D4A017]' : 'bg-white/40'"
              @click="activeBanner = idx"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Kategoriler -->
    <section class="loc-container py-14">
      <div class="flex items-end justify-between border-b border-[#E5E0D8] pb-4">
        <div>
          <p class="text-[11px] uppercase tracking-[0.2em] text-[#D4A017]">Koleksiyonlar</p>
          <h2 class="font-serif text-3xl text-[#1C1C1C]">Kategorilere Göre Keşfet</h2>
        </div>
        <NuxtLink to="/search" class="text-xs font-semibold uppercase tracking-[0.14em] underline">
          Tümünü Gör
        </NuxtLink>
      </div>

      <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <NuxtLink
          v-for="cat in categories"
          :key="cat.id"
          :to="`/category/${cat.slug}`"
          class="group border border-[#E5E0D8] bg-[#FAF8F5] transition hover:border-[#D4A017]"
        >
          <div class="overflow-hidden">
            <BaseImage :src="cat.image" :alt="cat.name" class="group-hover:scale-105" />
          </div>
          <div class="p-4">
            <h3 class="font-serif text-lg text-[#1C1C1C]">{{ cat.name }}</h3>
            <p class="mt-1 text-xs text-[#666666]">{{ cat.productCount }} ürün</p>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Çok Satanlar -->
    <section class="bg-[#FAF8F5] py-14">
      <div class="loc-container">
        <div class="flex items-end justify-between border-b border-[#E5E0D8] pb-4">
          <div>
            <p class="text-[11px] uppercase tracking-[0.2em] text-[#D4A017]">Provence Seçkisi</p>
            <h2 class="font-serif text-3xl text-[#1C1C1C]">Çok Satanlar</h2>
          </div>
          <NuxtLink to="/search?sort=rating" class="text-xs font-semibold uppercase tracking-[0.14em] underline">
            Kataloga Git
          </NuxtLink>
        </div>

        <p v-if="errorMsg" class="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {{ errorMsg }}
        </p>

        <div v-else-if="loading" class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="n in 4" :key="n" class="h-96 animate-pulse bg-[#E5E0D8]" />
        </div>

        <div v-else class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            v-for="item in bestSellers"
            :key="item.id"
            :product="item"
            :is-favorite="favorites.items.some((f) => f.id === item.id)"
            @add-to-cart="addProduct($event)"
            @toggle-favorite="favorites.toggle($event)"
            @quick-view="router.push(`/product/${$event.slug}`)"
          />
        </div>
      </div>
    </section>
  </div>
</template>
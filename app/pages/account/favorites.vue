<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useFavoritesStore } from '../../stores/favorites'
import { useCart } from '../../composables/useCart'
import ProductCard from '../../components/molecules/ProductCard.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })

const router = useRouter()
const favorites = useFavoritesStore()
const { addProduct } = useCart()
</script>

<template>
  <div class="border border-[#E5E0D8] bg-white p-6">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D8] pb-4">
      <div>
        <h1 class="font-serif text-2xl text-[#1C1C1C]">Favorilerim</h1>
        <p class="mt-1 text-xs text-[#666666]">{{ favorites.count }} ürün kayıtlı</p>
      </div>
      <NuxtLink to="/search">
        <BaseButton variant="outline">Ürün Keşfet</BaseButton>
      </NuxtLink>
    </div>

    <div v-if="favorites.items.length === 0" class="mt-8 border border-[#E5E0D8] bg-[#FAF8F5] p-8 text-center">
      <p class="text-sm text-[#666666]">Henüz favorilerinize ürün eklemediniz.</p>
      <NuxtLink to="/" class="mt-4 inline-block">
        <BaseButton>Alışverişe Başla</BaseButton>
      </NuxtLink>
    </div>

    <div v-else class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <ProductCard
        v-for="item in favorites.items"
        :key="item.id"
        :product="item"
        :is-favorite="favorites.isFavorite(item.id)"
        @add-to-cart="addProduct($event)"
        @toggle-favorite="favorites.toggle($event)"
        @quick-view="router.push(`/product/${$event.slug}`)"
      />
    </div>
  </div>
</template>
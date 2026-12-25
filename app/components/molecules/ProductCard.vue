<script setup lang="ts">
import type { Product } from '../../types'
import BaseImage from '../atoms/BaseImage.vue'
import BasePrice from '../atoms/BasePrice.vue'
import BaseButton from '../atoms/BaseButton.vue'

defineProps<{
  product: Product
  isFavorite?: boolean
}>()

const emit = defineEmits<{
  'add-to-cart': [product: Product]
  'toggle-favorite': [product: Product]
  'quick-view': [product: Product]
}>()
</script>

<template>
  <article class="group relative flex flex-col border border-[#E5E0D8] bg-white transition hover:border-[#D4A017]">
    <div class="relative overflow-hidden bg-[#FAF8F5]">
      <NuxtLink :to="`/product/${product.slug}`" class="block">
        <BaseImage :src="product.images[0] || ''" :alt="product.name" class="group-hover:scale-105" />
      </NuxtLink>

      <span
        v-if="product.badge"
        class="absolute left-3 top-3 bg-[#D4A017] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1C1C1C]"
      >
        {{ product.badge }}
      </span>

      <button
        type="button"
        aria-label="Favorilere ekle"
        class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-xs text-[#1C1C1C] shadow transition hover:bg-[#1C1C1C] hover:text-white"
        @click="emit('toggle-favorite', product)"
      >
        {{ isFavorite ? '♥' : '♡' }}
      </button>

      <button
        type="button"
        class="absolute inset-x-3 bottom-3 translate-y-2 bg-white/95 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1C1C1C] opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
        @click="emit('quick-view', product)"
      >
        Hızlı İncele
      </button>
    </div>

    <div class="flex flex-1 flex-col justify-between p-4">
      <div>
        <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#666666]">{{ product.brand }}</p>
        <NuxtLink :to="`/product/${product.slug}`" class="mt-1 block font-serif text-lg font-medium text-[#1C1C1C] hover:text-[#B5840E]">
          {{ product.name }}
        </NuxtLink>
        <p class="mt-1 line-clamp-1 text-xs text-[#666666]">{{ product.subtitle }}</p>
      </div>

      <div class="mt-4 space-y-3">
        <div class="flex items-center justify-between">
          <BasePrice :price="product.price" :compare-at-price="product.compareAtPrice" />
          <span class="text-[11px] text-[#666666]">★ {{ product.rating }}</span>
        </div>
        <BaseButton block variant="primary" @click="emit('add-to-cart', product)">
          Sepete Ekle
        </BaseButton>
      </div>
    </div>
  </article>
</template>
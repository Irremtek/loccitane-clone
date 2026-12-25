<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import type { Product } from '../../types'
import { useProducts } from '../../composables/useProducts'
import { useCart } from '../../composables/useCart'
import BaseImage from '../../components/atoms/BaseImage.vue'
import BasePrice from '../../components/atoms/BasePrice.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import ProductReviewsSection from '../../components/organisms/ProductReviewsSection.vue'

const route = useRoute()
const { fetchProductBySlug } = useProducts()
const { addProduct } = useCart()

const product = ref<Product | null>(null)
const qty = ref(1)

onMounted(async () => {
  const res = await fetchProductBySlug(String(route.params.slug || ''))
  product.value = res.data
})
</script>

<template>
  <div v-if="product">
    <section class="loc-container grid grid-cols-1 gap-10 py-12 md:grid-cols-2">
      <div>
        <BaseImage
          :src="product.images?.[0] || ''"
          :alt="product.name"
          class="w-full object-cover"
        />
      </div>

      <div class="space-y-5">
        <p class="text-xs uppercase tracking-[0.2em] text-[#D4A017]">{{ product.brand }}</p>
        <h1 class="font-serif text-4xl text-[#1C1C1C]">{{ product.name }}</h1>
        <p class="text-sm text-[#666666]">{{ product.subtitle }}</p>
        <BasePrice
          :price="product.price"
          :compare-at-price="product.compareAtPrice"
          size="lg"
        />
        <p class="text-sm leading-relaxed text-[#1C1C1C]">{{ product.description }}</p>

        <div class="flex items-center gap-4 pt-2">
          <input
            v-model.number="qty"
            type="number"
            min="1"
            class="w-20 border border-[#E5E0D8] px-3 py-2.5 text-sm"
          />
          <BaseButton variant="primary" @click="addProduct(product, qty)">
            Sepete Ekle
          </BaseButton>
        </div>

        <div class="border-t border-[#E5E0D8] pt-5 text-xs text-[#666666] space-y-2">
          <p><strong class="text-[#1C1C1C]">Kullanım:</strong> {{ product.usage }}</p>
          <p><strong class="text-[#1C1C1C]">İçerik:</strong> {{ product.ingredients }}</p>
        </div>
      </div>
    </section>

    <div class="loc-container pb-12">
      <ProductReviewsSection
        :product-slug="String(route.params.slug || product.slug || '')"
        :product-name="product.name"
        :base-rating="product.rating"
        :base-count="product.reviewCount"
      />
    </div>
  </div>
</template>
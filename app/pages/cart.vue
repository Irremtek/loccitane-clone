<script setup lang="ts">
import { useCartStore } from '../stores/cart'
import BasePrice from '../components/atoms/BasePrice.vue'
import BaseButton from '../components/atoms/BaseButton.vue'

const cart = useCartStore()
</script>

<template>
  <section class="loc-container py-12">
    <h1 class="font-serif text-3xl">Sepetim</h1>
    <div v-if="cart.items.length === 0" class="mt-8 border border-[#E5E0D8] bg-[#FAF8F5] p-8 text-center">
      <p class="text-sm text-[#666666]">Sepetiniz şu an boş.</p>
      <NuxtLink to="/" class="mt-4 inline-block"><BaseButton>Alışverişe Başla</BaseButton></NuxtLink>
    </div>
    <div v-else class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div class="space-y-4 lg:col-span-2">
        <div v-for="item in cart.items" :key="item.variantId" class="flex items-center justify-between border border-[#E5E0D8] p-4">
          <div>
            <p class="font-serif text-lg">{{ item.name }}</p>
            <p class="text-xs text-[#666666]">{{ item.variantLabel }} • Adet: {{ item.quantity }}</p>
          </div>
          <BasePrice :price="item.unitPrice * item.quantity" />
        </div>
      </div>
      <div class="border border-[#E5E0D8] bg-[#FAF8F5] p-6 space-y-4">
        <h2 class="font-serif text-2xl">Sipariş Özeti</h2>
        <BasePrice :price="cart.subtotal" size="lg" />
        <NuxtLink to="/checkout" class="block"><BaseButton block variant="gold">Ödemeye Geç</BaseButton></NuxtLink>
      </div>
    </div>
  </section>
</template>